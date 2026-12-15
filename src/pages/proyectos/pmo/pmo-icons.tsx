import { Icon, type IconName } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'

/** Íconos del módulo PMO con el set del portal (Icon) en vez de lucide: mismo trazo y tamaño que Gestión de gastos.
 * Mantiene la interfaz de lucide (size, className) que usa el código del prototipo. */
export function pmoIcon(name: IconName) {
  function PmoIcon({ size = 16, className }: { size?: number; className?: string; 'aria-hidden'?: string }) {
    return (
      <span aria-hidden="true" className={cn('inline-flex shrink-0 items-center justify-center', className)}>
        <Icon name={name} size={size} color="currentColor" />
      </span>
    )
  }
  return PmoIcon
}
