import { ShortcutCard, type Shortcut } from '@/shared/ui'

const CONFIGURACION: Shortcut[] = [
  { label: 'Drivers', to: '/ejercicios/mis-servicios/drivers', descripcion: '199 drivers de distribución del gasto', icon: 'drives' },
  { label: 'Banderas', to: '/ejercicios/mis-servicios/banderas', descripcion: '120 banderas por país y división', icon: 'flag' },
  { label: 'Cecos centrales', to: '/ejercicios/mis-servicios/cecos', descripcion: '354 centros de costo centrales', icon: 'ceco' },
]

/** Configuración anual del ejercicio en planificación (drivers, banderas y cecos centrales): lo único que no está ya
 * en los paneles del Inicio ni en el menú. El título del bloque ya dice "Configuración anual". */
export function ConfiguracionAnual() {
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
      {CONFIGURACION.map((c) => (
        <ShortcutCard key={c.to} {...c} />
      ))}
    </div>
  )
}
