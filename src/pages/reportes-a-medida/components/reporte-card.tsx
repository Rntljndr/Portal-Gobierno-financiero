import type { MouseEvent } from 'react'
import { Button, Card, Icon, Tag } from '@/shared/ui'
import { formatNumber } from '@/shared/lib/format'
import { NOMBRE_PLANTILLA, type Reporte } from '../lib/reportes-data'

export interface AccionesCard {
  onAbrir: (r: Reporte) => void
  onCompartir: (r: Reporte) => void
  onEditar: (r: Reporte) => void
  onEliminar: (r: Reporte) => void
  puedeGestionar: (r: Reporte) => boolean
}

/** Tarjeta de un reporte: toda la tarjeta abre el reporte; los botones de abajo no la abren. */
export function ReporteCard({ reporte: r, onAbrir, onCompartir, onEditar, onEliminar, puedeGestionar }: AccionesCard & { reporte: Reporte }) {
  const sinAbrir = (fn: (r: Reporte) => void) => (e: MouseEvent) => {
    e.stopPropagation()
    fn(r)
  }
  const gestiona = puedeGestionar(r)
  return (
    <Card
      padding="md"
      role="link"
      tabIndex={0}
      aria-label={`Abrir ${r.titulo}`}
      onClick={() => onAbrir(r)}
      onKeyDown={(e) => e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ') && onAbrir(r)}
      className="flex cursor-pointer flex-col gap-3 hover:border-border-strong hover:bg-surface-hover"
    >
      <div className="min-w-0">
        <div className="text-[13.5px] leading-snug font-semibold text-primary">{r.titulo}</div>
        <p className="mt-1 text-[11px] text-muted-foreground">
          {r.id} · {r.area} · {r.mio ? 'Tú' : r.autor}
        </p>
      </div>
      <p className="line-clamp-2 text-[12.5px] leading-relaxed text-cs-gris-oscuro">{r.objetivo}</p>
      <div className="flex flex-wrap gap-1.5">
        <Tag size="sm">{r.fuente} {r.ejercicio}</Tag>
        <Tag size="sm" color="gray">{NOMBRE_PLANTILLA[r.plantilla]}</Tag>
      </div>
      <div className="mt-auto flex items-center justify-between gap-2 border-t border-border pt-3 text-[11.5px] text-muted-foreground">
        <span className="flex min-w-0 items-center gap-1 truncate tabular-nums">
          {r.actualizado}
          {r.estado === 'Publicado' && (
            <>
              {' · '}
              <Icon name="eye" size={12} color="currentColor" /> {formatNumber(r.vistas)}
            </>
          )}
        </span>
        <div className="flex shrink-0 items-center gap-1">
          {gestiona && (
            <>
              <IconoAccion icon="edit" label={`Editar ${r.titulo}`} onClick={sinAbrir(onEditar)} />
              <IconoAccion icon="trash" label={`Eliminar ${r.titulo}`} onClick={sinAbrir(onEliminar)} />
            </>
          )}
          <Button size="sm" variant="outline" onClick={sinAbrir(onCompartir)}>
            <Icon name="send" size={12} color="currentColor" /> Compartir
          </Button>
        </div>
      </div>
    </Card>
  )
}

function IconoAccion({ icon, label, onClick }: { icon: 'edit' | 'trash'; label: string; onClick: (e: MouseEvent) => void }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} title={label.split(' ')[0]} className="grid size-8 place-items-center rounded-lg text-primary hover:bg-surface-hover">
      <Icon name={icon} size={14} color="currentColor" />
    </button>
  )
}
