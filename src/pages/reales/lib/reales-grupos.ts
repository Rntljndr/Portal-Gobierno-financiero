import { monthLabels } from '@/data/reales'
import { mesesCerrados } from './reales-anio'

const corto = (i: number) => monthLabels[i].slice(0, 3)

/** Títulos de los grupos de columnas de la tabla de Reales. El color de cada grupo va solo en sus títulos (dos
 * filas del encabezado); las filas de datos no se pintan por columna. */
export function gruposReales() {
  const c = mesesCerrados()
  return {
    cerrados: { label: `Meses cerrados · ${corto(0)}–${corto(c - 1)}`, bg: 'bg-[#EAF0FF]', text: 'text-[#1A3FA0]' },
    abiertos: { label: c < 12 ? `Meses abiertos · ${corto(c)}–${corto(11)}` : '', bg: 'bg-[#ECEFF7]', text: 'text-[#3A4252]' },
    acumulado: { label: `Acumulado ${corto(0)}–${corto(c - 1)}`, bg: 'bg-[#EAF0FF]', text: 'text-[#1A3FA0]' },
    anual: { label: 'Total anual', bg: 'bg-[#ECEFF7]', text: 'text-[#3A4252]' },
  }
}

export const COLS_RESUMEN = ['Total', 'Var.', 'Var. %']

/** Etiqueta y colores de cada fila de comparación (chip de ancho fijo para que todas queden alineadas). */
export const CHIP_COMPARACION = {
  presupuesto: { label: 'Plan', className: 'text-[#1A3FA0] bg-[#EEF3FF] border-[#C5D3F5]' },
  forecast: { label: 'Fcst cerrado', className: 'text-[#5B21B6] bg-[#F3EEFF] border-[#D9C9F7]' },
  anioAnterior: { label: 'Año anterior', className: 'text-[#166534] bg-[#E9F7EF] border-[#BFE3CD]' },
} as const

/** Color por signo de una variación (+ rojo = más gasto, − verde = menos gasto, 0 gris). */
export const claseVar = (n: number | null) => (n === null || Math.abs(n) < 0.5 ? 'text-muted-foreground' : n > 0 ? 'text-destructive' : 'text-success')

/** Monto con signo ("+$2K", "−$1K"); 0 sin signo. */
export const conSigno = (n: number, fmt: (n: number) => string) => {
  const txt = fmt(Math.abs(n))
  // Si el monto redondeado se ve como cero ("$0K"), va sin signo.
  return `${/[1-9]/.test(txt) ? (n > 0 ? '+' : '−') : ''}${txt}`
}

/** Porcentaje con signo ("+1,2%", "−0,9%"). */
export const pctSigno = (n: number | null) => (n === null ? '—' : `${Math.abs(n) < 0.05 ? '' : n > 0 ? '+' : '−'}${Math.abs(n).toLocaleString('es-CL', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`)

/** Fondo del cuerpo para las columnas de meses abiertos y Total anual (como en el diseño final). */
export const FONDO_ABIERTO = 'bg-[#ECEFF7]'
export const fondoMes = (i: number) => (i >= mesesCerrados() ? FONDO_ABIERTO : undefined)
