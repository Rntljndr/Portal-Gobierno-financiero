import type { CurrencyView } from '@/data/reporteria'
import { paises, servicios as serviciosTodos, type Pais, type Servicio } from '@/data/services'
import type { AlcanceDescarga } from '@/shared/ui'
import { buildDimensionTree, type DimNode } from './build-dimension-tree'
import { computeDimMetrics } from './dimension-metrics'
import { DIMENSION_LEVELS, type DimensionKey } from './dimensiones'
import { flattenDimensionTree, type DimFlatRow } from './flatten-dimension-tree'

function csvCell(v: string | number): string {
  const s = String(v)
  return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

/** Un bloque del CSV: un país (descarga "Todo" en moneda local, cada país en su moneda) o todo junto. */
export interface BloqueConsolidado {
  pais?: Pais
  rows: DimFlatRow[]
}

/** Todas las filas de la pestaña con todos sus niveles abiertos (lo que se descarga, no solo lo que está abierto). */
export function filasCompletas(servicios: Servicio[], dim: DimensionKey, vista: CurrencyView, paisMoneda: Pais | null): DimFlatRow[] {
  const tree = buildDimensionTree(servicios, dim, vista, paisMoneda)
  const expanded: Record<string, boolean> = {}
  const marcar = (ns: DimNode[], prefix: string) => ns.forEach((n) => {
    const key = prefix ? `${prefix}|${n.nombre}` : n.nombre
    expanded[key] = true
    marcar(n.children, key)
  })
  marcar(tree, '')
  return flattenDimensionTree({ tree, expanded, onToggle: () => undefined, maxDepth: DIMENSION_LEVELS[dim].length })
}

/** CSV del detalle del plan consolidado (handoff 19-nov: "Según filtros" o "Todo"); con bloques por país, la primera
 * columna es el país. */
export function downloadConsolidadoCsv(bloques: BloqueConsolidado[], levelLabels: string[], leafLabel: string, vista: CurrencyView, sufijo = '') {
  const porPais = bloques.some((b) => b.pais)
  const header = [...(porPais ? ['País'] : []), `Agrupador / ${leafLabel}`, 'Nivel', 'Código', 'Plan', 'Forecast + IPC', 'Var. $', 'Var. %', '% del Plan']
  const lines = bloques.flatMap((b) => {
    const totalPlan = b.rows.filter((r) => r.depth === 0).reduce((a, r) => a + r.node.plan, 0) || 1
    return b.rows.map((r) => {
      const m = computeDimMetrics(r.node, totalPlan)
      const nivel = levelLabels[r.depth] ?? leafLabel
      return [...(porPais ? [b.pais ?? ''] : []), r.node.nombre, nivel, r.node.codigo ?? '', r.node.plan, r.node.fIPC, m.varMonto, m.varPct.toFixed(1), m.pctPlan.toFixed(1)].map(csvCell).join(';')
    })
  })
  const csv = [header.join(';'), ...lines].join('\n')
  const monedaSuffix = vista === 'dolar' ? 'USD' : 'ML'
  const blob = new Blob([`﻿${csv}`], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `Plan-consolidado-2027-${monedaSuffix}${sufijo}.csv`
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

interface DetalleArgs {
  servicios: Servicio[]
  dim: DimensionKey
  vista: CurrencyView
  paisMoneda: Pais | null
  levelLabels: string[]
  leafLabel: string
}

/** Descarga homologada (handoff 19-nov): según filtros (los servicios filtrados, con todos sus niveles) o todo (todos
 * los servicios; en moneda local, un bloque por país en su moneda). */
export function descargarDetalle(alcance: AlcanceDescarga, a: DetalleArgs) {
  const bloques: BloqueConsolidado[] =
    alcance === 'filtros'
      ? [{ rows: filasCompletas(a.servicios, a.dim, a.vista, a.paisMoneda) }]
      : a.vista === 'dolar'
        ? [{ rows: filasCompletas(serviciosTodos, a.dim, a.vista, null) }]
        : paises.map((p) => ({ pais: p, rows: filasCompletas(serviciosTodos, a.dim, a.vista, p) }))
  downloadConsolidadoCsv(bloques, a.levelLabels, a.leafLabel, a.vista, alcance === 'todo' ? '-todo' : '')
}
