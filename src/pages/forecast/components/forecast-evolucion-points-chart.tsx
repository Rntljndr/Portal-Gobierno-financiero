import { monthKeys, monthLabelsShort } from '@/data/reporteria'
import { HoverTooltip } from '@/shared/ui'
import { useHoverTooltip } from '@/shared/lib/use-hover-tooltip'
import { ANTERIOR_COLOR, PLAN_COLOR, tipMesForecast } from '../lib/forecast-chart-tip'
import { buildChartScale, CHART_H, CHART_W } from '../lib/forecast-chart-scale'

interface ForecastEvolucionPointsChartProps {
  meses: Record<string, number>
  cutoff: number
  /** Plan de referencia (C9): agrega una línea punteada de Plan para comparar contra ella — ver
   * ForecastEvolucionChart. */
  plan?: Record<string, number>
  /** Forecast anterior elegido en la Comparativa (M3) — tercera línea, distinta de Plan. */
  anterior?: Record<string, number>
}


/** Variante de puntos (F: "una en el gráfico de barras y el otro de puntos con un selector") de
 * ForecastEvolucionChart — misma escala/geometría (forecast-chart-scale.ts), reemplaza las barras por
 * un punto + línea que conecta los 12 meses. */
export function ForecastEvolucionPointsChart({ meses, cutoff, plan, anterior }: ForecastEvolucionPointsChartProps) {
  const values = monthKeys.map((k) => meses[k] || 0)
  const planValues = plan ? monthKeys.map((k) => plan[k] || 0) : []
  const anteriorValues = anterior ? monthKeys.map((k) => anterior[k] || 0) : []
  const scale = buildChartScale([...values, ...planValues, ...anteriorValues], values.length)
  const zeroY = scale.yVal(0)
  const points = values.map((v, i) => `${scale.monthCx(i)},${scale.yVal(v)}`).join(' ')
  const planPoints = planValues.map((v, i) => `${scale.monthCx(i)},${scale.yVal(v)}`).join(' ')
  const hover = useHoverTooltip()
  const anteriorPoints = anteriorValues.map((v, i) => `${scale.monthCx(i)},${scale.yVal(v)}`).join(' ')

  return (
    <div>
      <svg viewBox={`0 0 ${CHART_W} ${CHART_H}`} width="100%" height={CHART_H} className="block overflow-visible text-[11px]">
        <line x1={0} y1={zeroY} x2={CHART_W} y2={zeroY} stroke="#E4EAF6" strokeWidth={1.5} />
        {plan && <polyline points={planPoints} fill="none" stroke={PLAN_COLOR} strokeWidth={1.5} strokeDasharray="4 2" />}
        {anterior && <polyline points={anteriorPoints} fill="none" stroke={ANTERIOR_COLOR} strokeWidth={1.5} strokeDasharray="2 2" />}
        <polyline points={points} fill="none" stroke="var(--color-primary)" strokeWidth={1.5} opacity={0.5} />
        {values.map((v, i) => {
          const closed = i < cutoff
          const y = scale.yVal(v)
          const cx = scale.monthCx(i)
          return (
            <g key={monthKeys[i]}>
              {plan && (
                <circle cx={cx} cy={scale.yVal(planValues[i])} r={2.5} fill={PLAN_COLOR} />
              )}
              {anterior && (
                <circle cx={cx} cy={scale.yVal(anteriorValues[i])} r={2.5} fill={ANTERIOR_COLOR} />
              )}
              <circle cx={cx} cy={y} r={closed ? 3.5 : 3} fill={closed ? 'var(--color-primary)' : '#fff'} stroke="var(--color-primary)" strokeWidth={1.5} />
              <text x={cx} y={CHART_H - 6} textAnchor="middle" fill="#94A3B8" fontSize={9}>
                {monthLabelsShort[i]}
              </text>
            </g>
          )
        })}
        {/* Franja de cada mes: tooltip con todas las series del mes. */}
        {values.map((v, i) => (
          <rect key={`h-${monthKeys[i]}`} x={scale.monthCx(i) - scale.groupW / 2} y={0} width={scale.groupW} height={CHART_H} fill="transparent" {...hover.en(tipMesForecast(i, i < cutoff, v, plan ? planValues[i] : undefined, anterior ? anteriorValues[i] : undefined))} />
        ))}
      </svg>
      {hover.tip && <HoverTooltip {...hover.tip} />}
      <div className="mt-1 flex items-center gap-3 text-[10px] text-muted-foreground">
        {plan && (
          <span className="flex items-center gap-1">
            <span className="inline-block size-2 rounded-full" style={{ background: PLAN_COLOR }} /> Plan
          </span>
        )}
        <span className="flex items-center gap-1">
          <span className="inline-block size-2 rounded-full bg-primary" /> Real
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block size-2 rounded-full border border-primary bg-white" /> Forecast
        </span>
        {anterior && (
          <span className="flex items-center gap-1">
            <span className="inline-block size-2 rounded-full" style={{ background: ANTERIOR_COLOR }} /> Forecast anterior
          </span>
        )}
      </div>
    </div>
  )
}
