import { useState, type ReactNode } from 'react'
import { Button, ColumnsDrawer, Icon, Select } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'
import { METRICAS } from '../../lib'

/** Pestañas visibles del detalle; las demás quedan en "Más" (menos decisiones a la vista). */
const VISIBLES = 5

/** Orden de las columnas (orden común de los reportes); las que se agregan desde "Columnas" van después. */
const ORDEN = ['real', 'plan', 'desv', 'desvPct', 'desvFcPct', 'varPct', 'desvFc', 'ufc', 'ant', 'participacion', 'hcAnt', 'hcPlan', 'hcReal', 'hcForecast']
const COLUMNAS = ORDEN.map((id) => METRICAS.find((m) => m.id === id)).filter((m) => m !== undefined).map((m) => ({ key: m.id, label: m.label }))

interface BarraDetalleProps {
  tabs: string[]
  activa: string
  onTab: (t: string) => void
  columnas: string[]
  onColumnas: (ids: string[]) => void
  /** Acción a la derecha (Descargar). */
  extra: ReactNode
}

/** Barra del Detalle del gasto: 5 pestañas de dimensión a la vista y el resto en "Más", el botón "Columnas" (7 por
 * defecto; montos de forecast y año anterior, participación y headcount se agregan aquí) y Descargar. */
export function BarraDetalle({ tabs, activa, onTab, columnas, onColumnas, extra }: BarraDetalleProps) {
  const [abierto, setAbierto] = useState(false)
  const visibles = tabs.slice(0, VISIBLES)
  const resto = tabs.slice(VISIBLES)
  const enResto = resto.includes(activa)
  return (
    <div className="flex flex-wrap items-end justify-between gap-2 border-b-2 border-border">
      <div className="flex flex-wrap items-center" role="tablist">
        {visibles.map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={t === activa}
            onClick={() => onTab(t)}
            className={cn('-mb-0.5 px-6 py-2.5 text-[13.5px] font-medium text-muted-foreground hover:text-primary', t === activa && 'border-b-2 border-primary font-bold text-primary')}
          >
            {t}
          </button>
        ))}
        {resto.length > 0 && <Select className={cn('mb-1.5 ml-2 w-36', enResto && 'border-primary')} value={enResto ? activa : ''} placeholder={`Más (${resto.length})`} onChange={onTab} options={resto} />}
      </div>
      <div className="mb-2 flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={() => setAbierto(true)}>
          <Icon name="eye" size={14} color="currentColor" />
          Columnas ({columnas.length})
        </Button>
        {extra}
      </div>
      <ColumnsDrawer open={abierto} cols={COLUMNAS} visibleCols={columnas} onApply={(ids) => onColumnas(ORDEN.filter((id) => ids.includes(id)))} onClose={() => setAbierto(false)} />
    </div>
  )
}
