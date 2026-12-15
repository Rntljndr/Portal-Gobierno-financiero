import { direccionTree, type DireccionLeaf, type DireccionPais } from '@/data/reporte-direccion'
import type { CurrencyView } from '@/data/reporteria'
import type { AlcanceDescarga } from '@/shared/ui'
import { computeDireccionMetrics } from './direccion-metrics'

const celda = (v: string | number) => {
  const s = typeof v === 'number' ? String(Math.round(v * 10) / 10).replace('.', ',') : v
  return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

/** Descarga homologada (handoff 19-nov) del Reporte Negocio: según filtros (el árbol filtrado) o todo (todos los
 * países, divisiones y banderas), con una fila por país, división y bandera. */
export function descargarDireccion(alcance: AlcanceDescarga, filtrado: DireccionPais[], vista: CurrencyView) {
  const tree = alcance === 'todo' ? direccionTree : filtrado
  const fila = (pais: string, division: string, bandera: string, l: DireccionLeaf) => {
    const m = computeDireccionMetrics(l)
    return [pais, division, bandera, l.real, l.plan, m.varVsPlan, m.varPct, l.realAnterior, m.varAA, m.varAAPct, m.sIngresosReal].map(celda).join(';')
  }
  const cab = ['País', 'División', 'Bandera', 'Real', 'Plan', 'Var. vs plan', 'Var. %', 'Año anterior', 'Var. a/a', 'Var. a/a %', '% de los ingresos'].join(';')
  const cuerpo = tree.flatMap((p) => [
    fila(p.nombre, '', '', p),
    ...p.divisiones.flatMap((d) => [fila(p.nombre, d.nombre, '', d), ...d.banderas.map((b) => fila(p.nombre, d.nombre, b.nombre, b))]),
  ])
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([`﻿${[cab, ...cuerpo].join('\n')}`], { type: 'text/csv;charset=utf-8' }))
  a.download = `Reporte-negocio-2027-${vista === 'dolar' ? 'USD' : 'ML'}${alcance === 'todo' ? '-todo' : ''}.csv`
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 1000)
}
