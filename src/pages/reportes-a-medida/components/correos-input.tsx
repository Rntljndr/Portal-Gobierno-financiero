import { useState } from 'react'
import { Button, Icon } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'

export const CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const INPUT = 'h-[38px] min-w-0 flex-1 rounded-lg border border-border bg-white px-3 text-[12.5px] text-foreground outline-none hover:border-border-strong focus:border-primary placeholder:text-muted-foreground'

/** Campo para sumar correos uno a uno (Enter, coma o «Agregar»). Valida el formato y no repite. */
export function CorreosInput({ correos, onChange, onPendiente }: { correos: string[]; onChange: (c: string[]) => void; onPendiente: (texto: string) => void }) {
  const [texto, setTextoLocal] = useState('')
  const setTexto = (t: string) => {
    setTextoLocal(t)
    onPendiente(t)
  }
  const [error, setError] = useState('')

  const agregar = () => {
    const nuevos = texto.split(/[,;\s]+/).map((c) => c.trim().toLowerCase()).filter(Boolean)
    if (nuevos.length === 0) return
    const invalido = nuevos.find((c) => !CORREO.test(c))
    if (invalido) return setError(`«${invalido}» no es un correo válido.`)
    onChange([...correos, ...nuevos.filter((c) => !correos.includes(c))])
    setTexto('')
    setError('')
  }

  return (
    <div>
      <div className="flex gap-2">
        <input
          id="compartir-correo"
          type="email"
          value={texto}
          onChange={(e) => {
            setTexto(e.target.value)
            setError('')
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ',') {
              e.preventDefault()
              agregar()
            }
          }}
          placeholder="nombre@cencosud.cl"
          aria-invalid={!!error}
          aria-describedby={error ? 'compartir-correo-error' : undefined}
          className={cn(INPUT, error && 'border-destructive')}
        />
        <Button variant="outline" onClick={agregar} disabled={!texto.trim()}>
          <Icon name="plus" size={14} color="currentColor" /> Agregar
        </Button>
      </div>
      {error && (
        <p id="compartir-correo-error" className="mt-1 text-xs text-destructive">
          {error}
        </p>
      )}
      {correos.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Destinatarios">
          {correos.map((c) => (
            <li key={c} className="inline-flex items-center gap-1.5 rounded-full bg-info-surface py-1 pr-1.5 pl-3 text-xs font-medium text-primary">
              {c}
              <button type="button" onClick={() => onChange(correos.filter((x) => x !== c))} aria-label={`Quitar ${c}`} className="grid size-5 place-items-center rounded-full hover:bg-primary/10">
                <Icon name="x_close" size={10} color="currentColor" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
