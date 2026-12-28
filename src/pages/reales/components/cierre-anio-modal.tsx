import { useNavigate } from 'react-router'
import { Alert, Button, Icon, Modal } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'
import { useRequisitosCierreAnio, type RequisitoCierre } from '../lib/requisitos-cierre-anio'

interface CierreAnioModalProps {
  open: boolean
  anio: number
  onClose: () => void
  onConfirm: () => void
}

const SECCION = 'mb-2.5 text-[10.5px] font-bold tracking-[0.1em] text-primary/70 uppercase'

/** Confirmación del cierre de año: qué va a pasar, requisitos con su estado y botón rojo que se habilita solo con
 * todos los requisitos cumplidos. */
export function CierreAnioModal({ open, anio, onClose, onConfirm }: CierreAnioModalProps) {
  const { requisitos, listo } = useRequisitosCierreAnio(anio)
  const consecuencias = [
    <>El ejercicio {anio} pasa a <strong>Ejercicios anteriores</strong>, en solo lectura.</>,
    <>Ya no se pueden ajustar los reales de {anio}: se bloquean la <strong>Carga masiva N7</strong> y la de headcounts.</>,
    <>El ejercicio {anio + 1} pasa a <strong>Ejercicio en curso</strong>: Preliminares muestra enero {anio + 1} y se puede abrir el forecast.</>,
  ]

  return (
    <Modal
      open={open}
      onClose={onClose}
      width={580}
      title={`Cierre de año ${anio}`}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancelar
          </Button>
          <Button disabled={!listo} onClick={onConfirm} className="bg-destructive hover:bg-destructive/90">
            <Icon name="lock" size={14} color="currentColor" /> Sí, cerrar el año {anio}
          </Button>
        </>
      }
    >
      <div className={SECCION}>Qué va a pasar</div>
      <ul className="mb-5 flex flex-col gap-2 text-[13px] leading-relaxed text-foreground">
        {consecuencias.map((texto, i) => (
          <li key={i} className="flex gap-2.5">
            <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-primary" />
            <span>{texto}</span>
          </li>
        ))}
      </ul>
      <div className={SECCION}>Requisitos</div>
      <ul className="mb-4 divide-y divide-border rounded-xl border border-border">
        {requisitos.map((r) => (
          <RequisitoFila key={r.id} requisito={r} onIr={onClose} />
        ))}
      </ul>
      <Alert variant="warning" title={<><strong>Esta acción no se puede deshacer.</strong></>}>
        {listo ? `Al confirmar, ${anio} queda cerrado para todos los usuarios.` : 'Cumple los requisitos pendientes para habilitar el cierre.'}
      </Alert>
    </Modal>
  )
}

function RequisitoFila({ requisito: r, onIr }: { requisito: RequisitoCierre; onIr: () => void }) {
  const navigate = useNavigate()
  return (
    <li className="flex items-center gap-3 px-4 py-3">
      <span
        className={cn(
          'flex size-7 shrink-0 items-center justify-center rounded-full border',
          r.ok ? 'border-success-line bg-success-surface text-success' : 'border-destructive-line bg-destructive-surface text-destructive',
        )}
      >
        <Icon name={r.ok ? 'check' : 'alert'} size={14} color="currentColor" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-[13px] font-semibold text-foreground">{r.titulo}</div>
        <div className={cn('mt-0.5 text-xs', r.ok ? 'text-muted-foreground' : 'text-destructive')}>{r.detalle}</div>
      </div>
      {!r.ok && r.accion && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            onIr()
            navigate(r.accion!.to)
          }}
        >
          {r.accion.label}
        </Button>
      )}
    </li>
  )
}
