import { Icon } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'

/** Casilla de verificación del reporte (la de Servicios y Nómina en el Resumen por rubro). Solo dibuja la
 * casilla: el rol y el clic los pone el botón que la contiene. */
export function Check({ activo }: { activo: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        'flex size-4 shrink-0 items-center justify-center rounded border-2 transition-colors',
        activo ? 'border-primary bg-primary text-white' : 'border-border-strong bg-white',
      )}
    >
      {activo && <Icon name="check" size={10} color="currentColor" stroke={3} />}
    </span>
  )
}
