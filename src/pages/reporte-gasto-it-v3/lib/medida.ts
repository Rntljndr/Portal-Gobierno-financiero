import { V3_MESES, V3_MESES_CERRADOS, V3_EJERCICIO, v3UltimoForecast, v3Ventas, type V3Linea, type V3Rubro } from '@/data/gasto-it-v3'
import { EJERCICIO, esCerrado } from './ejercicio-activo'

/** Parámetro de lectura del reporte: el real del último mes cerrado, el acumulado a la fecha o la
 * proyección anual (real + forecast). Todo lo que está bajo las tarjetas se calcula con este período. */
export type Periodo = 'mes' | 'acum' | 'proy'

/** Mes de corte en 3 letras ("Jul"), como lo muestran las tarjetas de período. */
const MES_CORTE = V3_MESES[V3_MESES_CERRADOS - 1]

/** El año solo se escribe en ejercicios cerrados: en el ejercicio en curso se sobreentiende ("Jul", no "Jul 2026"). */
const conAnio = (texto: string, anio: number) => (anio === V3_EJERCICIO ? texto : `${texto} ${anio}`)

type PeriodoMeta = { value: Periodo; label: string; detalle: string; real: string }

const periodosDe = (anio: number): PeriodoMeta[] =>
  anio === V3_EJERCICIO
    ? [
        { value: 'mes', label: 'Real mes', detalle: MES_CORTE, real: 'Real' },
        { value: 'acum', label: 'Real acumulado', detalle: `Ene a ${MES_CORTE}`, real: 'Real' },
        { value: 'proy', label: 'Proyectado anual', detalle: 'Real + forecast', real: 'Proyectado' },
      ]
    : [
        { value: 'mes', label: 'Real mes', detalle: `Dic ${anio}`, real: 'Real' },
        { value: 'acum', label: 'Real del año', detalle: `Ene a Dic ${anio} · cerrado`, real: 'Real' },
      ]

/** Períodos del ejercicio que se está mirando (un ejercicio cerrado no tiene proyección). */
export const PERIODOS: PeriodoMeta[] = periodosDe(V3_EJERCICIO)

/** Meses elegidos para el primer período (índices 0–11, solo meses con real cerrado); null = el último mes cerrado. */
const MESES = { sel: null as number[] | null }

/** Fija el ejercicio del reporte: meses cerrados y períodos. La página lo llama antes de dibujar. */
export function fijarEjercicio(anio: number) {
  if (EJERCICIO.anio === anio) return
  EJERCICIO.anio = anio
  EJERCICIO.cerrados = anio === V3_EJERCICIO ? V3_MESES_CERRADOS : 12
  rotular()
}

/** Fija los meses del primer período (drawer "Elegir período"). La página lo llama antes de dibujar. */
export function fijarMesesPeriodo(meses: number[] | null) {
  const validos = meses?.filter((m) => m >= 0 && m < EJERCICIO.cerrados).sort((a, b) => a - b) ?? null
  MESES.sel = validos?.length ? validos : null
  rotular()
}

export const mesesPeriodo = (): number[] => MESES.sel ?? [EJERCICIO.cerrados - 1]

/** "Q1", "Q1 y Q2", "Ene a Abr" o "Ene, Mar y May" (meses en 3 letras); en un ejercicio cerrado, con el año. */
export function rotuloMeses(meses: number[], anio: number): string {
  if (meses.length === 1) return conAnio(V3_MESES[meses[0]], anio)
  const qs = [0, 1, 2, 3].filter((q) => [0, 1, 2].every((k) => meses.includes(q * 3 + k)))
  if (qs.length && qs.length * 3 === meses.length) return conAnio(qs.map((q) => `Q${q + 1}`).join(qs.length === 2 ? ' y ' : ', '), anio)
  const seguidos = meses.every((m, i) => i === 0 || m === meses[i - 1] + 1)
  if (seguidos) return conAnio(`${V3_MESES[meses[0]]} a ${V3_MESES[meses[meses.length - 1]]}`, anio)
  const cortos = meses.map((m) => V3_MESES[m])
  return conAnio(`${cortos.slice(0, -1).join(', ')} y ${cortos[cortos.length - 1]}`, anio)
}

function rotular() {
  const ps = periodosDe(EJERCICIO.anio)
  const meses = MESES.sel
  if (meses && meses.length === 1) ps[0] = { ...ps[0], detalle: rotuloMeses(meses, EJERCICIO.anio) }
  if (meses && meses.length > 1) ps[0] = { ...ps[0], label: 'Real período', detalle: rotuloMeses(meses, EJERCICIO.anio) }
  PERIODOS.splice(0, PERIODOS.length, ...ps)
}

export const PERIODO_DEFAULT: Periodo = 'mes'

/** Contra qué se lee el desvío en una lista de Principales variaciones: el plan o el último forecast cerrado. */
export type Contra = 'plan' | 'fcst'

const rango = (a: number, b: number) => Array.from({ length: b - a }, (_, i) => a + i)

/** Meses que suma cada período (índices 0–11): el primero, los elegidos en el drawer (por defecto el último mes cerrado). */
function meses(p: Periodo): number[] {
  if (p === 'mes') return mesesPeriodo()
  if (p === 'acum') return rango(0, EJERCICIO.cerrados)
  return rango(0, 12)
}

const suma = (xs: number[], p: Periodo) => meses(p).reduce((s, i) => s + xs[i], 0)

/** Desvío = contra el plan. Variación = contra el año anterior (mismo período). Contra el último forecast
 * cerrado: cuánto se aleja el real (o el proyectado) de lo que decía la última proyección oficial. */
export interface Medida {
  plan: number
  valor: number
  ant: number
  desv: number
  desvPct: number
  varAnt: number
  varPct: number
  ufc: number
  desvFc: number
  desvFcPct: number
}

export function medir(lineas: V3Linea[], p: Periodo): Medida {
  let plan = 0
  let valor = 0
  let ant = 0
  let ufc = 0
  for (const l of lineas) {
    plan += suma(l.plan, p)
    valor += suma(l.realForecast, p)
    ant += suma(l.realAnioAnterior, p)
    // En un ejercicio cerrado no hay forecast: el último forecast es el real.
    ufc += suma(esCerrado() ? l.realForecast : v3UltimoForecast[l.id], p)
  }
  const pct = (a: number, b: number) => (b > 0 ? (a / b) * 100 : 0)
  return {
    plan,
    valor,
    ant,
    desv: valor - plan,
    desvPct: pct(valor - plan, plan),
    varAnt: valor - ant,
    varPct: pct(valor - ant, ant),
    ufc,
    desvFc: valor - ufc,
    desvFcPct: pct(valor - ufc, ufc),
  }
}

/** % del gasto IT sobre la venta de los negocios presentes, en el mismo período (venta = dato de ejemplo). */
export function pesoVenta(lineas: V3Linea[], p: Periodo): { real: number; plan: number } {
  const keys = new Set(lineas.map((l) => `${l.pais}|${l.negocio}`))
  const ventas = v3Ventas.filter((v) => keys.has(`${v.pais}|${v.negocio}`))
  const m = medir(lineas, p)
  const vReal = ventas.reduce((s, v) => s + suma(v.realForecast, p), 0)
  const vPlan = ventas.reduce((s, v) => s + suma(v.plan, p), 0)
  return { real: vReal > 0 ? (m.valor / vReal) * 100 : 0, plan: vPlan > 0 ? (m.plan / vPlan) * 100 : 0 }
}

/** Rubros agrupados como en el "Resumen por rubro" del Reporte Tecnología: Servicios, Nómina y Amortización. */
export type GrupoRubro = 'servicios' | 'nomina' | 'amortizacion'

export const GRUPOS_RUBRO: { id: GrupoRubro; label: string; rubros: V3Rubro[] }[] = [
  { id: 'servicios', label: 'Servicios', rubros: ['Cloud', 'Licencias', 'Servicios'] },
  { id: 'nomina', label: 'Nómina', rubros: ['Nómina'] },
  { id: 'amortizacion', label: 'Amortización', rubros: ['Amortizaciones'] },
]

export const enGrupo = (g: GrupoRubro | null, l: V3Linea) => !g || GRUPOS_RUBRO.find((x) => x.id === g)!.rubros.includes(l.rubro)

/** Selección de rubros: al comenzar no hay ninguno marcado y se incluyen todos. Clic en uno lo marca (se ve solo
 * lo marcado, y se pueden sumar más); clic en uno marcado lo desmarca. Sin ninguno marcado, vuelven todos. */
export const rubroActivo = (rubros: GrupoRubro[], id: GrupoRubro) => rubros.includes(id)

export function alternarRubro(rubros: GrupoRubro[], id: GrupoRubro): GrupoRubro[] {
  const nuevos = rubros.includes(id) ? rubros.filter((r) => r !== id) : [...rubros, id]
  return GRUPOS_RUBRO.map((g) => g.id).filter((r) => nuevos.includes(r))
}

/** Varios rubros a la vez (p. ej. Servicios + Nómina, que son los que impactan el EBITDA); vacío = todos. */
export const enGrupos = (gs: GrupoRubro[], l: V3Linea) => !gs.length || gs.some((g) => enGrupo(g, l))
