import { Badge, Button, Card, Icon, Tag } from '@/shared/ui'
import { formatNumber } from '@/shared/lib/format'
import { NOMBRE_PLANTILLA, type Reporte } from '../lib/reportes-data'

interface ReporteCardProps {
  reporte: Reporte
  onAbrir: (r: Reporte) => void
  onPublicar?: (r: Reporte) => void
}

/** Tarjeta de un reporte: toda la tarjeta abre el detalle; "Publicar" (solo borradores propios) no la abre. */
export function ReporteCard({ reporte: r, onAbrir, onPublicar }: ReporteCardProps) {
  return (
    <Card
      padding="md"
      role="button"
      tabIndex={0}
      onClick={() => onAbrir(r)}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onAbrir(r)}
      className="flex cursor-pointer flex-col gap-3 hover:border-border-strong hover:bg-surface-hover"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[13.5px] leading-snug font-semibold text-primary">{r.titulo}</div>
          <p className="mt-1 text-[11px] text-muted-foreground">
            {r.id} · {r.area}
          </p>
        </div>
        <Badge variant={r.estado === 'Publicado' ? 'success' : 'neutral'}>{r.estado}</Badge>
      </div>
      <p className="line-clamp-2 text-[12.5px] leading-relaxed text-cs-gris-oscuro">{r.objetivo}</p>
      <div className="flex flex-wrap gap-1.5">
        <Tag size="sm">{r.fuente} {r.ejercicio}</Tag>
        <Tag size="sm" color="gray">{NOMBRE_PLANTILLA[r.plantilla]}</Tag>
      </div>
      <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-3 text-[11.5px] text-muted-foreground">
        <span className="truncate">
          {r.mio ? 'Tú' : r.autor} · {r.actualizado}
        </span>
        {onPublicar && r.mio && r.estado === 'Borrador' ? (
          <Button
            size="sm"
            variant="outline"
            onClick={(e) => {
              e.stopPropagation()
              onPublicar(r)
            }}
          >
            <Icon name="send" size={12} color="currentColor" /> Publicar
          </Button>
        ) : (
          <span className="flex shrink-0 items-center gap-1 tabular-nums">
            <Icon name="eye" size={12} color="currentColor" /> {formatNumber(r.vistas)}
          </span>
        )}
      </div>
    </Card>
  )
}
