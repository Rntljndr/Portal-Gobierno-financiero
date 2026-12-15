import { cn } from '@/shared/lib/utils'

interface OptionCardsProps<T extends string> {
  value: T
  onChange: (v: T) => void
  options: { value: T; label: string; descripcion: string }[]
  'aria-label': string
  /** `suave`: la activa con borde y texto de acento sobre fondo blanco (reportes de lectura, menos color). */
  variante?: 'solida' | 'suave'
  /** Las opciones cambian el contenido de abajo en la misma página: radio a la derecha y, bajo la activa, una
   * muesca que apunta al contenido. */
  enPagina?: boolean
  /** Distancia (px) entre las tarjetas y la línea que las separa del contenido: la muesca la cruza. */
  muesca?: number
}

/** Selección exclusiva como tarjetas compactas (título 14 + descripción 12); la activa va en azul de marca. */
export function OptionCards<T extends string>({ value, onChange, options, 'aria-label': ariaLabel, variante = 'solida', enPagina = false, muesca = 1 }: OptionCardsProps<T>) {
  const suave = variante === 'suave'
  return (
    <div className={cn('grid grid-cols-1 gap-3 sm:grid-cols-2', options.length === 3 && 'lg:grid-cols-3', options.length === 4 && 'lg:grid-cols-4')} role="radiogroup" aria-label={ariaLabel}>
      {options.map((o) => {
        const activa = o.value === value
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={activa}
            onClick={() => onChange(o.value)}
            className={cn(
              'relative rounded-xl border px-4 py-3 text-left transition-colors',
              activa
                ? suave
                  ? 'border-primary bg-white ring-1 ring-primary'
                  : 'border-sidebar-bg-2 bg-sidebar-bg-2 text-white'
                : 'border-border bg-white hover:border-border-strong hover:bg-surface-hover',
            )}
          >
            <div className="flex items-start justify-between gap-2">
              <div className={cn('text-sm', suave ? 'font-medium' : 'font-bold', activa ? (suave ? 'text-primary' : 'text-white') : 'text-foreground')}>{o.label}</div>
              {enPagina && (
                <span className={cn('mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border-2', activa ? 'border-primary' : 'border-border-strong')} aria-hidden>
                  {activa && <span className="size-2 rounded-full bg-primary" />}
                </span>
              )}
            </div>
            <div className={cn('mt-0.5 text-xs', activa && !suave ? 'text-white/75' : 'text-muted-foreground')}>{o.descripcion}</div>
            {enPagina && activa && (
              <span
                aria-hidden
                className="absolute left-1/2 z-10 size-3 -translate-x-1/2 rotate-45 border-r-2 border-b-2 border-primary bg-white"
                style={{ bottom: -(muesca + 6) }}
              />
            )}
          </button>
        )
      })}
    </div>
  )
}
