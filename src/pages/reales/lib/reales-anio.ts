import { currentExercise } from '@/data/exercises'
import { monthLabels, REALES_LAST_CLOSED, REALES_ULTIMO_REAL_LABEL } from '@/data/reales'

/** Año que muestra el módulo de Reales: el ejercicio en curso o uno cerrado (desde Ejercicios anteriores, en solo
 * lectura y con los 12 meses cerrados). Se fija al abrir la pantalla, antes de dibujar. */
const estado = { anio: currentExercise.year }

export function fijarAnioReales(anio: number) {
  estado.anio = anio
}

export const anioReales = () => estado.anio
export const realesCerrado = () => estado.anio < currentExercise.year
/** Meses con real del año mostrado (los demás son forecast). */
export const mesesCerrados = () => (realesCerrado() ? 12 : REALES_LAST_CLOSED)
export const ultimoRealLabel = () => (realesCerrado() ? `${monthLabels[11]} ${estado.anio}` : REALES_ULTIMO_REAL_LABEL)
