import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/utils'
import { fmtMonto, type Moneda } from '../../lib'
import { Variacion } from './variacion'

export interface FilaVariacion {
  label: string
  /** Base de la comparación (tooltip de la fila), p. ej. "Plan USD 10,4 M". */
  base: string
  monto: number
  pct: number
}

interface TarjetaVariacionesProps {
  titulo: string
  detalle: string
  valor: number
  moneda: Moneda
  /** Dato a la derecha del monto (p. ej. % de los ingresos). */
  extra?: ReactNode
  filas: FilaVariacion[]
  /** Con `onClick` la tarjeta se elige (radio); sin él es solo informativa. */
  activa?: boolean
  onClick?: () => void
  /** Umbral de color de las variaciones (por defecto ±2 %, el de la Visión Tecnología); 0 = color por signo. */
  umbral?: number
}

/** Tarjeta de período de la Visión Tecnología: título y período en una línea, el monto (único valor en negrita) y sus
 * variaciones en texto, con la base de comparación en el tooltip de cada fila. Elegible (radio, la activa con borde de
 * acento) o solo informativa. */
export function TarjetaVariaciones({ titulo, detalle, valor, moneda, extra, filas, activa = false, onClick, umbral }: TarjetaVariacionesProps) {
  const elegible = onClick !== undefined
  const cuerpo = (
    <>
      <div className="flex items-start gap-2">
        {elegible && (
          <span className={cn('mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border-2', activa ? 'border-primary' : 'border-border-strong')} aria-hidden>
            {activa && <span className="size-2 rounded-full bg-primary" />}
          </span>
        )}
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-2">
          <span className={cn('text-sm', activa ? 'font-medium text-primary' : 'text-foreground')}>{titulo}</span>
          <span className="text-label text-muted-foreground">{detalle}</span>
        </div>
      </div>
      <div className="flex flex-wrap items-baseline gap-x-2">
        <span className="text-2xl leading-tight font-valor whitespace-nowrap text-foreground tabular-nums">{fmtMonto(valor, moneda)}</span>
        {extra}
      </div>
      {/* Al pie: las variaciones quedan alineadas entre tarjetas aunque el período ocupe dos líneas. */}
      <div className="mt-auto flex flex-col gap-1 border-t border-border-table pt-2">
        {filas.map((f) => (
          <div key={f.label} className="flex items-center justify-between gap-2 text-label" title={f.base}>
            <span className="whitespace-nowrap text-cs-gris-oscuro">{f.label}</span>
            <Variacion monto={f.monto} pct={f.pct} moneda={moneda} umbral={umbral} />
          </div>
        ))}
      </div>
    </>
  )
  const clase = 'flex h-full w-full min-w-0 flex-col gap-2 rounded-xl border bg-white px-4 py-3 text-left'
  if (!elegible) return <div className={cn(clase, 'border-border-table')}>{cuerpo}</div>
  return (
    <button
      type="button"
      role="radio"
      aria-checked={activa}
      onClick={onClick}
      className={cn(clase, 'transition-colors', activa ? 'border-primary ring-1 ring-primary' : 'border-border-table hover:border-border-strong')}
    >
      {cuerpo}
    </button>
  )
}
