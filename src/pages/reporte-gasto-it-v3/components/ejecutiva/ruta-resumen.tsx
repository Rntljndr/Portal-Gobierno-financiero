import { Fragment } from 'react'
import { Icon } from '@/shared/ui'

interface Props {
  /** Rótulo de la raíz ("Todos los países", "Todas las gerencias padre"). */
  raiz: string
  sel: string[]
  /** El último elegido es una fila marcada del último nivel (se quita, no se navega). */
  marcada: boolean
  onVolver: (i: number) => void
  ayuda: string
}

/** Dónde está parado el resumen: raíz › elegido › elegido. Cada paso vuelve a ese punto; la fila marcada se quita
 * con la ×. Sin nada elegido, solo la ayuda de cómo bajar de nivel. */
export function RutaResumen({ raiz, sel, marcada, onVolver, ayuda }: Props) {
  const paso = 'rounded-md px-1.5 py-0.5 text-primary hover:bg-surface-hover'
  return (
    <div className="mb-3 flex flex-wrap items-center gap-x-1 gap-y-1 text-label">
      {sel.length > 0 && (
        <nav aria-label="Selección del resumen" className="flex flex-wrap items-center gap-1">
          <button type="button" className={paso} onClick={() => onVolver(-1)}>
            {raiz}
          </button>
          {sel.map((k, i) => {
            const fila = marcada && i === sel.length - 1
            return (
              <Fragment key={`${i}-${k}`}>
                <span className="text-muted-foreground" aria-hidden>
                  <Icon name="chevron_right" size={12} />
                </span>
                {fila ? (
                  <span className="flex items-center gap-1 rounded-md bg-surface-hover py-0.5 pr-1 pl-2 font-medium text-primary">
                    {k}
                    <button type="button" aria-label={`Quitar ${k}`} onClick={() => onVolver(i - 1)} className="rounded p-0.5 hover:bg-white">
                      <Icon name="x_close" size={12} color="currentColor" />
                    </button>
                  </span>
                ) : (
                  <button type="button" className={`${paso} ${i === sel.length - 1 ? 'font-medium' : ''}`} onClick={() => onVolver(i)}>
                    {k}
                  </button>
                )}
              </Fragment>
            )
          })}
          <span className="mx-2 h-4 w-px bg-border-table" aria-hidden />
        </nav>
      )}
      <span className="text-muted-foreground">{ayuda}</span>
    </div>
  )
}
