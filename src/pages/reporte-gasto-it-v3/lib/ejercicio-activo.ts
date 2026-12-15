import { V3_EJERCICIO, V3_MESES_CERRADOS } from '@/data/gasto-it-v3'

/** Ejercicio que muestra el reporte. El en curso tiene sus meses cerrados a la fecha; uno anterior está cerrado
 * completo (12 meses, sin forecast). La página lo fija antes de dibujar; los cálculos lo leen de aquí. */
export const EJERCICIO = { anio: V3_EJERCICIO, cerrados: V3_MESES_CERRADOS }

export const esCerrado = () => EJERCICIO.anio !== V3_EJERCICIO
