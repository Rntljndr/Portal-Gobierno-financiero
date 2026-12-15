/** Umbral de relevancia de un desvío, en %. Bajo el umbral la cifra va en el color de texto secundario; sobre él,
 * en rojo (más gasto) o verde (menos gasto). Solo para Visión Tecnología y Visión Negocio: el resto del portal
 * mantiene su regla de color por signo. */
export const UMBRAL_DESVIO = 2

export type Desvio = 'sobre' | 'neutro' | 'bajo'

export function desvioDe(pct: number, umbral = UMBRAL_DESVIO): Desvio {
  if (pct > umbral) return 'sobre'
  if (pct < -umbral) return 'bajo'
  return 'neutro'
}

/** Clase de color (tokens --color-desvio-*) para una variación según su %. Con `umbral` 0, color por signo (gris solo
 * en 0), la regla del resto del portal. */
export const claseDesvio = (pct: number, umbral = UMBRAL_DESVIO) => ({ sobre: 'text-desvio-sobre', neutro: 'text-desvio-neutro', bajo: 'text-desvio-bajo' })[desvioDe(pct, umbral)]

/** Puntos porcentuales con signo ("+0,09 pp"); null si no hay cambio, para no mostrar "0,00 pp". */
export function textoPp(pp: number): string | null {
  if (Math.abs(pp) < 0.005) return null
  return `${pp > 0 ? '+' : '−'}${Math.abs(pp).toLocaleString('es-CL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} pp`
}


/** Estado con umbral, en el formato de `ESTADO_META` (estado.ts), para los gráficos de estos reportes. */
const A_ESTADO = { sobre: 'sobre', neutro: 'tolerancia', bajo: 'bajo' } as const
export const estadoUmbral = (pct: number) => A_ESTADO[desvioDe(pct)]
