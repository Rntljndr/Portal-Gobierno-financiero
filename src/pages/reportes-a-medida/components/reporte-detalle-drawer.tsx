import { Badge, Button, Drawer, Icon } from '@/shared/ui'
import { formatNumber } from '@/shared/lib/format'
import { NOMBRE_PLANTILLA, type Reporte } from '../lib/reportes-data'

interface ReporteDetalleDrawerProps {
  reporte: Reporte | null
  onClose: () => void
  onAbrir: (r: Reporte) => void
  onDuplicar: (r: Reporte) => void
  onPublicar: (r: Reporte) => void
  onEliminar: (r: Reporte) => void
}

/** Ficha de un reporte: datos, quién lo publicó y acciones. Los propios se publican o eliminan; los del equipo se duplican. */
export function ReporteDetalleDrawer({ reporte: r, onClose, onAbrir, onDuplicar, onPublicar, onEliminar }: ReporteDetalleDrawerProps) {
  if (!r) return null
  const datos: [string, string][] = [
    ['Fuente', `${r.fuente} ${r.ejercicio}`],
    ['Forma', NOMBRE_PLANTILLA[r.plantilla]],
    ['Autor', r.mio ? `${r.autor} (tú)` : r.autor],
    ['Área', r.area],
    ['Actualizado', r.actualizado],
    ['Vistas', formatNumber(r.vistas)],
  ]
  const borradorPropio = r.mio && r.estado === 'Borrador'

  return (
    <Drawer
      open
      onClose={onClose}
      wide
      eyebrow={r.id}
      title={r.titulo}
      titleExtra={<Badge variant={r.estado === 'Publicado' ? 'success' : 'neutral'}>{r.estado}</Badge>}
      footer={
        <>
          {r.mio ? (
            <Button variant="outline" onClick={() => onEliminar(r)}>
              <Icon name="trash" size={14} color="currentColor" /> Eliminar
            </Button>
          ) : (
            <Button variant="outline" onClick={() => onDuplicar(r)}>
              <Icon name="plus" size={14} color="currentColor" /> Duplicar en mis reportes
            </Button>
          )}
          {borradorPropio && (
            <Button variant="outline" onClick={() => onPublicar(r)}>
              <Icon name="send" size={14} color="currentColor" /> Publicar
            </Button>
          )}
          <Button onClick={() => onAbrir(r)}>
            <Icon name="eye" size={14} color="currentColor" /> Abrir reporte
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="rounded-xl border border-border p-5">
          <h3 className="font-semibold text-primary">Qué responde</h3>
          <p className="mt-2 text-sm whitespace-pre-wrap text-foreground">{r.objetivo || 'Sin descripción.'}</p>
        </div>
        <dl className="grid gap-4 rounded-xl border border-border p-5 sm:grid-cols-2">
          {datos.map(([k, v]) => (
            <div key={k}>
              <dt className="text-xs font-medium text-muted-foreground">{k}</dt>
              <dd className="mt-1 text-sm font-semibold text-foreground">{v}</dd>
            </div>
          ))}
        </dl>
        {borradorPropio && (
          <p className="text-xs text-muted-foreground">Es un borrador: solo tú lo ves. Al publicarlo aparece en la biblioteca del equipo.</p>
        )}
      </div>
    </Drawer>
  )
}
