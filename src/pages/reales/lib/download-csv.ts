import { monthLabels } from '@/data/reales'
import { mesesCerrados } from './reales-anio'
import type { RealesRow } from '@/data/reales'
import { calcMonths, calcTotals } from './reales-calc'

export function downloadRealesCsv(rows: RealesRow[], filename: string) {
  const monthHeaders = monthLabels.map((n, i) => `${n} (${i < mesesCerrados() ? 'Real' : 'Forecast'})`)
  const header = ['Código', 'Nombre', 'País Origen', 'Gerencia Padre', 'Gerencia', 'Equipo', 'C. Costo', 'Asignación', 'Bandera', 'Cta. Contable', 'Moneda']
    .concat(monthHeaders)
    .concat(['Plan acumulado', 'Real acumulado', 'Variación acumulada', 'Var. % acumulado', 'Plan total', 'Real+Forecast', 'Variación anual', 'Var. % anual'])
    .join(',')

  const csvRows = rows.map((r) => {
    const months = calcMonths(r)
    const c = calcTotals(r)
    return [r.codigo, `"${r.nombre}"`, r.pais, r.gerenciaPadre, r.gerencia, r.equipo, r.centroCosto, r.asignacion, r.bandera, r.cuentaContable, r.moneda]
      .concat(months.map((v) => String(Math.round(v))))
      .concat([
        Math.round(c.planAcum),
        Math.round(c.real),
        Math.round(c.desvioAcumMonto),
        c.desvioAcumPct === null ? '—' : `${c.desvioAcumPct.toFixed(1)}%`,
        Math.round(c.plan),
        Math.round(c.realMasForecast),
        Math.round(c.desvio),
        `${c.pctDesvio.toFixed(1)}%`,
      ].map(String))
      .join(',')
  })

  const blob = new Blob([[header, ...csvRows].join('\n')], { type: 'text/csv' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = filename
  a.click()
  URL.revokeObjectURL(a.href)
}
