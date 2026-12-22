import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { currentExercise, nextExercise } from '@/data/exercises'

export interface Miga {
  label: string
  to?: string
}

/** Pantalla que el usuario está viendo, con su breadcrumb completo (la última miga apunta a ella). */
interface Visita {
  key: string
  migas: Miga[] | null
}

const RAIZ: Miga[] = [{ label: 'SIP', to: '/' }]

/** Rutas del menú: cada pantalla arma la suya con estas migas (las mismas etiquetas del sidebar). */
export const MIGAS = {
  enCurso: [...RAIZ, { label: `Ejercicio en curso ${currentExercise.year}`, to: '/ejercicios/en-curso' }],
  planificacion: [...RAIZ, { label: `Ejercicio de Plan ${nextExercise.year}`, to: '/ejercicios/mis-servicios' }],
  reporteEnCurso: [...RAIZ, { label: `Reporte eje. en curso ${currentExercise.year}` }],
  reportePlanificacion: [...RAIZ, { label: `Reporte eje. plan ${nextExercise.year}` }],
  reporteAnteriores: [...RAIZ, { label: 'R. Ejercicios anteriores' }],
  anteriores: [...RAIZ, { label: 'Ejercicios anteriores', to: '/ejercicios/anteriores' }],
}
const PREFIJO = 'migas:'
let actual: Visita | null = null
let menuHasta = 0

const rutaBase = (to: string) => to.split('?')[0]

function leer(key: string): Miga[] | null {
  try {
    const v = sessionStorage.getItem(PREFIJO + key)
    return v ? (JSON.parse(v) as Miga[]) : null
  } catch {
    return null
  }
}

function guardar(key: string, migas: Miga[]) {
  try {
    sessionStorage.setItem(PREFIJO + key, JSON.stringify(migas))
  } catch {
    // Sin almacenamiento: el breadcrumb vale para esta visita.
  }
}

/** El sidebar y las pestañas superiores son puntos de entrada: la pantalla abierta desde ahí muestra su ruta del menú. */
export function marcarNavegacionMenu() {
  menuHasta = Date.now() + 1500
}

/** Migas previas a la pantalla actual. Desde el menú (o al entrar por URL) se usa la ruta propia de la pantalla;
 * desde otra pantalla, el camino que hizo el usuario hasta aquí. Si la pantalla ya estaba en ese camino (volver
 * por el breadcrumb, cambiar de vista o pestaña), el camino se corta en ella. */
function prefijoDe(key: string, to: string, propias: Miga[], modulo?: string): Miga[] {
  // Toda carga completa de página (URL escrita, marcador, F5) tiene key 'default': no se guarda ni se reutiliza,
  // o la segunda URL abierta en la pestaña heredaría las migas de la primera.
  const recordable = key !== 'default'
  const guardado = recordable ? leer(key) : null
  if (guardado) return guardado
  let previas = actual && actual.key !== key ? actual.migas : null
  // Un módulo aislado (p. ej. Gestión de Proyectos) no hereda el camino de pantallas de otro módulo.
  if (modulo && previas && !previas.some((m) => m.to && rutaBase(m.to).startsWith(modulo))) previas = null
  let prefijo = propias.slice(0, -1)
  if (Date.now() > menuHasta && previas) {
    const i = previas.findIndex((m) => m.to && rutaBase(m.to) === rutaBase(to))
    prefijo = i >= 0 ? previas.slice(0, i) : previas
  }
  menuHasta = 0
  if (recordable) guardar(key, prefijo)
  return prefijo
}

/** Breadcrumb según el recorrido del usuario: el prefijo se calcula una vez por visita y la última miga es la
 * propia de la pantalla (su título puede cambiar con la selección). */
export function useMigas(propias: Miga[], modulo?: string): Miga[] {
  const { key, pathname, search } = useLocation()
  const to = `${pathname}${search}`
  const prefijo = prefijoDe(key, to, propias, modulo)
  const ultima = propias[propias.length - 1]
  const migas = ultima ? [...prefijo, ultima] : prefijo

  useEffect(() => {
    actual = { key, migas: [...prefijo, { label: ultima?.label ?? '', to }] }
  }, [key, to, prefijo, ultima?.label])

  return migas
}

/** En el AppShell: registra las pantallas sin breadcrumb (Inicio es la raíz "SIP"). Corre después del efecto del
 * breadcrumb de la pantalla, así que solo actúa cuando la pantalla no tiene uno. */
export function useRastreoMigas() {
  const { key, pathname } = useLocation()
  useEffect(() => {
    if (actual?.key !== key) actual = { key, migas: pathname === '/' ? RAIZ : null }
    // La marca del menú vale solo para la pantalla que se abrió con ese clic.
    menuHasta = 0
  }, [key, pathname])
}
