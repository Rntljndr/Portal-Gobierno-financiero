import { currentExercise } from '@/data/exercises'
import { anioForecast } from '@/data/forecast'
import { useForecastStore } from './use-forecast-store'

/** El store de Forecast con solo los forecasts del ejercicio en curso: los de años cerrados se consultan en
 * Ejercicios anteriores. */
export function useForecastStoreEnCurso() {
  const store = useForecastStore()
  return { ...store, rounds: store.rounds.filter((r) => anioForecast(r) === currentExercise.year) }
}
