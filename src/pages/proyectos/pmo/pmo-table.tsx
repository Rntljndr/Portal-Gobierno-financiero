/**
 * Tablas, estado vacío, acordeón e íconos del módulo PMO con los patrones de Gestión de gastos: celdas de
 * Mis servicios / Forecast, encabezado ordenable (↑/↓), Pagination, EmptyState y acordeón tipo DataAccordion.
 */
import { Children, isValidElement, useEffect, useState, type HTMLAttributes, type ReactElement, type ReactNode, type TdHTMLAttributes, type ThHTMLAttributes } from 'react'
import { EmptyState, Icon, Pagination, type IconName } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'
import { CELL_VISUAL, TD, TH, layoutClasses } from './pmo-classes'

export function PThead({ className, ...props }: HTMLAttributes<HTMLTableSectionElement>) {
  return <thead className={layoutClasses(className, CELL_VISUAL)} {...props} />
}

export function PTh({ className, scope, ...props }: ThHTMLAttributes<HTMLTableCellElement>) {
  // Encabezado de fila: estilo de celda (como la primera columna de las tablas de gastos), no el de columna.
  const base = scope === 'row' ? cn(TD, 'text-left font-semibold') : TH
  return <th scope={scope} className={cn(base, layoutClasses(className, CELL_VISUAL))} {...props} />
}

export function PTd({ className, ...props }: TdHTMLAttributes<HTMLTableCellElement>) {
  return <td className={cn(TD, layoutClasses(className, CELL_VISUAL))} {...props} />
}

export function PTr({ className, ...props }: HTMLAttributes<HTMLTableRowElement>) {
  return <tr className={layoutClasses(className, CELL_VISUAL)} {...props} />
}

/** Encabezado ordenable, mismo patrón que SortableHeader de Mis servicios. */
export function SortTh({ label, col, sort, onSort, className }: { label: ReactNode; col: string; sort: { col: string | null; dir: 'asc' | 'desc' }; onSort: (col: string) => void; className?: string }) {
  const active = sort.col === col
  return (
    <th scope="col" className={cn(TH, active && 'text-primary', className)} aria-sort={active ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none'}>
      <span className="inline-flex items-center gap-1">
        {label}
        <button type="button" onClick={() => onSort(col)} aria-label="Ordenar" className={cn('rounded p-0.5 text-muted-foreground hover:bg-[#E8EEFB]', active && 'font-bold text-primary')}>
          {active && sort.dir === 'asc' ? '↑' : '↓'}
        </button>
      </span>
    </th>
  )
}

/** Pagination del portal; se oculta cuando todo cabe en una página. */
export function PmoPagination({ page, totalPages, total, pageSize, onPage, itemLabel }: { page: number; totalPages: number; total: number; pageSize: number; onPage: (p: number) => void; itemLabel: string }) {
  if (total <= pageSize) return null
  return (
    <div className="pt-4">
      <Pagination page={page} totalPages={totalPages} totalItems={total} pageSize={pageSize} onPageChange={onPage} itemLabel={itemLabel} />
    </div>
  )
}

/** EmptyState del portal, en versión compacta para secciones y fichas. */
export function PEmpty({ text, title = 'Sin registros', icon = 'info', className, children }: { text: ReactNode; title?: string; icon?: IconName; className?: string; children?: ReactNode }) {
  return (
    <div className={cn('my-3', className)}>
      <EmptyState icon={icon} title={title} text={String(text ?? '')} className="p-6" />
      {children && <div className="mt-3 flex justify-center">{children}</div>}
    </div>
  )
}

/* ---------- <details>/<summary> -> acordeón del portal (DataAccordion de Detalle de servicio) ---------- */
export function PSummary({ children }: { children?: ReactNode; className?: string }) {
  return <>{children}</>
}

export function PDetails({
  className,
  open: initial,
  children,
  id,
  onToggle,
}: {
  className?: string
  open?: boolean
  children?: ReactNode
  id?: string
  /** Recibe un objeto con forma de evento (currentTarget.open), compatible con el <details> nativo. */
  onToggle?: (e: { currentTarget: { open: boolean } }) => void
}) {
  const [open, setOpen] = useState(!!initial)
  // Si quien lo usa cambia `open` (p. ej. al ir a un pendiente), el panel lo sigue.
  useEffect(() => {
    if (initial !== undefined) setOpen(!!initial)
  }, [initial])
  const items = Children.toArray(children)
  const idx = items.findIndex((c) => isValidElement(c) && c.type === PSummary)
  const summary = idx >= 0 ? (items[idx] as ReactElement<{ children?: ReactNode }>).props.children : null
  const rest = items.filter((_, i) => i !== idx)
  const toggle = () => {
    const next = !open
    setOpen(next)
    onToggle?.({ currentTarget: { open: next } })
  }
  return (
    <div id={id} tabIndex={id ? -1 : undefined} className={cn('rounded-xl border border-border bg-white', layoutClasses(className))}>
      <button type="button" aria-expanded={open} onClick={toggle} className="flex w-full items-center justify-between gap-3 p-[14px_18px] text-left">
        <span className="min-w-0 flex-1 text-sm font-bold text-primary">{summary}</span>
        <Icon name={open ? 'chevron_up' : 'chevron_down'} size={16} color="var(--color-primary)" />
      </button>
      {open && <div className="p-[0_18px_18px] text-xs">{rest}</div>}
    </div>
  )
}
