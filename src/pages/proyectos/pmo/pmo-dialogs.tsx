/**
 * Diálogos y filtros que incorpora la v2 del prototipo PMO, con los componentes del portal: panel lateral
 * (Drawer) para Historial y Compartir, y selección múltiple (MultiSelect) en los filtros avanzados.
 */
import { cloneElement, isValidElement, useState, type ReactElement, type ReactNode } from 'react'
import { Button, Drawer, MultiSelect, Switch } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'
import { filterInputClass } from './pmo-classes'
import { PmoFilterField } from './pmo-filters'
import './pmo-print.css'

interface PmoSheetProps {
  trigger: ReactNode
  title: string
  subtitle?: string
  onOpenChange?: (open: boolean) => void
  children: ReactNode
}

/** Botón que abre un panel lateral del portal (reemplaza Dialog.Root + Trigger del prototipo). */
export function PmoSheet({ trigger, title, subtitle, onOpenChange, children }: PmoSheetProps) {
  const [open, setOpen] = useState(false)
  const change = (next: boolean) => {
    setOpen(next)
    onOpenChange?.(next)
  }
  const button = isValidElement(trigger)
    ? cloneElement(trigger as ReactElement<{ onClick?: () => void }>, { onClick: () => change(true) })
    : trigger
  return (
    <>
      {button}
      <Drawer open={open} onClose={() => change(false)} title={title} subtitle={subtitle} wide>
        {children}
      </Drawer>
    </>
  )
}

interface PmoInlineSearchProps {
  value: string
  onChange: (v: string) => void
  label: string
  toggleLabel?: string
  toggled?: boolean
  onToggle?: () => void
  clearLabel: string
  onClear?: () => void
}

/** Búsqueda en línea junto a los filtros avanzados: campo e interruptor de los paneles de filtros del portal. */
export function PmoInlineSearch({ value, onChange, label, toggleLabel, toggled = false, onToggle, clearLabel, onClear }: PmoInlineSearchProps) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <input className={cn(filterInputClass, 'max-w-sm')} value={value} onChange={(e) => onChange(e.target.value)} aria-label={label} placeholder={label} />
      {toggleLabel && onToggle && (
        <div className="flex items-center gap-2.5 text-[12.5px] text-foreground">
          <Switch checked={toggled} onChange={() => onToggle()} label={toggleLabel} />
          <span>{toggleLabel}</span>
        </div>
      )}
      {onClear && (
        <Button variant="ghost" onClick={onClear}>
          {clearLabel}
        </Button>
      )}
    </div>
  )
}

/** Filtro de selección múltiple con el MultiSelect del portal (filtros avanzados de la v2). */
export function PmoMultiFilter({ label, options, value, onChange, placeholder }: { label: string; options: string[]; value: string[]; onChange: (v: string[]) => void; placeholder: string }) {
  return (
    <PmoFilterField label={label}>
      <MultiSelect placeholder={placeholder} options={options} values={value} onChange={onChange} />
    </PmoFilterField>
  )
}
