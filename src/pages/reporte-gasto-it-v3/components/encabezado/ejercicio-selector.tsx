import { EjercicioSelect } from '@/shared/ui'
import { V3_EJERCICIO } from '@/data/gasto-it-v3'

/** Selector de año de R. Ejercicios anteriores: solo años cerrados (el mismo de la pantalla Ejercicios anteriores). */
export function EjercicioSelector({ value, onChange }: { value: number; onChange: (anio: number) => void }) {
  return <EjercicioSelect value={value} onChange={onChange} actual={V3_EJERCICIO} soloCerrados />
}
