import { Select } from './select'

interface EjercicioSelectProps {
  /** null = aún sin elegir (Ejercicios anteriores): se ve el texto de ayuda. */
  value: number | null
  onChange: (anio: number) => void
  /** Año del ejercicio en curso; los anteriores se muestran como cerrados. */
  actual: number
  /** Cuántos años anteriores se pueden consultar. */
  anteriores?: number
  /** Solo los años cerrados (Ejercicios anteriores): el en curso tiene su propio ítem en el menú. */
  soloCerrados?: boolean
}

/** Selector de año de un ejercicio ("año", no "período", que se confunde con meses): la misma pantalla sirve para
 * consultar los ejercicios cerrados, sin una pantalla por ejercicio. */
export function EjercicioSelect({ value, onChange, actual, anteriores = 2, soloCerrados = false }: EjercicioSelectProps) {
  const anios = Array.from({ length: anteriores + 1 }, (_, i) => actual - i).filter((a) => !soloCerrados || a < actual)
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-bold text-primary">Ejercicio</span>
      <Select
        className="w-48"
        value={value === null ? '' : String(value)}
        placeholder="Selecciona un ejercicio"
        onChange={(v) => onChange(Number(v))}
        options={anios.map((a) => ({ value: String(a), label: a === actual ? `${a} · en curso` : `${a} · cerrado` }))}
      />
    </div>
  )
}
