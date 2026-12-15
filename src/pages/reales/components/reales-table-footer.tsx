import { cn } from '@/shared/lib/utils'
import { fmtReales, type RealesTotals } from '../lib/reales-calc'
import { claseVar, conSigno, FONDO_ABIERTO, fondoMes, pctSigno } from '../lib/reales-grupos'

interface RealesTableFooterProps {
  rowCount: number
  itemLabel: string
  identityColSpan: number
  monthTotals: number[]
  grandTotals: RealesTotals
  currency: string
}

export function RealesTableFooter({ rowCount, itemLabel, identityColSpan, monthTotals, grandTotals, currency }: RealesTableFooterProps) {
  const fmt = (n: number) => fmtReales(n, currency)

  return (
    <tfoot>
      <tr className="border-t-2 border-border bg-[#FAFBFE] font-bold">
        <td className="p-[13px_14px] sticky left-0 z-[1] bg-[#FAFBFE] text-[12.5px] whitespace-nowrap text-cs-gris-oscuro">
          Total <span className="ml-2 text-[10.5px] font-medium text-muted-foreground">{rowCount} {itemLabel}</span>
        </td>
        <td colSpan={identityColSpan} className="bg-[#FAFBFE]" />
        {monthTotals.map((v, i) => (
          <td
            key={i}
            className={cn('p-[13px_8px] text-right text-[12.5px] tabular-nums whitespace-nowrap text-[#14213D]', fondoMes(i))}
          >
            {fmt(v)}
          </td>
        ))}
        <td className="p-[13px_8px] text-right text-[12.5px] whitespace-nowrap text-[#1A3FA0]">{fmt(grandTotals.real)}</td>
        <td className={cn('p-[13px_14px] text-right text-[12.5px] tabular-nums whitespace-nowrap', claseVar(grandTotals.desvioAcumMonto))}>{conSigno(grandTotals.desvioAcumMonto, fmt)}</td>
        <td className={cn('p-[13px_14px] text-right text-[12.5px] tabular-nums whitespace-nowrap', claseVar(grandTotals.desvioAcumPct))}>{pctSigno(grandTotals.desvioAcumPct)}</td>
        <td className={cn('p-[13px_8px] text-right text-[12.5px] whitespace-nowrap text-[#14213D]', FONDO_ABIERTO)}>{fmt(grandTotals.realMasForecast)}</td>
        <td className={cn('p-[13px_14px] text-right text-[12.5px] tabular-nums whitespace-nowrap', FONDO_ABIERTO, claseVar(grandTotals.desvio))}>{conSigno(grandTotals.desvio, fmt)}</td>
        <td className={cn('p-[13px_14px] text-right text-[12.5px] tabular-nums whitespace-nowrap', FONDO_ABIERTO, claseVar(grandTotals.pctDesvio))}>{pctSigno(grandTotals.pctDesvio)}</td>
      </tr>
    </tfoot>
  )
}
