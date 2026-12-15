import { cn } from '@/shared/lib/utils'
import type { ForecastRound } from '@/data/forecast'
import { COMPARISON_SERIES, fmtRealesOrDash, type ComparisonSeries, type RealesTotals } from '../lib/reales-calc'
import { forecastRoundFactor } from '../lib/forecast-comparison'
import { REALES_SUBPEP_COL_W } from '../lib/reales-table-cols'
import { CHIP_COMPARACION, claseVar, conSigno, FONDO_ABIERTO, fondoMes, pctSigno } from '../lib/reales-grupos'

interface RealesComparisonRowProps {
  seriesKey: ComparisonSeries['key']
  months: number[]
  /** Presupuesto mensual de la línea (para la fila Presupuesto). */
  planMonths: number[]
  totals: RealesTotals
  currency: string
  colsColSpan: number
  showSubPep: boolean
  /** Última fila de comparación de la línea: cierra el bloque con borde sólido. */
  ultima: boolean
  forecastRound?: ForecastRound | null
}

const bg = 'bg-[#F7F8FC]'
const num = 'p-[11px_8px] text-right text-[12px] tabular-nums whitespace-nowrap'

/** Fila de comparación bajo el Proyectado (Presupuesto, Forecast cerrado o Año anterior): gris suave, separada por
 * línea de puntos, con su chip de color. La variación es el Proyectado contra esta fila (solo Presupuesto y
 * Forecast; el año anterior se lee como referencia). */
export function RealesComparisonRow({ seriesKey, months, planMonths, totals, currency, colsColSpan, showSubPep, ultima, forecastRound }: RealesComparisonRowProps) {
  const cfg = COMPARISON_SERIES[seriesKey]
  const chip = CHIP_COMPARACION[seriesKey]
  const fmt = (n: number) => fmtRealesOrDash(n, currency)
  const factor = seriesKey === 'forecast' && forecastRound ? forecastRoundFactor(forecastRound) : cfg.factor
  const isPlan = cfg.appliesTo === 'plan'
  const own = isPlan ? planMonths : months.map((v) => v * factor)
  const conVar = seriesKey !== 'anioAnterior'

  const ownAcum = (isPlan ? totals.planAcum : totals.real) * factor
  const varAcum = totals.real - ownAcum
  const varAcumPct = ownAcum !== 0 ? (varAcum / ownAcum) * 100 : null
  const ownAnual = (isPlan ? totals.plan : totals.realMasForecast) * factor
  const varAnual = totals.realMasForecast - ownAnual
  const varAnualPct = ownAnual !== 0 ? (varAnual / ownAnual) * 100 : null

  return (
    <tr className={cn(bg, ultima ? 'border-b border-border' : 'border-b border-dashed border-[#C3C9D9]')}>
      {showSubPep && <td className={cn('sticky left-0 z-[1]', bg, REALES_SUBPEP_COL_W)} />}
      <td className={cn('sticky z-[1] p-[8px_10px_8px_34px]', bg, showSubPep ? 'left-[72px]' : 'left-0')}>
        <span className={cn('inline-flex min-w-[96px] items-center justify-center rounded-md border px-2 py-0.5 text-[10.5px] font-bold whitespace-nowrap', chip.className)}>{chip.label}</span>
      </td>
      <td colSpan={colsColSpan} />
      {own.map((v, i) => (
        <td key={i} className={cn(num, fondoMes(i), v === 0 ? 'text-muted-foreground' : 'text-[#3A4252]')}>
          {fmt(v)}
        </td>
      ))}
      <td className={cn(num, 'font-semibold text-[#14213D]')}>{fmt(ownAcum)}</td>
      <td className={cn(num, 'font-semibold', claseVar(varAcum))}>{conVar && conSigno(varAcum, fmt)}</td>
      <td className={cn(num, 'font-semibold', claseVar(varAcum))}>{conVar && pctSigno(varAcumPct)}</td>
      <td className={cn(num, FONDO_ABIERTO, 'font-semibold text-[#14213D]')}>{fmt(ownAnual)}</td>
      <td className={cn(num, FONDO_ABIERTO, 'font-semibold', claseVar(varAnual))}>{conVar && conSigno(varAnual, fmt)}</td>
      <td className={cn(num, FONDO_ABIERTO, 'font-semibold', claseVar(varAnual))}>{conVar && pctSigno(varAnualPct)}</td>
    </tr>
  )
}
