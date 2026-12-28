import { Button, Modal } from '@/shared/ui'
import type { Reporte } from '../lib/reportes-data'

/** Confirmación antes de eliminar un reporte. */
export function EliminarReporteModal({ reporte, onClose, onConfirm }: { reporte: Reporte | null; onClose: () => void; onConfirm: (r: Reporte) => void }) {
  const publico = reporte?.estado === 'Publicado'
  return (
    <Modal
      open={!!reporte}
      onClose={onClose}
      title="Eliminar reporte"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>Cancelar</Button>
          <Button className="bg-destructive hover:bg-destructive/90" onClick={() => reporte && onConfirm(reporte)}>
            Sí, eliminar
          </Button>
        </>
      }
    >
      <p className="text-sm text-foreground">
        Vas a eliminar <strong>{reporte?.titulo}</strong>.
        {publico ? ' Desaparece de Reportes públicos para todos los usuarios.' : ' Desaparece de tu espacio personal.'}
      </p>
      <p className="mt-2 text-sm text-muted-foreground">Esta acción no se puede deshacer.</p>
    </Modal>
  )
}
