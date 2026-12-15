import { esCerrado } from './ejercicio-activo'
import { headcount } from './headcount'
import { medir, type Periodo } from './medida'
import { construirPivot, DIM_LABEL, METRICAS, METRICAS_HC, paisOrigenDe, type DimId, type Metrica, type PivotNodo } from './pivot'
import { agrupar } from './calc'
import type { V3Linea, V3Pais } from '@/data/gasto-it-v3'
import { monedaDePais, USD, type Moneda, type VistaMoneda } from './moneda'

/** Columnas que se ven en el detalle: sin headcount si la selección no tiene nómina y sin último forecast en un
 * ejercicio cerrado. La tabla y su descarga usan la misma lista. */
export function metricasVisibles(ids: string[], lineas: V3Linea[]): Metrica[] {
  const conHc = headcount(lineas).aplica
  return ids
    .filter((id) => conHc || !METRICAS_HC.includes(id))
    .filter((id) => !esCerrado() || !['ufc', 'desvFc', 'desvFcPct'].includes(id))
    .map((id) => METRICAS.find((m) => m.id === id))
    .filter((m): m is Metrica => Boolean(m))
}

/** Nombre de la columna en el período elegido: con el año (proyectado) el valor ya no es solo real. */
export const etiquetaMetrica = (m: Metrica, periodo: Periodo) => (m.id === 'real' && periodo === 'proy' ? 'Proyectado' : m.label)

/** CSV de la tabla del detalle tal como se ve: las mismas columnas y todas sus filas (cada nivel con su ruta),
 * en la moneda del reporte. */
export function tablaCsv(nodos: PivotNodo[], metricas: Metrica[], lineas: V3Linea[], periodo: Periodo, moneda: Moneda): string {
  const filas: PivotNodo[] = []
  const recorrer = (ns: PivotNodo[]) => ns.forEach((n) => (filas.push(n), recorrer(n.hijos)))
  recorrer(nodos)
  const dims = [...new Set(filas.map((n) => n.nivel))] as DimId[]
  const totalPlan = medir(lineas, periodo).plan
  const valor = (m: Metrica, n: PivotNodo) => {
    const v = m.valor(n.m, n, totalPlan)
    if (m.tipo === 'hc') return n.hc.aplica ? String(Math.round(v)) : ''
    return m.tipo === 'monto' ? String(Math.round(v * moneda.tasa)) : v.toFixed(1).replace('.', ',')
  }
  const cab = [...dims.map((d) => DIM_LABEL[d]), 'Moneda', ...metricas.map((m) => etiquetaMetrica(m, periodo))]
  const cuerpo = filas.map((n) => [...dims.map((d) => n.ruta[d] ?? ''), moneda.code, ...metricas.map((m) => valor(m, n))])
  const celda = (s: string) => (/[;"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s)
  return [cab, ...cuerpo].map((f) => f.map(celda).join(';')).join('\n')
}

/** Descarga "Todo" del detalle (handoff 19-nov): todas las líneas del ejercicio, sin filtros. En USD, una sola tabla;
 * en moneda local, un bloque por país (destino u origen) en su moneda, con el país como primera columna. */
export function tablaCsvTodo(lineas: V3Linea[], aperturas: string[], metricas: Metrica[], periodo: Periodo, vista: VistaMoneda): string {
  if (vista === 'usd') return tablaCsv(construirPivot(lineas, aperturas, periodo), metricas, lineas, periodo, USD)
  const paisDe = (l: V3Linea) => (vista === 'origen' ? paisOrigenDe(l) : l.pais)
  const bloques = agrupar(lineas, paisDe).sort((a, b) => a.key.localeCompare(b.key, 'es'))
  const partes = bloques.map((b) => tablaCsv(construirPivot(b.lineas, aperturas, periodo), metricas, b.lineas, periodo, monedaDePais(b.key as V3Pais)).split('\n'))
  const cab = `País;${partes[0][0]}`
  return [cab, ...partes.flatMap((p, i) => p.slice(1).map((f) => `${bloques[i].key};${f}`))].join('\n')
}

/** Descarga un CSV (con BOM, para que Excel lea los acentos). */
export function descargarCsv(csv: string, nombre: string) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([`﻿${csv}`], { type: 'text/csv;charset=utf-8' }))
  a.download = nombre
  a.click()
  URL.revokeObjectURL(a.href)
}
