import { useState } from 'react'
import { Button, Icon } from '@/shared/ui'
import { SUGERENCIAS_AGENTE } from '../../lib/agente-reportes'

/** Entrada al agente en el espacio personal: se escribe el pedido aquí y el agente lo arma en un panel. */
export function AgenteBanner({ onPedir }: { onPedir: (texto: string) => void }) {
  const [texto, setTexto] = useState('')
  return (
    <div className="mb-5 rounded-xl border border-info-line bg-info-surface p-5">
      <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white">
          <Icon name="sparkles" size={18} color="var(--color-primary)" />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-primary">Crea un reporte con el agente</h3>
          <p className="mt-0.5 text-xs text-cs-gris-oscuro">Escribe qué quieres ver. El agente elige los datos y los gráficos, y lo guarda aquí para que lo edites.</p>
          <form
            className="mt-3 flex gap-2"
            onSubmit={(e) => {
              e.preventDefault()
              onPedir(texto)
              setTexto('')
            }}
          >
            <input value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Ej.: Proyectos atrasados de Chile con su inversión, top 5" aria-label="Pedido para el agente" className="h-[41px] min-w-0 flex-1 rounded-lg border border-border bg-white px-3 text-[13px] outline-none hover:border-border-strong focus:border-primary placeholder:text-muted-foreground" />
            <Button type="submit">
              <Icon name="sparkles" size={14} color="currentColor" /> Armar reporte
            </Button>
          </form>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {SUGERENCIAS_AGENTE.map((s) => (
              <button key={s} type="button" onClick={() => onPedir(s)} className="rounded-full border border-info-line bg-white px-3 py-1 text-xs font-medium text-primary hover:bg-surface-hover">
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
