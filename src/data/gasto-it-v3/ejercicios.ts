import { V3_EJERCICIO } from './catalogo'
import { rng, v3Lineas, type V3Linea } from './lineas'

const cache = new Map<number, V3Linea[]>()

/** Líneas de un ejercicio cerrado. DATO DE EJEMPLO: el real de 2025 es el "real año anterior" de 2026; 2024 se
 * deriva de 2025. Cada año cerrado tiene su plan (el real quedó entre −3 % y +7 % del plan, con variación mes a mes) y su propio año
 * anterior. El ejercicio en curso devuelve las líneas vigentes. */
export function v3LineasDe(anio: number): V3Linea[] {
  if (anio >= V3_EJERCICIO) return v3Lineas
  const hit = cache.get(anio)
  if (hit) return hit
  const siguiente = v3LineasDe(anio + 1)
  const rand = rng(9000 + anio)
  const out = siguiente.map((l) => {
    const real = anio === V3_EJERCICIO - 1 ? l.realAnioAnterior : l.realForecast.map((v) => v * (0.9 + rand() * 0.06))
    const fPlan = 0.97 + rand() * 0.1
    const fAnt = 0.9 + rand() * 0.06
    return { ...l, realForecast: real, plan: real.map((v) => v / (fPlan * (0.97 + rand() * 0.06))), realAnioAnterior: real.map((v) => v * fAnt) }
  })
  cache.set(anio, out)
  return out
}
