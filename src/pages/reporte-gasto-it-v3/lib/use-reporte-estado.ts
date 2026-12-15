import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import { V3_PAISES, V3_RESPONSABLES, type V3Pais } from '@/data/gasto-it-v3'
import type { Ajustes } from './contexto'
import { monedaLocalDisponible, type VistaMoneda } from './moneda'
import { ALCANCE_DEFAULT, MARCAS, ROL_CONFIG, ROLES, type Alcance, type Rol } from './perimetro'
import type { DimId } from './pivot'
import { VISTAS_PREDEFINIDAS, type DetalleEstado } from './vistas'
import { TOLERANCIA_DEFAULT } from './estado'
import { PERIODO_DEFAULT, type GrupoRubro, type Periodo } from './medida'
import { guardarMemoria, leerMemoria } from './memoria'

const VISTA_POR_ROL: Record<Rol, string> = {
  corporativo: 'País',
  negocio: 'Negocio / Bandera',
  gestion: 'País',
}

function detalleInicial(rol: Rol): DetalleEstado {
  const v = VISTAS_PREDEFINIDAS.find((x) => x.nombre === VISTA_POR_ROL[rol])!
  return { filtros: {}, vista: v.nombre, aperturas: v.aperturas, metricas: v.metricas }
}

/** Siguiente nivel de la navegación progresiva: consolidado → país → negocio/gerencia → rubro → cuenta/servicio. */
const SIGUIENTE: [DimId, string[]][] = [
  ['servicio', ['negocio']],
  ['cuentaContable', ['servicio']],
  ['rubro', ['cuentaContable', 'servicio']],
  ['equipo', ['rubro', 'servicio']],
  ['gerencia', ['gerenciaEquipo', 'rubro']],
  ['negocio', ['rubro', 'servicio']],
  ['division', ['negocio', 'rubro']],
  ['pais', ['negocio', 'rubro']],
]

/** Lee el alcance de la URL (compartible) con los defaults de cada vista. */
function leerAlcance(params: URLSearchParams): Alcance {
  const v = params.get('vista') as Rol | null
  const rol: Rol = v && ROLES.some((r) => r.value === v) ? v : 'corporativo'
  const d = ALCANCE_DEFAULT[rol]
  // Sin país en la URL (se entró desde el menú): el que se dejó elegido en esta visión durante la sesión.
  const p = params.get('pais') ?? leerMemoria(rol)?.pais ?? null
  const m = params.get('marca')
  const g = params.get('gestor')
  return {
    rol,
    pais: p === 'todos' || V3_PAISES.includes(p as V3Pais) ? (p as V3Pais | 'todos') : d.pais,
    marca: m && (m === 'todas' || MARCAS.includes(m)) ? m : d.marca,
    gestor: g && V3_RESPONSABLES.includes(g) ? g : d.gestor,
  }
}

/** Estado de la página: alcance en la URL, más moneda, ajustes y detalle. */
export function useReporteEstado() {
  const [params, setParams] = useSearchParams()
  const alcance = leerAlcance(params)
  const mem = useRef(leerMemoria(alcance.rol)).current
  const [vistaMonedaSel, setVistaMoneda] = useState<VistaMoneda>(mem?.vistaMoneda ?? ROL_CONFIG[alcance.rol].monedaVista)
  const [ajustes, setAjustes] = useState<Ajustes>({ tolerancia: TOLERANCIA_DEFAULT, pesoParaIT: false, rankingOrden: 'pct' })
  const [detalle, setDetalle] = useState<DetalleEstado>(() => mem?.detalle ?? detalleInicial(alcance.rol))
  const [drill, setDrill] = useState(0)
  const [periodo, setPeriodo] = useState<Periodo>(mem?.periodo ?? PERIODO_DEFAULT)
  const [rubros, setRubros] = useState<GrupoRubro[]>(mem?.rubros ?? [])
  useMemoriaPorVision(alcance, { periodo, rubros, vistaMoneda: vistaMonedaSel, detalle }, { setPeriodo, setRubros, setVistaMoneda, setDetalle })
  // Origen ML solo con un país seleccionado. Destino ML con todos los países muestra cada país en su moneda,
  // sin totalizar. Origen ML no aplica a la Visión Negocio: ahí la moneda local siempre es la de destino.
  // Seguimiento del forecast y de preliminares: moneda local con el país elegido en su barra.
  const prelim = alcance.rol === 'gestion'
  const local = monedaLocalDisponible(alcance.pais) || prelim || (vistaMonedaSel === 'destino' && alcance.rol !== 'gestion') ? vistaMonedaSel : 'usd'
  const vistaMoneda: VistaMoneda = !ROL_CONFIG[alcance.rol].conOrigen && local === 'origen' ? 'destino' : local

  const cambiarAlcance = (patch: Partial<Alcance>) => {
    const cambiaRol = patch.rol && patch.rol !== alcance.rol
    const next: Alcance = cambiaRol ? { rol: patch.rol!, ...ALCANCE_DEFAULT[patch.rol!], ...patch } : { ...alcance, ...patch }
    // El reporte de seguimiento elegido (forecast o preliminares) se conserva al cambiar de país.
    const sub = next.rol === 'gestion' ? params.get('sub') : null
    setParams({ vista: next.rol, pais: next.pais, marca: next.marca, ...(sub ? { sub } : {}) }, { replace: true })
    if (cambiaRol) {
      setVistaMoneda(ROL_CONFIG[next.rol].monedaVista)
      setDetalle(detalleInicial(next.rol))
      setDrill(0)
      setRubros([])
    }
  }

  const profundizar = (ruta: Partial<Record<DimId, string>>) => {
    const dims = Object.keys(ruta) as DimId[]
    const aperturas = SIGUIENTE.find(([d]) => dims.includes(d))?.[1] ?? ['pais', 'negocio']
    const filtros = Object.fromEntries(Object.entries(ruta).map(([d, v]) => [d, [v]]))
    setDetalle((d) => ({ ...d, filtros, aperturas }))
    setDrill((n) => n + 1)
    setTimeout(() => document.getElementById('detalle')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
  }

  return { alcance, vistaMoneda, setVistaMoneda, ajustes, setAjustes, detalle, setDetalle, drill, cambiarAlcance, profundizar, periodo, setPeriodo, rubros, setRubros }
}

interface Setters {
  setPeriodo: (p: Periodo) => void
  setRubros: (r: GrupoRubro[]) => void
  setVistaMoneda: (v: VistaMoneda) => void
  setDetalle: (d: DetalleEstado) => void
}

/** Conserva la selección de cada visión al salir y volver (Handoff, 2-nov) y, al pasar de una visión a otra desde
 * el menú, recupera la de la visión de destino (o sus valores por defecto). */
function useMemoriaPorVision(alcance: Alcance, sel: { periodo: Periodo; rubros: GrupoRubro[]; vistaMoneda: VistaMoneda; detalle: DetalleEstado }, set: Setters) {
  const rolPrevio = useRef(alcance.rol)
  useEffect(() => {
    if (rolPrevio.current === alcance.rol) return
    rolPrevio.current = alcance.rol
    const m = leerMemoria(alcance.rol)
    set.setPeriodo(m?.periodo ?? PERIODO_DEFAULT)
    set.setRubros(m?.rubros ?? [])
    set.setVistaMoneda(m?.vistaMoneda ?? ROL_CONFIG[alcance.rol].monedaVista)
    set.setDetalle(m?.detalle ?? detalleInicial(alcance.rol))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [alcance.rol])
  useEffect(() => {
    if (rolPrevio.current !== alcance.rol) return
    guardarMemoria(alcance.rol, { pais: alcance.pais, ...sel })
  }, [alcance.rol, alcance.pais, sel.periodo, sel.rubros, sel.vistaMoneda, sel.detalle]) // eslint-disable-line react-hooks/exhaustive-deps
}
