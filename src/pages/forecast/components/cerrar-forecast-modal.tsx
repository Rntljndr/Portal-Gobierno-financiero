import { Button, Modal } from '@/shared/ui'
import type { ForecastRound } from '@/data/forecast'
import { formatFechaCorta } from '../lib/format-date'

interface CerrarForecastModalProps {
  round: ForecastRound | null
  onClose: () => void
  onConfirm: () => void
}

export function CerrarForecastModal({ round, onClose, onConfirm }: CerrarForecastModalProps) {
  return (
    <Modal
      open={round !== null}
      onClose={onClose}
      title={round ? `¿Cerrar "${round.titulo}" ahora?` : '¿Cerrar el Forecast ahora?'}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button variant="primary" className="bg-[#B42318] hover:bg-[#961d14]" onClick={onConfirm}>
            Aprobar todo y cerrar
          </Button>
        </>
      }
    >
      <p className="text-[13px] leading-relaxed text-cs-gris-oscuro">
        El cierre lo hace Control de Gestión de forma manual: se <strong className="text-foreground">aprueba todo lo enviado</strong> y los servicios que no se enviaron quedan con su
        último forecast. Todos los PEP pasan a <strong className="text-foreground">Validado por Control de Gestión</strong> y ya no se pueden editar. Cierra el período de edición
        {round ? <> (fecha de término: <strong className="text-foreground">{formatFechaCorta(round.fechaTermino)}</strong>)</> : null}; la reportería tomará estos datos en la próxima
        actualización.
      </p>
    </Modal>
  )
}
