import { cn } from '@/shared/lib/utils'
import { Icon } from '@/shared/ui'
import type { RealesN7Row, RealesRow } from '@/data/reales'
import type { ForecastRound } from '@/data/forecast'
import { calcMonths, calcPlanMonths, calcTotals, fmtReales, type ComparisonSeries } from '../lib/reales-calc'
import { realesColsForMode, REALES_SUBPEP_COL_W } from '../lib/reales-table-cols'
import { claseVar, conSigno, FONDO_ABIERTO, fondoMes, pctSigno } from '../lib/reales-grupos'
import { RealesComparisonRow } from './reales-comparison-row'
import { RealesSubPepCell } from './reales-subpep-cell'
import { ChipProyectado, FlechaVsPlan } from './reales-flecha'

const td = 'p-[14px_10px] text-[12.5px] whitespace-nowrap text-[#3A4252]'
const num = 'p-[14px_8px] text-right text-[12.5px] font-semibold tabular-nums whitespace-nowrap'

interface RealesTableRowProps {
  row: RealesRow | RealesN7Row
  mode: 'n4' | 'n7'
  visibleCols: string[]
  currency: string
  comparisons: ComparisonSeries['key'][]
  forecastRound?: ForecastRound | null
  collapsedRows?: Set<string>
  onToggleRowCollapse?: (codigo: string) => void
  showSubPepCol?: boolean
  onClick?: () => void
}

/** Línea de la tabla de Reales: la fila Proyectado (real de meses cerrados + forecast de los abiertos), en blanco y
 * con flecha frente al presupuesto de cada mes, y debajo sus filas de comparación en gris suave. Las filas no se
 * pintan por columna: el color de los grupos va solo en los títulos del encabezado. */
export function RealesTableRow({
  row,
  mode,
  visibleCols,
  currency,
  comparisons,
  forecastRound = null,
  collapsedRows = new Set(),
  onToggleRowCollapse = () => {},
  showSubPepCol = true,
  onClick,
}: RealesTableRowProps) {
  const months = calcMonths(row)
  const plan = calcPlanMonths(row)
  const totals = calcTotals(row)
  const fmt = (n: number) => fmtReales(n, currency)
  const cols = realesColsForMode(mode).filter((c) => visibleCols.includes(c.key))
  const hasSubPeps = mode === 'n7' && !!row.subPeps?.length
  const showSubPep = mode === 'n7' && showSubPepCol
  const identitySticky = showSubPep ? 'left-[72px]' : 'left-0'
  const rowClickable = mode === 'n4' ? !!onClick : hasSubPeps && !!onClick
  const hasComparisons = comparisons.length > 0
  const rowCollapsed = collapsedRows.has(row.codigo)
  const showComparisons = hasComparisons && !rowCollapsed

  return (
    <>
      <tr
        className={cn('border-t border-border bg-white', showComparisons && 'border-b border-dashed border-b-[#C3C9D9]', rowClickable && 'cursor-pointer hover:bg-[#FBFCFE]')}
        onClick={rowClickable ? onClick : undefined}
        title={rowClickable && mode === 'n7' ? 'Ver SubPEPs' : undefined}
      >
        {showSubPep && <RealesSubPepCell hasSubPeps={hasSubPeps} className={cn(td, 'sticky left-0 z-[1] bg-white text-center', REALES_SUBPEP_COL_W)} />}
        <CeldaServicio nombre={row.nombre} className={cn(td, 'sticky z-[1] bg-white', identitySticky)} conComparativas={hasComparisons} contraida={rowCollapsed} onToggle={() => onToggleRowCollapse(row.codigo)} />
        {cols.map((c) => (
          <td key={c.key} className={cn(td, 'max-w-[160px] overflow-hidden text-ellipsis', c.key === 'nombre' && 'font-semibold text-foreground')}>
            {c.render(row)}
          </td>
        ))}
        {months.map((v, i) => (
          <td key={i} className={cn(num, fondoMes(i), v === 0 ? 'text-muted-foreground' : 'text-[#14213D]')} title={`Plan: ${fmt(plan[i])}`}>
            <span className="inline-flex items-center justify-end gap-1">
              <FlechaVsPlan valor={v} plan={plan[i]} />
              {fmt(v)}
            </span>
          </td>
        ))}
        <ResumenProyectado totals={totals} fmt={fmt} conVar={!showComparisons} />
      </tr>
      {showComparisons &&
        comparisons.map((key, k) => (
          <RealesComparisonRow
            key={key}
            seriesKey={key}
            months={months}
            planMonths={plan}
            totals={totals}
            currency={currency}
            colsColSpan={cols.length}
            showSubPep={showSubPep}
            ultima={k === comparisons.length - 1}
            forecastRound={key === 'forecast' ? forecastRound : null}
          />
        ))}
    </>
  )
}

/** Acumulado y total anual del Proyectado. Con filas de comparación abiertas, la variación se lee en cada una de
 * ellas; contraída, se muestra aquí contra el presupuesto. */
function ResumenProyectado({ totals, fmt, conVar }: { totals: ReturnType<typeof calcTotals>; fmt: (n: number) => string; conVar: boolean }) {
  return (
    <>
      <td className={cn(num, 'font-bold text-[#1A3FA0]')}>{fmt(totals.real)}</td>
      <td className={cn(num, claseVar(totals.desvioAcumMonto))}>{conVar && conSigno(totals.desvioAcumMonto, fmt)}</td>
      <td className={cn(num, claseVar(totals.desvioAcumMonto))}>{conVar && pctSigno(totals.desvioAcumPct)}</td>
      <td className={cn(num, FONDO_ABIERTO, 'font-bold text-[#14213D]')}>{fmt(totals.realMasForecast)}</td>
      <td className={cn(num, FONDO_ABIERTO, claseVar(totals.desvio))}>{conVar && conSigno(totals.desvio, fmt)}</td>
      <td className={cn(num, FONDO_ABIERTO, claseVar(totals.desvio))}>{conVar && pctSigno(totals.pctDesvio)}</td>
    </>
  )
}

interface CeldaServicioProps {
  nombre: string
  className: string
  conComparativas: boolean
  contraida: boolean
  onToggle: () => void
}

/** Nombre del servicio con su chevron de contraer/expandir y, debajo, el chip "Proyectado". */
function CeldaServicio({ nombre, className, conComparativas, contraida, onToggle }: CeldaServicioProps) {
  return (
    <td className={className}>
      <div className="flex items-center gap-2">
        {conComparativas && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onToggle()
            }}
            className="shrink-0 text-[#14213D]"
            aria-label={contraida ? 'Expandir comparativa' : 'Contraer comparativa'}
          >
            <Icon name={contraida ? 'chevron_down' : 'chevron_up'} size={14} color="currentColor" />
          </button>
        )}
        <div className="min-w-0">
          <div className="text-[13.5px] font-bold text-[#14213D]">{nombre}</div>
          {conComparativas && <ChipProyectado />}
        </div>
      </div>
    </td>
  )
}
