import { Navigate } from 'react-router'
import { EjercicioEnCursoPage } from '@/pages/ejercicio-en-curso/ejercicio-en-curso-page'
import { RealesPage } from '@/pages/reales/reales-page'
import { useAnioAnterior } from './use-anio-anterior'

/** Ejercicios anteriores: la misma pantalla del ejercicio, en solo lectura, para el año cerrado elegido (por
 * defecto, el anterior al en curso). */
export function EjerciciosAnterioresPage() {
  const { anio, faltaEnUrl } = useAnioAnterior()
  if (faltaEnUrl) return <Navigate to={`?anio=${anio}`} replace />
  return <EjercicioEnCursoPage key="anteriores" anteriores />
}

/** Reales de un ejercicio cerrado (los 12 meses son real), con el año elegido en Ejercicios anteriores. */
export function RealesAnterioresPage() {
  const { anio, faltaEnUrl } = useAnioAnterior()
  if (faltaEnUrl) return <Navigate to={`?anio=${anio}`} replace />
  return <RealesPage key="anteriores" anteriores />
}
