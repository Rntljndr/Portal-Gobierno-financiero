/**
 * Confirmaciones y avisos del módulo PMO con los patrones de Gestión de gastos: en vez de los diálogos nativos
 * del navegador (window.confirm / window.alert) se abre el Modal del portal, y los resultados de una acción
 * ("Cambios guardados…") se muestran con el Toast. El host (PmoFeedbackHost) vive en el layout del módulo.
 */

export interface ConfirmRequest {
  message: string
  title: string
  confirmLabel: string
  destructive: boolean
  /** Solo informa (equivale a window.alert): un único botón "Entendido". */
  notice: boolean
  resolve: (ok: boolean) => void
}

interface ConfirmOptions {
  title?: string
  confirmLabel?: string
  destructive?: boolean
}

let confirmListener: ((r: ConfirmRequest) => void) | null = null
let toastListener: ((m: string) => void) | null = null

export function setPmoFeedbackListeners(onConfirm: typeof confirmListener, onToast: typeof toastListener) {
  confirmListener = onConfirm
  toastListener = onToast
}

/** Pide confirmación con el Modal del portal. Sin host montado, cae al diálogo nativo. */
export function pmoConfirm(message: string, opts: ConfirmOptions = {}): Promise<boolean> {
  return new Promise((resolve) => {
    if (!confirmListener) return resolve(window.confirm(message))
    confirmListener({
      message,
      title: opts.title ?? 'Confirmar acción',
      confirmLabel: opts.confirmLabel ?? 'Confirmar',
      destructive: !!opts.destructive,
      notice: false,
      resolve,
    })
  })
}

/** Ejecuta `action` solo si el usuario confirma. */
export function pmoAsk(message: string, action: () => unknown, opts?: ConfirmOptions) {
  void pmoConfirm(message, opts).then((ok) => {
    if (ok) action()
  })
}

/** Aviso bloqueante (reemplazo de window.alert) con el Modal del portal. */
export function pmoNotice(message: string, title = 'Aviso') {
  if (!confirmListener) return window.alert(message)
  confirmListener({ message, title, confirmLabel: 'Entendido', destructive: false, notice: true, resolve: () => undefined })
}

/** Resultado de una acción con el Toast del portal. */
export function pmoToast(message: string) {
  toastListener?.(message)
}

/** Textos de las confirmaciones según la acción. */
export const ASK = {
  remove: { title: 'Eliminar registro', confirmLabel: 'Eliminar', destructive: true },
  replace: { title: 'Reemplazar datos', confirmLabel: 'Reemplazar' },
  approve: { title: 'Registrar aprobación', confirmLabel: 'Registrar aprobación' },
  reset: { title: 'Restablecer datos iniciales', confirmLabel: 'Restablecer', destructive: true },
} satisfies Record<string, ConfirmOptions>
