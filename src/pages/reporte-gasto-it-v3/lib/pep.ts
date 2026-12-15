import { V3_EJERCICIO, type V3Linea } from '@/data/gasto-it-v3'

const hash = (s: string, mod: number) => {
  let h = 0
  for (const c of s) h = (h * 31 + c.charCodeAt(0)) % mod
  return h
}

/** PEP N4 del servicio (código completo). DATO DE EJEMPLO: el código se deriva del nombre. */
export const pepN4De = (servicio: string) => `PEP N4-${V3_EJERCICIO}-${String(hash(servicio, 1000)).padStart(3, '0')}`

/** Separador de las partes del PEP N7 (código | negocio · país | ID de servicio). */
export const SEP_PEP = ' | '

/** PEP N7 de una línea (el servicio en un negocio-país) con su ID de servicio: un mismo servicio tiene un PEP N7 e
 * ID por negocio y país. DATO DE EJEMPLO: código e ID se derivan de la línea. */
export const pepN7De = (l: V3Linea) =>
  [`${pepN4De(l.servicio)}.${String(hash(l.id, 100)).padStart(2, '0')}`, `${l.negocio} · ${l.pais}`, `ID ${String(hash(l.id, 100000)).padStart(5, '0')}`].join(SEP_PEP)
