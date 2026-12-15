import { cn } from '@/shared/lib/utils'
import { monthLabels } from '@/data/reales'
import { mesesCerrados } from '../lib/reales-anio'
import { realesColsForMode, REALES_SUBPEP_COL_W } from '../lib/reales-table-cols'
import { COLS_RESUMEN, gruposReales } from '../lib/reales-grupos'

const thIdent = 'p-[9px_10px] text-left text-[10.5px] font-bold tracking-[0.04em] text-[#1A3FA0] uppercase whitespace-nowrap bg-[#F4F6FB]'
const thGrupo = 'p-[8px_8px] text-center text-[11px] font-bold whitespace-nowrap border-b border-white'
const thCol = 'p-[9px_8px] text-right text-[10.5px] font-bold tracking-[0.04em] uppercase whitespace-nowrap'

interface RealesTableHeaderProps {
  mode: 'n4' | 'n7'
  visibleCols: string[]
  showSubPepCol?: boolean
  identityLabel?: string
}

/** Encabezado en dos filas: los títulos de grupo (meses cerrados, meses abiertos, acumulado y total anual) y, debajo,
 * los meses y columnas de cada grupo. El color de cada grupo vive solo aquí, en los títulos. */
export function RealesTableHeader({ mode, visibleCols, showSubPepCol = true, identityLabel }: RealesTableHeaderProps) {
  const cols = realesColsForMode(mode).filter((c) => visibleCols.includes(c.key))
  const showSubPep = mode === 'n7' && showSubPepCol
  const identitySticky = showSubPep ? 'left-[72px]' : 'left-0'
  const label = identityLabel ?? (mode === 'n7' ? 'PEP N7' : 'Servicio')
  const labelN4 = identityLabel ?? (mode === 'n7' ? 'PEP N7' : 'Servicio N4')
  const g = gruposReales()
  const cerrados = mesesCerrados()

  return (
    <thead>
      <tr>
        {showSubPep && <th className={cn(thIdent, 'sticky left-0 z-[2]', REALES_SUBPEP_COL_W)} />}
        <th className={cn(thIdent, 'sticky z-[2]', identitySticky)}>{label}</th>
        <th colSpan={cols.length} className="bg-[#F4F6FB]" />
        <th colSpan={cerrados} className={cn(thGrupo, g.cerrados.bg, g.cerrados.text)}>
          {g.cerrados.label}
        </th>
        {cerrados < 12 && (
          <th colSpan={12 - cerrados} className={cn(thGrupo, g.abiertos.bg, g.abiertos.text)}>
            {g.abiertos.label}
          </th>
        )}
        <th colSpan={3} className={cn(thGrupo, g.acumulado.bg, g.acumulado.text)}>
          {g.acumulado.label}
        </th>
        <th colSpan={3} className={cn(thGrupo, g.anual.bg, g.anual.text)}>
          {g.anual.label}
        </th>
      </tr>
      <tr className="border-b border-border">
        {showSubPep && <th className={cn(thIdent, 'sticky left-0 z-[2] text-center', REALES_SUBPEP_COL_W)}>SubPEP</th>}
        <th className={cn(thIdent, 'sticky z-[2] min-w-[240px]', identitySticky)}>{labelN4}</th>
        {cols.map((c) => (
          <th key={c.key} className={cn(thIdent, 'min-w-[85px]')}>
            {c.label}
          </th>
        ))}
        {monthLabels.map((m, i) => {
          const grupo = i < cerrados ? g.cerrados : g.abiertos
          return (
            <th key={m} className={cn('min-w-[64px] p-[9px_8px] text-right text-[12px] font-bold whitespace-nowrap', grupo.bg, grupo.text)}>
              {m.slice(0, 3)}
            </th>
          )
        })}
        {COLS_RESUMEN.map((c) => (
          <th key={`a-${c}`} className={cn(thCol, 'min-w-[80px]', g.acumulado.bg, g.acumulado.text)}>
            {c}
          </th>
        ))}
        {COLS_RESUMEN.map((c) => (
          <th key={`t-${c}`} className={cn(thCol, 'min-w-[80px]', g.anual.bg, g.anual.text)}>
            {c}
          </th>
        ))}
      </tr>
    </thead>
  )
}
