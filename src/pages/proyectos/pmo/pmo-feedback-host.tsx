/**
 * Host de confirmaciones y avisos del módulo PMO: Modal (mismo formato que "Eliminar Forecast") y Toast del
 * portal. PmoStatus muestra en línea los errores de validación con el Alert del portal.
 */
import { useEffect, useState } from 'react'
import { Alert, Button, Modal, Toast } from '@/shared/ui'
import { useToast } from '@/shared/lib/use-toast'
import { cn } from '@/shared/lib/utils'
import { setPmoFeedbackListeners, type ConfirmRequest } from './pmo-feedback'

export function PmoFeedbackHost() {
  const [req, setReq] = useState<ConfirmRequest | null>(null)
  const { message, showToast } = useToast()

  useEffect(() => {
    setPmoFeedbackListeners(setReq, showToast)
    return () => setPmoFeedbackListeners(null, null)
  }, [showToast])

  const close = (ok: boolean) => {
    req?.resolve(ok)
    setReq(null)
  }

  return (
    <>
      <Modal
        open={req !== null}
        onClose={() => close(false)}
        title={req?.title ?? ''}
        footer={
          req?.notice ? (
            <Button onClick={() => close(true)}>{req.confirmLabel}</Button>
          ) : (
            <>
              <Button variant="outline" onClick={() => close(false)}>
                Cancelar
              </Button>
              <Button className={cn(req?.destructive && 'bg-[#B42318] hover:bg-[#961d14]')} onClick={() => close(true)}>
                {req?.confirmLabel}
              </Button>
            </>
          )
        }
      >
        {req?.destructive ? (
          <div className="rounded-lg border border-[#FECACA] bg-[#FEF2F2] p-[10px_14px] text-[12px] leading-relaxed text-[#B42318]">{req.message}</div>
        ) : (
          <p className="text-[13px] leading-relaxed whitespace-pre-line text-cs-gris-oscuro">{req?.message}</p>
        )}
      </Modal>
      <Toast message={message} />
    </>
  )
}

/** Mensaje en línea (validación o aviso) con el Alert del portal. Sin mensaje no ocupa espacio. */
export function PmoStatus({ message, variant = 'error', className }: { message?: string; variant?: 'error' | 'warning' | 'info' | 'success'; className?: string }) {
  if (!message) return null
  return (
    <Alert variant={variant} className={className}>
      {message}
    </Alert>
  )
}
