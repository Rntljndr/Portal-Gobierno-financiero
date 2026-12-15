import type { V3Linea } from '@/data/gasto-it-v3'
import { dimValor, type DimId } from './pivot'

export interface Vista {
  nombre: string
  aperturas: string[]
  metricas: string[]
  /** Predefinida = no editable ni eliminable: dos personas que la abren revisan exactamente lo mismo. */
  predefinida?: boolean
}

/** Columnas por defecto (orden común de los reportes): Real · Plan · Var. vs plan · Var. % · Var. vs últ. forecast ·
 * Var. a/a %. Montos de último forecast y año anterior, participación y headcount se agregan desde "Columnas". */
const BASE = ['real', 'plan', 'desv', 'desvPct', 'desvFcPct', 'varPct']

/** Pestañas del detalle (una por dimensión, como el detalle del Reporte Tecnología); las mismas en las dos
 * visiones. Las de país, división, negocio y gerencia incluyen el headcount (HC). */
export const VISTAS_PREDEFINIDAS: Vista[] = [
  { nombre: 'País', aperturas: ['pais', 'negocio', 'rubro'], metricas: BASE, predefinida: true },
  { nombre: 'División', aperturas: ['division', 'negocio', 'rubro'], metricas: BASE, predefinida: true },
  { nombre: 'Negocio / Bandera', aperturas: ['negocio', 'rubro', 'servicio'], metricas: BASE, predefinida: true },
  { nombre: 'Gerencia / Equipo', aperturas: ['gerenciaEquipo', 'servicio'], metricas: BASE, predefinida: true },
  { nombre: 'Rubro', aperturas: ['rubro', 'servicio', 'negocio'], metricas: BASE, predefinida: true },
  { nombre: 'Cuenta contable', aperturas: ['cuentaContable', 'servicio'], metricas: BASE, predefinida: true },
  { nombre: 'Servicio', aperturas: ['servicio', 'negocio'], metricas: BASE, predefinida: true },
  { nombre: 'Responsable', aperturas: ['responsable', 'servicio'], metricas: BASE, predefinida: true },
]

/** Pestañas que no van en la Visión Negocio: el negocio no gestiona gerencias, equipos ni responsables, el
 * rubro ya se elige arriba y el servicio queda en segundo plano (se llega abriendo Negocio / Bandera). */
export const SIN_NEGOCIO = ['Gerencia / Equipo', 'Rubro', 'Servicio', 'Responsable']

/** Filtros globales del reporte por visión (en Negocio, sin gerencia, equipo ni responsable). División y bandera
 * están en ambas: todo lo que agrupa el reporte se puede filtrar (Handoff, 2-nov). */
export const FILTROS_POR_VISION: { tecnologia: DimId[]; negocio: DimId[] } = {
  tecnologia: ['division', 'negocio', 'gerenciaPadre', 'gerencia', 'equipo', 'cuentaContable', 'servicio', 'responsable'],
  negocio: ['division', 'negocio', 'cuentaContable', 'servicio'],
}

/** Filtros del Seguimiento de preliminares (validación con usuarios, nov 2026): organización, naturaleza del gasto y
 * PEP, combinables entre sí. */
export const FILTROS_PRELIMINARES: DimId[] = ['gerenciaPadre', 'gerencia', 'equipo', 'rubro', 'cuentaContable', 'servicio', 'pepN7']

const KEY = 'gasto-it-v3-vistas'

function leer(): Vista[] {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as Vista[]) : []
  } catch {
    return []
  }
}

function escribir(vs: Vista[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(vs))
  } catch {
    // Sin almacenamiento disponible: la vista dura solo esta sesión.
  }
}

export const listarVistas = (): Vista[] => [...VISTAS_PREDEFINIDAS, ...leer()]

export function guardarVista(v: Vista) {
  if (VISTAS_PREDEFINIDAS.some((p) => p.nombre === v.nombre)) return
  escribir([...leer().filter((x) => x.nombre !== v.nombre), { ...v, predefinida: false }])
}

export const eliminarVista = (nombre: string) => escribir(leer().filter((x) => x.nombre !== nombre))

// ---------------------------------------------------------------------------
// Filtros del detalle (solo afectan a la sección D)
// ---------------------------------------------------------------------------

export type Filtros = Partial<Record<DimId, string[]>>

export const DIMS_FILTRO: DimId[] = ['pais', 'division', 'negocio', 'gerenciaPadre', 'gerencia', 'equipo', 'rubro', 'cuentaContable', 'servicio', 'pepN7', 'responsable']

export const aplicarFiltros = (lineas: V3Linea[], f: Filtros) =>
  lineas.filter((l) => DIMS_FILTRO.every((d) => !f[d]?.length || f[d]!.includes(dimValor(d, l))))

export const contarFiltros = (f: Filtros) => DIMS_FILTRO.reduce((n, d) => n + (f[d]?.length ?? 0), 0)

export const opcionesDe = (lineas: V3Linea[], d: DimId) => [...new Set(lineas.map((l) => dimValor(d, l)))].sort((a, b) => a.localeCompare(b, 'es'))

/** Estado del detalle del gasto (vista activa + filtros + aperturas + métricas). */
export interface DetalleEstado {
  filtros: Filtros
  vista: string
  aperturas: string[]
  metricas: string[]
}
