import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/utils'

interface ReporteTabsProps<T extends string> {
  value: T
  onChange: (v: T) => void
  options: { value: T; label: string }[]
  /** Acciones a la derecha de las pestañas (Columnas, Descargar, Expandir todo…). */
  extra?: ReactNode
  className?: string
}

/** Pestañas de las tablas de los reportes: las de "Explorar en detalle" de la Reportería de planificación (texto
 * 13,5 px, línea inferior y la activa en azul con su subrayado). Todos los reportes con pestañas sobre una tabla
 * usan esta. */
export function ReporteTabs<T extends string>({ value, onChange, options, extra, className }: ReporteTabsProps<T>) {
  return (
    <div className={cn('flex flex-wrap items-end justify-between gap-3 border-b-2 border-border', className)} role="tablist">
      <div className="flex flex-wrap">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            role="tab"
            aria-selected={o.value === value}
            onClick={() => onChange(o.value)}
            className={cn('-mb-0.5 px-6 py-2.5 text-[13.5px] font-medium text-muted-foreground hover:text-primary', o.value === value && 'border-b-2 border-primary font-bold text-primary')}
          >
            {o.label}
          </button>
        ))}
      </div>
      {extra && <div className="mb-2 flex items-center gap-2">{extra}</div>}
    </div>
  )
}
