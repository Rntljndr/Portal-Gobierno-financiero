/**
 * Pestañas y filtros del módulo PMO con los patrones de Gestión de gastos: pestañas de estado con contador
 * (StatusTabs de Mis servicios), botón "Filtros" con contador y panel colapsable (Forecast / Reales).
 */
import type { ReactNode } from 'react'
import { Icon, Switch } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'
import { tabClass } from './pmo-classes'

/** Contador de una pestaña: gris inactivo, azul activo (StatusTabs). */
export function TabCount({ active, children }: { active: boolean; children: ReactNode }) {
  return (
    <span className={cn('flex min-w-[22px] items-center justify-center rounded-full px-1.5 py-0.5 text-[10.5px] font-bold', active ? 'bg-primary text-white' : 'bg-slate-200 text-muted-foreground')}>
      {children}
    </span>
  )
}

interface PmoTabsProps {
  options: { value: string; label: ReactNode; count?: number }[]
  value: string
  onChange: (v: string) => void
  label?: string
  className?: string
}

/** Pestañas de estado / sección (StatusTabs de Gestión de gastos). */
export function PmoTabs({ options, value, onChange, label, className }: PmoTabsProps) {
  return (
    <div role="tablist" aria-label={label} className={cn('flex flex-wrap gap-1 border-b border-border', className)}>
      {options.map((o) => (
        <button key={o.value} type="button" role="tab" aria-selected={value === o.value} onClick={() => onChange(o.value)} className={tabClass(value === o.value)}>
          {o.label}
          {o.count !== undefined && <TabCount active={value === o.value}>{o.count}</TabCount>}
        </button>
      ))}
    </div>
  )
}

/** Botón "Filtros" con contador de filtros activos (ForecastFilterToggle / RealesFilterToggle). */
export function PmoFilterToggle({ open, onToggle, activeCount }: { open: boolean; onToggle: () => void; activeCount: number }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      className="inline-flex items-center gap-2.5 rounded-[10px] border-[1.5px] border-primary/30 bg-white px-4 py-2.5 text-[13.5px] font-bold text-primary hover:border-primary hover:bg-[#F4F7FE]"
    >
      <Icon name="filter" size={15} color="var(--color-primary)" />
      <span>Filtros</span>
      {activeCount > 0 && <span className="flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary px-1.5 text-[10.5px] font-bold text-white">{activeCount}</span>}
      <Icon name={open ? 'chevron_up' : 'chevron_down'} size={13} color="var(--color-primary)" />
    </button>
  )
}

/** Panel colapsable de filtros (ForecastFiltersPanel). */
export function PmoFiltersPanel({ open, activeCount, onClear, children }: { open: boolean; activeCount: number; onClear: () => void; children: ReactNode }) {
  if (!open) return null
  return (
    <div className="flex flex-col gap-3.5 rounded-xl border border-border bg-white p-4.5 shadow-[0_4px_16px_rgba(6,20,60,0.06)]">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{children}</div>
      <div className="flex justify-end border-t border-primary/10 pt-2">
        <button
          type="button"
          onClick={onClear}
          disabled={activeCount === 0}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[12.5px] font-semibold text-cs-gris-oscuro hover:bg-[#F1F4FA] disabled:opacity-40"
        >
          <Icon name="trash" size={13} color="currentColor" /> Limpiar filtros {activeCount > 0 && `(${activeCount})`}
        </button>
      </div>
    </div>
  )
}

export function PmoFilterField({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <label className="mb-1 block text-[11px] font-bold tracking-[0.04em] text-muted-foreground uppercase">{label}</label>
      {children}
    </div>
  )
}

/** Filtro sí/no dentro del panel (Switch del portal). */
export function PmoSwitchField({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <PmoFilterField label={label}>
      <div className="flex h-[38px] items-center gap-2.5">
        <Switch checked={checked} onChange={onChange} label={label} />
        <span className="text-[12.5px] text-foreground">{checked ? 'Sí' : 'No'}</span>
      </div>
    </PmoFilterField>
  )
}

/** Conteo de resultados (SearchToolbar). */
export function PmoResultCount({ count }: { count: number }) {
  return (
    <span aria-live="polite" className="text-[12.5px] text-muted-foreground">
      {count} {count === 1 ? 'resultado' : 'resultados'}
    </span>
  )
}
