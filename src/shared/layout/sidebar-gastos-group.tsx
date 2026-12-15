import type { IconName } from '@/shared/ui'
import { currentExercise, nextExercise } from '@/data/exercises'
import type { AdminGroup, AdminItem } from './sidebar-admin-items'

export interface GastoGrupo extends AdminItem {
  icon: IconName
  /** Año del ejercicio, como etiqueta (Ejercicios anteriores no lleva: el año se elige dentro). */
  anio?: number
  hijos: AdminItem[]
}

/** Gestión de Gastos, del año que viene hacia atrás: planificación, en curso (con Forecast, Reales y Preliminares)
 * y Ejercicios anteriores (solo lectura, con Forecast y Reales del año elegido). Los reportes van aparte, en su
 * propia sección: muchos usuarios solo ven reportes. */
export const GASTOS_GRUPOS: GastoGrupo[] = [
  {
    label: 'Ejercicio de Plan',
    icon: 'ejercicios',
    anio: nextExercise.year,
    to: '/ejercicios/mis-servicios',
    match: ['/ejercicios/mis-servicios/'],
    hijos: [],
  },
  {
    label: 'Ejercicio en curso',
    icon: 'calendar',
    anio: currentExercise.year,
    to: '/ejercicios/en-curso',
    hijos: [
      { label: 'Forecast', to: '/forecast', match: ['/forecast/'] },
      { label: 'Reales', to: '/reales', match: ['/reales/'] },
      { label: 'Preliminares', to: '/preliminares', match: ['/preliminares/'] },
    ],
  },
  {
    label: 'Ejercicios anteriores',
    icon: 'lock',
    to: '/ejercicios/anteriores',
    hijos: [
      { label: 'Forecast', to: '/ejercicios/anteriores/forecast' },
      { label: 'Reales', to: '/ejercicios/anteriores/reales' },
    ],
  },
]

/** Reportes, agrupados como en Administración para que puedan crecer. "Seguimiento" son los reportes de datos
 * que aún se están procesando (forecast en edición y preliminares), separados de las visiones con datos cerrados. */
export const REPORTES_GRUPOS: AdminGroup[] = [
  {
    label: 'Reporte eje. plan',
    icon: 'dashboard',
    anio: nextExercise.year,
    items: [
      { label: 'Reportería planificación', to: '/reporte-plan?reporte=reporteria', match: ['/reporte-plan', '/reporteria-consolidada'] },
      { label: 'Reporte Negocio', to: '/reporte-plan?reporte=negocio' },
      { label: 'Reporte Tecnología', to: '/reporte-plan?reporte=tecnologia' },
    ],
  },
  {
    label: 'Reporte eje. en curso',
    icon: 'chart',
    anio: currentExercise.year,
    items: [
      { label: 'Visión Tecnología', to: '/reporte-ejercicio-curso?vista=corporativo', match: ['/reporte-ejercicio-curso'] },
      { label: 'Visión Negocio', to: '/reporte-ejercicio-curso?vista=negocio' },
      { label: 'Seguimiento del forecast', to: '/reporte-ejercicio-curso?vista=gestion&sub=forecast' },
      { label: 'Seguimiento de preliminares', to: '/reporte-ejercicio-curso?vista=gestion&sub=preliminares' },
    ],
  },
  {
    label: 'R. Ejercicios anteriores',
    icon: 'lock',
    items: [
      { label: 'Visión Tecnología', to: '/reporte-ejercicios-anteriores?vista=corporativo', match: ['/reporte-ejercicios-anteriores'] },
      { label: 'Visión Negocio', to: '/reporte-ejercicios-anteriores?vista=negocio' },
    ],
  },
]

/** Un ítem está activo en su ruta (con su consulta, si la tiene) y en las que se abren desde él (`match`).
 * `path` incluye la consulta (`?vista=…`). Sin consulta, la ruta base marca el primer ítem del grupo. */
export function itemActivo(item: AdminItem, path: string) {
  const [base, query = ''] = path.split('?')
  const [toBase, toQuery] = item.to.split('?')
  if (toQuery) {
    const want = new URLSearchParams(toQuery)
    const have = new URLSearchParams(query)
    // `match` exacto: la ruta sin consulta abre la vista por defecto (p. ej. la Visión Tecnología).
    if ((item.match ?? []).some((m) => path === m || (m !== toBase && path.startsWith(m)))) return true
    return base === toBase && [...want].every(([k, v]) => have.get(k) === v)
  }
  return base === item.to || (item.match ?? []).some((m) => path.startsWith(m))
}
