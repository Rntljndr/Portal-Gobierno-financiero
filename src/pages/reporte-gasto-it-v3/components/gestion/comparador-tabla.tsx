import { Fragment, useState } from 'react'
import { Icon, ReporteTabs } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'
import type { V3Linea } from '@/data/gasto-it-v3'
import { agrupar, claseSigno, dimValor, fmtMonto, fmtPct, type DimId, type Moneda } from '../../lib'
import { conceptoBase, DIMS_COMP, rotulo, valor, type Concepto, type SelComp } from '../../lib/comparador'
import { TD, TD_NUM, TH, TR, TR_HEAD } from '../base/tabla'

interface Props {
  lineas: V3Linea[]
  activos: Concepto[]
  sel: SelComp
  moneda: Moneda
  dim: DimId
  dims: { value: DimId; label: string }[]
  onDim: (d: DimId) => void
}

/** Tabla de comparación: una fila por elemento de la dimensión (se abre hasta el servicio), una columna por
 * concepto y, a la derecha, la diferencia del concepto base contra cada uno, en monto y %. */
export function ComparadorTabla({ lineas, activos, sel, moneda, dim, dims, onDim }: Props) {
  const [abiertas, setAbiertas] = useState<Set<string>>(new Set())
  const base = conceptoBase(activos)
  const otros = activos.filter((c) => c !== base)
  const filas = agrupar(lineas, (l) => dimValor(dim, l)).sort((a, b) => valor(b.lineas, base, sel) - valor(a.lineas, base, sel))
  const toggle = (k: string) => setAbiertas((s) => new Set(s.has(k) ? [...s].filter((x) => x !== k) : [...s, k]))

  const celdas = (ls: V3Linea[], negrita = false) => {
    const vb = valor(ls, base, sel)
    return (
      <>
        {activos.map((c) => (
          <td key={c} className={cn(TD_NUM, c === base ? 'text-primary' : 'text-foreground', !negrita && c !== base && 'font-medium')}>
            {fmtMonto(valor(ls, c, sel), moneda)}
          </td>
        ))}
        {otros.map((c) => {
          const v = valor(ls, c, sel)
          const d = vb - v
          const pct = v ? (d / v) * 100 : 0
          return (
            <Fragment key={c}>
              <td className={cn(TD_NUM, 'border-l border-border-table', claseSigno(pct))}>{fmtMonto(d, moneda, true)}</td>
              <td className={cn(TD_NUM, claseSigno(pct))}>{fmtPct(pct, true)}</td>
            </Fragment>
          )
        })}
      </>
    )
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border-table bg-white">
      <ReporteTabs className="px-4 pt-1" value={dim} onChange={(d) => { setAbiertas(new Set()); onDim(d) }} options={dims} />
      <div className="max-h-[560px] overflow-auto">
        <table className="w-full min-w-[900px]">
          <Encabezado dim={dim} activos={activos} base={base} otros={otros} sel={sel} />
          <tbody>
            {filas.map((f) => {
              const abierta = abiertas.has(f.key)
              const hijos = abierta ? agrupar(f.lineas, (l) => l.servicio).sort((a, b) => valor(b.lineas, base, sel) - valor(a.lineas, base, sel)) : []
              return (
                <Fragment key={f.key}>
                  <tr className={cn(TR, 'cursor-pointer')} onClick={() => toggle(f.key)} aria-expanded={abierta}>
                    <td className={cn(TD, 'font-bold whitespace-nowrap')}>
                      <span className="mr-1.5 inline-flex text-primary">
                        <Icon name={abierta ? 'chevron_up' : 'chevron_down'} size={12} color="currentColor" />
                      </span>
                      {f.key}
                    </td>
                    {celdas(f.lineas, true)}
                  </tr>
                  {hijos.map((h) => (
                    <tr key={h.key} className="border-b border-border-table bg-surface-subtle">
                      <td className={cn(TD, 'pl-9 text-cs-gris-oscuro')}>{h.key}</td>
                      {celdas(h.lineas)}
                    </tr>
                  ))}
                </Fragment>
              )
            })}
            <tr className="border-t-2 border-border-table-strong bg-surface-elevated">
              <td className={cn(TD, 'font-bold')}>Total</td>
              {celdas(lineas, true)}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

function Encabezado({ dim, activos, base, otros, sel }: { dim: DimId; activos: Concepto[]; base: Concepto; otros: Concepto[]; sel: SelComp }) {
  return (
    <thead className="sticky top-0 z-[1] bg-white">
      <tr className={TR_HEAD}>
        <th className={`${TH} text-left`}>{DIMS_COMP.find((d) => d.value === dim)!.label}</th>
        {activos.map((c) => (
          <th key={c} className={cn(TH, 'text-right', c === base && 'text-primary')}>
            {rotulo(c, sel)}
          </th>
        ))}
        {otros.map((c) => (
          <th key={c} colSpan={2} className={`${TH} border-l border-border-table text-right`}>
            {rotulo(base, sel)} vs {rotulo(c, sel)}
          </th>
        ))}
      </tr>
    </thead>
  )
}
