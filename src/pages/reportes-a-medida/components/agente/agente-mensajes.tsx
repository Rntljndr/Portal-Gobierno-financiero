import { useEffect, useRef } from 'react'
import { Icon, Spinner, Tag } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'
import type { Borrador } from '../../lib/agente-reportes'
import { MiniEsquema } from '../vista/mini-esquema'

export interface Mensaje {
  de: 'usuario' | 'agente'
  texto: string
  cambios?: string[]
  borrador?: Borrador
}

const PASOS = ['Leyendo tu pedido…', 'Buscando los proyectos que corresponden…', 'Eligiendo cómo mostrar cada dato…']

/** Conversación con el agente: lo que pediste, lo que entendió y la vista previa del reporte que va armando. */
export function AgenteMensajes({ mensajes, pensando, paso }: { mensajes: Mensaje[]; pensando: boolean; paso: number }) {
  const fin = useRef<HTMLDivElement>(null)
  useEffect(() => {
    fin.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [mensajes.length, pensando, paso])

  return (
    <div className="space-y-4" aria-live="polite">
      {mensajes.map((m, i) => (
        <div key={i} className={cn('flex gap-2.5', m.de === 'usuario' && 'justify-end')}>
          {m.de === 'agente' && <Avatar />}
          <div className={cn('max-w-[88%] rounded-2xl px-4 py-3 text-[13px] leading-relaxed', m.de === 'usuario' ? 'rounded-br-md bg-primary text-white' : 'rounded-bl-md border border-border bg-white text-foreground')}>
            <p>{m.texto}</p>
            {m.cambios && m.cambios.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {m.cambios.map((c) => (
                  <Tag key={c} size="sm">{c}</Tag>
                ))}
              </div>
            )}
            {m.borrador && (
              <div className="mt-3">
                <div className="mb-1.5 text-[11px] font-semibold text-muted-foreground">Vista previa · {m.borrador.titulo}</div>
                <MiniEsquema bloques={m.borrador.bloques} />
              </div>
            )}
          </div>
        </div>
      ))}
      {pensando && (
        <div className="flex gap-2.5">
          <Avatar />
          <div className="flex items-center gap-2.5 rounded-2xl rounded-bl-md border border-border bg-white px-4 py-3 text-[13px] text-muted-foreground">
            <Spinner /> {PASOS[Math.min(paso, PASOS.length - 1)]}
          </div>
        </div>
      )}
      <div ref={fin} />
    </div>
  )
}

function Avatar() {
  return (
    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-info-surface">
      <Icon name="sparkles" size={15} color="var(--color-primary)" />
    </span>
  )
}
