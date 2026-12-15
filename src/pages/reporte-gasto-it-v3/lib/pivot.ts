import { divisionDe, gerenciaPadreDe, type V3Linea } from '@/data/gasto-it-v3'
import { agrupar } from './calc'
import { medir, type Medida, type Periodo } from './medida'
import { headcount, type Headcount } from './headcount'
import { pepN7De } from './pep'
import { FCST_CIERRE } from './forecast-comparado'

/** Dimensiones del detalle del gasto (las del enunciado). Gerencia/Equipo abre en dos niveles. */
export type DimId = 'pais' | 'paisOrigen' | 'division' | 'negocio' | 'gerenciaPadre' | 'gerencia' | 'equipo' | 'rubro' | 'cuentaContable' | 'servicio' | 'pepN7' | 'responsable'

export const DIM_LABEL: Record<DimId, string> = {
  pais: 'País',
  paisOrigen: 'País origen',
  division: 'División',
  negocio: 'Negocio / Bandera',
  gerenciaPadre: 'Gerencia padre',
  gerencia: 'Gerencia',
  equipo: 'Equipo',
  rubro: 'Rubro',
  cuentaContable: 'Cuenta contable',
  servicio: 'Servicio',
  pepN7: 'PEP N7 · ID de servicio',
  responsable: 'Responsable de cuenta',
}

/** País que paga o registra la línea (origen). DATO DE EJEMPLO: las licencias y el cloud regionales se contratan
 * desde Chile; el resto se paga en el mismo país que lo usa (destino). */
export const paisOrigenDe = (l: V3Linea): string => (l.pais !== 'Chile' && (l.rubro === 'Licencias' || l.rubro === 'Cloud') ? 'Chile' : l.pais)

export const dimValor = (d: DimId, l: V3Linea): string => {
  if (d === 'paisOrigen') return paisOrigenDe(l)
  if (d === 'negocio') return `${l.negocio} ${l.pais}`
  if (d === 'division') return divisionDe(l.negocio)
  if (d === 'gerenciaPadre') return gerenciaPadreDe(l.gerencia)
  if (d === 'pepN7') return pepN7De(l)
  return l[d]
}

export interface Apertura {
  id: string
  label: string
  niveles: DimId[]
}

export const APERTURAS: Apertura[] = [
  { id: 'pais', label: 'País', niveles: ['pais'] },
  { id: 'division', label: 'División', niveles: ['division'] },
  { id: 'negocio', label: 'Negocio / Bandera', niveles: ['negocio'] },
  { id: 'gerenciaEquipo', label: 'Gerencia / Equipo', niveles: ['gerencia', 'equipo'] },
  { id: 'rubro', label: 'Rubro', niveles: ['rubro'] },
  { id: 'cuentaContable', label: 'Cuenta contable', niveles: ['cuentaContable'] },
  { id: 'servicio', label: 'Servicio', niveles: ['servicio'] },
  { id: 'responsable', label: 'Responsable de cuenta', niveles: ['responsable'] },
]

export interface Metrica {
  id: string
  label: string
  /** 'hc' = personas (headcount), sin moneda. */
  tipo: 'monto' | 'pct' | 'hc'
  /** true = se colorea con el semáforo (desvío contra plan). */
  semaforo: boolean
  valor: (m: Medida, n: PivotNodo, totalPlan: number) => number
  /** % que define el color del semáforo (por defecto, el desvío contra el plan del período elegido). */
  pct?: (n: PivotNodo) => number
}

/** Columnas del detalle, todas calculadas con el período elegido en las tarjetas (mes, acumulado o proyectado). */
export const METRICAS: Metrica[] = [
  { id: 'plan', label: 'Plan', tipo: 'monto', semaforo: false, valor: (m) => m.plan },
  { id: 'real', label: 'Real', tipo: 'monto', semaforo: false, valor: (m) => m.valor },
  { id: 'desv', label: 'Var. vs plan', tipo: 'monto', semaforo: true, valor: (m) => m.desv },
  { id: 'desvPct', label: 'Var. %', tipo: 'pct', semaforo: true, valor: (m) => m.desvPct },
  { id: 'ufc', label: FCST_CIERRE, tipo: 'monto', semaforo: false, valor: (m) => m.ufc },
  { id: 'desvFc', label: `Var. vs ${FCST_CIERRE} (monto)`, tipo: 'monto', semaforo: true, valor: (m) => m.desvFc },
  { id: 'desvFcPct', label: `Var. vs ${FCST_CIERRE}`, tipo: 'pct', semaforo: true, valor: (m) => m.desvFcPct },
  { id: 'ant', label: 'Año anterior', tipo: 'monto', semaforo: false, valor: (m) => m.ant },
  { id: 'varPct', label: 'Var. a/a %', tipo: 'pct', semaforo: false, valor: (m) => m.varPct },
  { id: 'participacion', label: '% participación', tipo: 'pct', semaforo: false, valor: (m, _n, total) => (total > 0 ? (m.plan / total) * 100 : 0) },
  { id: 'hcAnt', label: 'HC año ant.', tipo: 'hc', semaforo: false, valor: (_m, n) => n.hc.ant },
  { id: 'hcPlan', label: 'HC plan', tipo: 'hc', semaforo: false, valor: (_m, n) => n.hc.plan },
  { id: 'hcReal', label: 'HC real', tipo: 'hc', semaforo: false, valor: (_m, n) => n.hc.real },
  { id: 'hcForecast', label: 'HC forecast', tipo: 'hc', semaforo: false, valor: (_m, n) => n.hc.forecast },
]

export const METRICAS_HC = ['hcAnt', 'hcPlan', 'hcReal', 'hcForecast']

export interface PivotNodo {
  key: string
  nombre: string
  nivel: DimId
  /** Filtros que identifican al nodo (para el evolutivo y para profundizar). */
  ruta: Partial<Record<DimId, string>>
  lineas: V3Linea[]
  m: Medida
  hc: Headcount
  hijos: PivotNodo[]
}

export function construirPivot(lineas: V3Linea[], aperturaIds: string[], periodo: Periodo): PivotNodo[] {
  const niveles = aperturaIds.flatMap((id) => APERTURAS.find((a) => a.id === id)?.niveles ?? [])
  function rec(ls: V3Linea[], depth: number, ruta: Partial<Record<DimId, string>>): PivotNodo[] {
    if (depth >= niveles.length) return []
    const dim = niveles[depth]
    return agrupar(ls, (l) => dimValor(dim, l))
      .map((g) => {
        const r = { ...ruta, [dim]: g.key }
        const m = medir(g.lineas, periodo)
        return { key: JSON.stringify(r), nombre: g.key, nivel: dim, ruta: r, lineas: g.lineas, m, hc: headcount(g.lineas), hijos: rec(g.lineas, depth + 1, r) }
      })
      .sort((a, b) => b.m.plan - a.m.plan)
  }
  return rec(lineas, 0, {})
}

export function aplanar(nodos: PivotNodo[], abiertos: Set<string>, depth = 0): { nodo: PivotNodo; depth: number }[] {
  return nodos.flatMap((n) => [{ nodo: n, depth }, ...(abiertos.has(n.key) ? aplanar(n.hijos, abiertos, depth + 1) : [])])
}
