import type { Moneda } from './moneda'

let conCodigo = false

/** Con una sola moneda en pantalla, el código va una vez junto al selector de moneda ("Montos en ARS") y no en cada
 * cifra: repetirlo come espacio y hace saltar los tamaños (revisión con Dahiana, dic 2026). Solo con monedas mezcladas
 * (cada país en la suya) cada monto lleva su código. Se fija al dibujar el reporte, como el ejercicio activo. */
export function fijarCodigoEnMontos(mezcladas: boolean) {
  conCodigo = mezcladas
}

/** Montos abreviados en la moneda indicada: "2,4 M", "2.310 M", "850 K" ("USD 2,4 M" con monedas mezcladas). `usd`
 * siempre en USD. */
export function fmtMonto(usd: number, m: Moneda, signed = false): string {
  const n = usd * m.tasa
  const abs = Math.abs(n)
  const sign = signed ? (n > 0 ? '+' : n < 0 ? '−' : '') : n < 0 ? '−' : ''
  const pre = `${sign}${conCodigo ? `${m.code} ` : ''}`
  if (abs >= 1e6) {
    const mm = abs / 1e6
    return `${pre}${mm.toLocaleString('es-CL', { minimumFractionDigits: mm >= 100 ? 0 : 1, maximumFractionDigits: mm >= 100 ? 0 : 1 })} M`
  }
  if (abs >= 1e3) return `${pre}${Math.round(abs / 1e3).toLocaleString('es-CL')} K`
  return `${pre}${Math.round(abs).toLocaleString('es-CL')}`
}

/** Porcentaje con un decimal y coma: "4,2 %"; un valor que redondea a cero no lleva signo. */
export function fmtPct(n: number, signed = false, decimals = 1): string {
  const v = Math.abs(n) < 0.5 * 10 ** -decimals ? 0 : n
  const sign = signed ? (v > 0 ? '+' : v < 0 ? '−' : '') : v < 0 ? '−' : ''
  return `${sign}${Math.abs(v).toLocaleString('es-CL', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })} %`
}
