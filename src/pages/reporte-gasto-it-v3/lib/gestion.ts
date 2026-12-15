import { V3_MES_EN_CURSO, V3_MESES_CERRADOS, V3_ULTIMO_CIERRE, v3Gestion, v3UltimoForecast, type V3Linea } from '@/data/gasto-it-v3'

const sum = (xs: number[]) => xs.reduce((s, v) => s + v, 0)
const pct = (a: number, b: number) => (b > 0 ? (a / b) * 100 : 0)
/** Diferencias menores a esto se consideran "sin cambio" (ruido de redondeo). */
const UMBRAL = 0.5

/** Las dos versiones del forecast en un período, con el plan del mismo período: la que se está editando y el forecast
 * anterior (el último forecast cerrado: real cerrado + su proyección). */
export interface VersFcst {
  plan: number
  anterior: number
  edicion: number
}

/** Año completo (real cerrado + forecast de los meses abiertos) de las dos versiones, y cuántas líneas cambian en la
 * edición contra el forecast vigente. */
export interface CompFcst extends VersFcst {
  modificadas: number
  total: number
}

const versiones = (lineas: V3Linea[], a: number, b: number): VersFcst => ({
  plan: sum(lineas.map((l) => sum(l.plan.slice(a, b)))),
  anterior: sum(lineas.map((l) => sum(l.realForecast.slice(a, b)))),
  edicion: sum(lineas.map((l) => sum(v3Gestion[l.id].enEdicion.slice(a, b)))),
})

export function compararForecast(lineas: V3Linea[]): CompFcst {
  const modificadas = lineas.filter((l) => Math.abs(sum(v3Gestion[l.id].enEdicion) - sum(l.realForecast)) > UMBRAL).length
  return { ...versiones(lineas, 0, 12), modificadas, total: lineas.length }
}

/** Variación de `a` contra `b`, en monto y en %. */
export const varDe = (a: number, b: number) => ({ monto: a - b, pct: b > 0 ? ((a - b) / b) * 100 : 0 })

/** Meses abiertos, mes a mes, con las dos versiones y el plan. */
export function fcstPorMes(lineas: V3Linea[]): ({ mes: number } & VersFcst)[] {
  return Array.from({ length: 12 - V3_MESES_CERRADOS }, (_, k) => ({ mes: V3_MESES_CERRADOS + k, ...versiones(lineas, V3_MESES_CERRADOS + k, V3_MESES_CERRADOS + k + 1) }))
}

/** Cumplimiento del último mes cerrado: el real contra el forecast de ese mes (su última proyección) y el plan. */
export interface CumplFcst {
  real: number
  forecast: number
  plan: number
}

export const cumplimientoCierre = (lineas: V3Linea[]): CumplFcst => ({
  real: sum(lineas.map((l) => l.realForecast[V3_ULTIMO_CIERRE])),
  forecast: sum(lineas.map((l) => v3UltimoForecast[l.id][V3_ULTIMO_CIERRE])),
  plan: sum(lineas.map((l) => l.plan[V3_ULTIMO_CIERRE])),
})

/** Real acumulado hasta el último mes cerrado (Ene a ese mes), con lo que traía cada versión y el plan. */
export const fcstAcumCerrado = (lineas: V3Linea[]): VersFcst => versiones(lineas, 0, V3_MESES_CERRADOS)

/** Preliminares del mes en curso contra el forecast de ese mes. */
export interface CompPrelim {
  planMes: number
  forecastMes: number
  preliminar: number
  avancePct: number
  dif: number
  anioAnterior: number
  sobreForecast: number
}

export function compararPreliminar(lineas: V3Linea[]): CompPrelim {
  const i = V3_MES_EN_CURSO
  const forecastMes = sum(lineas.map((l) => l.realForecast[i]))
  const preliminar = sum(lineas.map((l) => v3Gestion[l.id].preliminar))
  const sobreForecast = lineas.filter((l) => v3Gestion[l.id].preliminar > l.realForecast[i]).length
  return { planMes: sum(lineas.map((l) => l.plan[i])), forecastMes, preliminar, avancePct: pct(preliminar, forecastMes), dif: preliminar - forecastMes, anioAnterior: sum(lineas.map((l) => l.realAnioAnterior[i])), sobreForecast }
}

/** El año con los preliminares: acumulado (real cerrado + preliminar del mes) y proyectado (acumulado + último
 * forecast de los meses que faltan), cada uno contra su plan. */
export interface PrelimAnio {
  acum: number
  planAcum: number
  /** Real cerrado + último forecast del mes abierto (la referencia del acumulado contra forecast). */
  fcstAcum: number
  proy: number
  planAnual: number
  /** Real cerrado + último forecast de los meses abiertos. */
  fcstAnual: number
}

export function preliminarAnio(lineas: V3Linea[]): PrelimAnio {
  const i = V3_MES_EN_CURSO
  const t: PrelimAnio = { acum: 0, planAcum: 0, fcstAcum: 0, proy: 0, planAnual: 0, fcstAnual: 0 }
  for (const l of lineas) {
    const acum = sum(l.realForecast.slice(0, i)) + v3Gestion[l.id].preliminar
    t.acum += acum
    t.planAcum += sum(l.plan.slice(0, i + 1))
    t.fcstAcum += sum(l.realForecast.slice(0, i + 1))
    t.proy += acum + sum(l.realForecast.slice(i + 1))
    t.planAnual += sum(l.plan)
    t.fcstAnual += sum(l.realForecast)
  }
  return t
}
