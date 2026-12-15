import type { IconName } from '@/shared/ui'
import { contarEstructura, estructuraParaAnio, GERENCIAS_EQUIPOS_ANIOS } from '@/data/gerencias-equipos'

const gerenciasCount = contarEstructura(estructuraParaAnio(GERENCIAS_EQUIPOS_ANIOS[0])).gerencias

export interface ElementItem {
  to: string
  icon: IconName
  title: string
  meta: string
}

/** Elementos anualizados del ejercicio (su estructura depende del año): se editan desde cada ejercicio. */
export const ELEMENTOS_ANUALES: ElementItem[] = [
  { to: '/ejercicios/mis-servicios/drivers', icon: 'drives', title: 'Drivers', meta: '199 elementos' },
  { to: '/ejercicios/mis-servicios/cecos', icon: 'ceco', title: 'Centros de costo', meta: '354 elementos' },
  { to: '/ejercicios/mis-servicios/banderas', icon: 'flag', title: 'Banderas', meta: '120 elementos' },
  { to: '/administracion/gerencias-equipos', icon: 'config', title: 'Gerencias y Equipos', meta: `${gerenciasCount} gerencias` },
]

