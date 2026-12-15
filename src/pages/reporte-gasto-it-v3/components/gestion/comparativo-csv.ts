import type { V3Linea } from '@/data/gasto-it-v3'
import { agrupar, DIM_LABEL, dimValor, SEP_PEP, type DimId } from '../../lib'
import type { Columna, DimTabla } from './comparativo-tabla'

/** Un bloque del CSV: un país (cuando se descarga todo en moneda local, cada país en su moneda) o todo junto. */
export interface BloqueCsv {
  pais?: string
  lineas: V3Linea[]
}

/** CSV de la pestaña con todos sus niveles abiertos: una columna por nivel (la ruta de cada fila) y las columnas que
 * tienen `csv`. Con bloques por país, la primera columna es el país y cada bloque cierra con su total. */
export function csvTabla(dim: DimTabla, niveles: DimId[], bloques: BloqueCsv[], columnas: Columna[]): string {
  const cols = columnas.filter((c) => c.csv)
  const porPais = bloques.some((b) => b.pais)
  const q = (v: number | string) => (typeof v === 'number' ? String(Math.round(v)) : `"${v.split(SEP_PEP).join(' · ').replace(/"/g, '""')}"`)
  const fila = (pais: string | undefined, ruta: string[], ls: V3Linea[]) =>
    [...(porPais ? [q(pais ?? '')] : []), ...niveles.map((_, i) => q(ruta[i] ?? '')), ...cols.map((c) => q(c.csv!(ls)))].join(';')
  const cab = [...(porPais ? [q('País')] : []), q(dim.label), ...niveles.slice(1).map((d) => q(DIM_LABEL[d])), ...cols.map((c) => q(c.csvLabel ?? c.label))].join(';')
  const recorrer = (pais: string | undefined, ls: V3Linea[], depth: number, ruta: string[]): string[] =>
    agrupar(ls, (l) => dimValor(niveles[depth], l)).flatMap((g) => [fila(pais, [...ruta, g.key], g.lineas), ...(depth < niveles.length - 1 ? recorrer(pais, g.lineas, depth + 1, [...ruta, g.key]) : [])])
  const cuerpo = bloques.flatMap((b) => [...recorrer(b.pais, b.lineas, 0, []), fila(b.pais, ['Total'], b.lineas)])
  return [cab, ...cuerpo].join('\n')
}

/** Bloques de la descarga "Todo": con `paisDe` (moneda local), uno por país; si no, todas las líneas juntas. */
export function bloquesTodo(lineas: V3Linea[], paisDe?: (l: V3Linea) => string): BloqueCsv[] {
  if (!paisDe) return [{ lineas }]
  return agrupar(lineas, paisDe)
    .sort((a, b) => a.key.localeCompare(b.key, 'es'))
    .map((g) => ({ pais: g.key, lineas: g.lineas }))
}
