import { useEffect } from 'react'
import { useSearchParams } from 'react-router'
import { currentExercise } from '@/data/exercises'
import { anioAnteriorGuardado, fijarAnioAnterior } from '@/shared/lib/anio-anterior'

/** Año de Ejercicios anteriores: el de la URL (?anio=), el último elegido en la sesión (para que ejercicio,
 * forecast y reales muestren el mismo año sin volver a elegirlo) o, por defecto, el año anterior al en curso. */
export function useAnioAnterior() {
  const [params, setParams] = useSearchParams()
  const deUrl = Number(params.get('anio')) || null
  const valido = (a: number | null) => (a && a < currentExercise.year ? a : null)
  // Sin año elegido, el ejercicio anterior más reciente (p. ej. 2025).
  const anio = valido(deUrl) ?? valido(anioAnteriorGuardado()) ?? currentExercise.year - 1
  useEffect(() => {
    if (anio) fijarAnioAnterior(anio)
  }, [anio])
  return {
    anio,
    /** El año viene de la sesión y falta en la URL: hay que completarla. */
    faltaEnUrl: !valido(deUrl),
    setAnio: (a: number) => {
      fijarAnioAnterior(a)
      setParams({ anio: String(a) }, { replace: true })
    },
  }
}
