import { monthLabelsShort } from '@/data/reporteria'
import { tonoDe } from '@/shared/lib/use-hover-tooltip'
import type { TooltipDatos } from '@/shared/ui/hover-tooltip'

export const PLAN_COLOR = '#94A3B8'
export const ANTERIOR_COLOR = '#F59E0B'
export const FORECAST_COLOR = '#7FB2F0'
export const REAL_COLOR = '#0047B0'

/** Monto completo, como en la tabla y el proyectado de la página ($13.570). */
const fmt = (v: number) => `$${Math.round(Math.abs(v)).toLocaleString('es-CL')}`

/** Tooltip de un mes de los gráficos de evolución: real o forecast, el plan y el forecast anterior (si se
 * muestran) y la variación contra el plan. */
export function tipMesForecast(i: number, cerrado: boolean, valor: number, plan?: number, anterior?: number): TooltipDatos {
  const filas: TooltipDatos['filas'] = [{ label: cerrado ? 'Real' : 'Forecast', valor: fmt(valor), color: cerrado ? REAL_COLOR : FORECAST_COLOR }]
  if (plan !== undefined) filas.push({ label: 'Plan', valor: fmt(plan), color: PLAN_COLOR })
  if (anterior !== undefined) filas.push({ label: 'Forecast anterior', valor: fmt(anterior), color: ANTERIOR_COLOR })
  if (plan !== undefined && plan > 0) {
    const d = valor - plan
    filas.push({ label: 'Var. vs plan', valor: `${d > 0 ? '+' : d < 0 ? '−' : ''}${fmt(d)} · ${d > 0 ? '+' : d < 0 ? '−' : ''}${Math.abs((d / plan) * 100).toFixed(1).replace('.', ',')} %`, tono: tonoDe(d) })
  }
  return { titulo: monthLabelsShort[i], filas }
}
