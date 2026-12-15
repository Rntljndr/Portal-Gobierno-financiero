import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/utils'

interface Opcion<T extends string> {
  value: T
  label: string
}

interface Props<T extends string> {
  value: T
  onChange: (v: T) => void
  opciones: Opcion<T>[]
  children: ReactNode
}

/** Panel con "Selecciona vista" y las vistas en chips; el contenido elegido se muestra justo debajo, dentro del
 * mismo recuadro. */
export function VistaPanel<T extends string>({ value, onChange, opciones, children }: Props<T>) {
  return (
    <div className="rounded-xl border border-border-table bg-white">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-3 border-b border-border-table px-6 py-4">
        <span data-marca="titulo" className="text-lg leading-snug font-bold text-primary">Selecciona vista</span>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Sección del reporte">
          {opciones.map((o) => {
            const activa = o.value === value
            return (
              <button
                key={o.value}
                type="button"
                role="tab"
                id={`vista-${o.value}`}
                aria-selected={activa}
                aria-controls="panel-vista"
                onClick={() => onChange(o.value)}
                className={cn(
                  'rounded-full border px-4 py-1.5 text-sm transition-colors',
                  activa ? 'border-primary bg-primary font-medium text-white' : 'border-info-line bg-white text-primary hover:bg-surface-hover',
                )}
              >
                {o.label}
              </button>
            )
          })}
        </div>
      </div>
      <div id="panel-vista" role="tabpanel" aria-labelledby={`vista-${value}`} className="p-6">
        {children}
      </div>
    </div>
  )
}
