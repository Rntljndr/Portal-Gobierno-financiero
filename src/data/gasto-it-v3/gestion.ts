import { V3_MESES_CERRADOS } from './catalogo'
import { rng, v3Lineas } from './lineas'

/** Índice del mes en curso (el primero abierto). */
export const V3_MES_EN_CURSO = Math.min(V3_MESES_CERRADOS, 11)
/** Índice del último mes cerrado (el que se mide contra lo que proyectó el forecast anterior). */
export const V3_ULTIMO_CIERRE = V3_MESES_CERRADOS - 1

/** Último forecast cerrado (oficial), por línea y mes. DATO DE EJEMPLO. Hasta el penúltimo mes cerrado coincide
 * con el real; en el último mes cerrado trae lo que se había proyectado (para medir cuánto se acertó) y en los
 * meses abiertos, la proyección vigente. Por eso el proyectado (real + forecast) es esta misma foto con el
 * último mes cerrado ya en real. */
export const v3UltimoForecast: Record<string, number[]> = (() => {
  const rand = rng(779)
  const out: Record<string, number[]> = {}
  for (const l of v3Lineas) {
    const error = 0.9 + rand() * 0.2
    out[l.id] = l.realForecast.map((v, i) => (i === V3_ULTIMO_CIERRE ? v * error : v))
  }
  return out
})()

/** Datos de la Gestión del gasto (antes del cierre), por línea. DATO DE EJEMPLO. Tres versiones del forecast:
 * - forecastAnterior: la versión cerrada el mes pasado. En el último mes cerrado trae lo que se proyectó (para medir
 *   el cumplimiento contra el real); antes, el real.
 * - forecast actual (vigente): `realForecast` de la línea (real cerrado + proyección vigente).
 * - enEdicion: la versión que se está editando en el período de forecast abierto (meses abiertos).
 * - preliminar: lo cargado en el mes en curso (aún no es real; se confirma al cierre). */
export interface V3Gestion {
  forecastAnterior: number[]
  enEdicion: number[]
  preliminar: number
}

export const v3Gestion: Record<string, V3Gestion> = (() => {
  const rand = rng(777)
  const out: Record<string, V3Gestion> = {}
  for (const l of v3Lineas) {
    // ~60 % de las líneas no cambiaron contra el anterior; el resto sube o baja (más alzas que bajas).
    const cambia = rand() > 0.6
    const factor = cambia ? 0.9 + rand() * 0.26 : 1
    const ultimo = v3UltimoForecast[l.id]
    const forecastAnterior = l.realForecast.map((v, i) => (i < V3_ULTIMO_CIERRE ? v : i === V3_ULTIMO_CIERRE ? ultimo[i] : v / factor))
    // ~30 % de las líneas ya se editaron en la versión abierta.
    const edita = rand() > 0.7
    const ajuste = edita ? 0.92 + rand() * 0.2 : 1
    const enEdicion = l.realForecast.map((v, i) => (i < V3_MESES_CERRADOS ? v : v * ajuste))
    const avance = 0.45 + rand() * 0.75
    out[l.id] = { forecastAnterior, enEdicion, preliminar: l.realForecast[V3_MES_EN_CURSO] * avance }
  }
  return out
})()

const comparados = new Map<string, Record<string, number[]>>()

/** Otra versión cerrada del forecast (para comparar), por línea y mes. DATO DE EJEMPLO. Hasta `mesesReales` (los meses
 * ya cerrados cuando se cerró esa versión) es el real; después, lo que proyectaba esa versión. */
export function v3ForecastComparado(id: string, mesesReales: number): Record<string, number[]> {
  const guardado = comparados.get(id)
  if (guardado) return guardado
  const rand = rng([...id].reduce((s, c) => s * 31 + c.charCodeAt(0), 7) % 100000)
  const out: Record<string, number[]> = {}
  for (const l of v3Lineas) {
    // La mitad de las líneas casi no cambia; el resto proyectaba bastante distinto.
    const factor = rand() > 0.5 ? 0.88 + rand() * 0.26 : 0.97 + rand() * 0.06
    out[l.id] = l.realForecast.map((v, i) => (i < mesesReales ? v : v / factor))
  }
  comparados.set(id, out)
  return out
}
