import * as XLSX from 'xlsx'
import { ipcFactorByMonth, monthKeys, monthLabels, pepN4Tablon } from '@/data/reporteria'
import type { ReporteriaFilters } from './use-reporteria-filters'

export interface DownloadOptions {
  plan: boolean
  forecastBase: boolean
  forecastIpc: boolean
}

type FilaTablon = (typeof pepN4Tablon)[number]

/** Filas "según filtros": país, código PEP, equipo y búsqueda por nombre (los campos que tiene el tablón). */
export function filasSegunFiltros(f: ReporteriaFilters): FilaTablon[] {
  const q = f.buscarServicio.trim().toLowerCase()
  const paises = [...f.paisOrigen, ...f.paisDestino]
  return pepN4Tablon.filter(
    (r) => (!paises.length || paises.includes(r.pais)) && (!f.codigoPep.length || f.codigoPep.includes(r.codigo)) && (!f.equipo.length || f.equipo.includes(r.equipo)) && (!q || r.nombre.toLowerCase().includes(q)),
  )
}

function buildSheet(wb: XLSX.WorkBook, filas: FilaTablon[], label: string, valueFor: (meses: Record<string, number>, planFactor: number, monthKey: string) => number) {
  const header = ['PEP N4', 'Nombre', 'País', 'Equipo', ...monthLabels, 'Total']
  const rows = filas.map((row) => {
    const monthValues = monthKeys.map((k) => Math.round(valueFor(row.meses, row.planFactor, k)))
    const total = monthValues.reduce((a, b) => a + b, 0)
    return [row.codigo, row.nombre, row.pais, row.equipo, ...monthValues, total]
  })
  const ws = XLSX.utils.aoa_to_sheet([header, ...rows])
  XLSX.utils.book_append_sheet(wb, ws, label.slice(0, 31))
}

/** Excel con una hoja por tipo elegido; `filas` = todo el tablón o solo lo que cumple los filtros aplicados. */
export function downloadReporteriaXlsx(options: DownloadOptions, filas: FilaTablon[] = pepN4Tablon, sufijo = '') {
  const wb = XLSX.utils.book_new()

  if (options.plan) buildSheet(wb, filas, 'Plan', (meses, planFactor, k) => (meses[k] || 0) * planFactor)
  if (options.forecastBase) buildSheet(wb, filas, 'Forecast base', (meses, _f, k) => meses[k] || 0)
  if (options.forecastIpc) buildSheet(wb, filas, 'Forecast + IPC', (meses, _f, k) => (meses[k] || 0) * (ipcFactorByMonth[k] ?? 1))

  const today = new Date().toISOString().slice(0, 10)
  XLSX.writeFile(wb, `Reporteria_2027_${today}${sufijo}.xlsx`)
}
