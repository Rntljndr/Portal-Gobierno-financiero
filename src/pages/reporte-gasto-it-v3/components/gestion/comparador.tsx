import { useState } from 'react'
import { Button, FilterButton, Icon, SegmentedTabs, Tag } from '@/shared/ui'
import { useReporte } from '../../lib/contexto'
import { agrupar, dimValor, type DimId } from '../../lib'
import { conceptoBase, DIMS_COMP, MES_DEFAULT, mesesComp, preliminarDisponible, rotulo, valor, type Concepto, type PeriodoComp, type SelComp } from '../../lib/comparador'
import { Seccion } from '../base/seccion'
import { ComparadorTabla } from './comparador-tabla'

const PERIODOS_COMP: { value: PeriodoComp; label: string }[] = [
  { value: 'mes', label: 'Mes' },
  { value: 'acum', label: 'Acumulado' },
  { value: 'anio', label: 'Año' },
]
const COMPARABLES: Concepto[] = ['plan', 'ultimo']

/** Gestión del gasto como herramienta de trabajo: el usuario elige el período (un mes, el acumulado o el año), qué
 * conceptos comparar (plan, último forecast y, en el mes en curso, el preliminar) y la dimensión por la que abrir
 * hasta el servicio. Siempre se compara el proyectado (real + forecast en edición) o el preliminar. */
export function Comparador() {
  const { lineas, moneda, vistaMoneda } = useReporte()
  // En Origen ML no hay negocio: se compara hasta el país de origen, gerencia, equipo, rubro y cuenta.
  const dims = vistaMoneda === 'origen' ? DIMS_COMP.filter((d) => d.value !== 'division' && d.value !== 'negocio') : DIMS_COMP
  const [sel, setSel] = useState<SelComp>({ periodo: 'mes', mes: MES_DEFAULT })
  const [comparar, setComparar] = useState<Concepto[]>(['plan', 'ultimo'])
  const [conPreliminar, setConPreliminar] = useState(false)
  const [dimSel, setDim] = useState<DimId>('pais')
  const dim = dims.some((d) => d.value === dimSel) ? dimSel : 'pais'
  const prelim = preliminarDisponible(sel)
  const activos: Concepto[] = [...COMPARABLES.filter((c) => comparar.includes(c)), 'proyectado', ...(prelim && conPreliminar ? (['preliminar'] as Concepto[]) : [])]
  const toggle = (c: Concepto) => setComparar((xs) => (xs.includes(c) ? xs.filter((x) => x !== c) : [...xs, c]))

  const descargar = () => {
    const base = conceptoBase(activos)
    const cols = activos.map((c) => rotulo(c, sel))
    const filas = agrupar(lineas, (l) => dimValor(dim, l)).map((g) => [g.key, ...activos.map((c) => Math.round(valor(g.lineas, c, sel) * moneda.tasa))])
    const csv = [[DIMS_COMP.find((d) => d.value === dim)!.label, ...cols].join(';'), ...filas.map((f) => f.join(';'))].join('\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([`﻿${csv}`], { type: 'text/csv;charset=utf-8' }))
    a.download = `gestion-del-gasto-${rotulo(base, sel).toLowerCase().replace(/\W+/g, '-')}.csv`
    a.click()
  }

  return (
    <Seccion
      titulo="Comparar el gasto"
      subtitulo="Elige el período y qué comparar; abre las filas hasta el servicio. Las variaciones son del concepto en azul contra cada uno."
      acciones={
        <Button variant="outline" size="sm" onClick={descargar}>
          <Icon name="download" size={14} color="currentColor" /> Descargar
        </Button>
      }
    >
      <div className="mb-4 flex flex-col gap-3 rounded-xl bg-surface-elevated p-3">
        <div className="flex flex-wrap items-center gap-3">
          <span className="w-20 text-xxs font-bold tracking-wider text-muted-foreground uppercase">Período</span>
          <SegmentedTabs size="sm" value={sel.periodo} onChange={(periodo) => setSel((s) => ({ ...s, periodo }))} options={PERIODOS_COMP} />
          {sel.periodo === 'mes' &&
            mesesComp.map((m) => (
              <FilterButton key={m.value} size="sm" active={sel.mes === m.value} onClick={() => setSel((s) => ({ ...s, mes: m.value }))}>
                {m.label}
                {m.enCurso && <span className="text-xxs font-bold opacity-80">en curso</span>}
              </FilterButton>
            ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="w-20 text-xxs font-bold tracking-wider text-muted-foreground uppercase">Comparar</span>
          <Tag color="blue" size="sm">
            {rotulo(conceptoBase(activos), sel)}
          </Tag>
          <span className="text-xs text-muted-foreground">contra</span>
          {COMPARABLES.map((c) => (
            <FilterButton key={c} size="sm" active={comparar.includes(c)} onClick={() => toggle(c)}>
              {rotulo(c, sel)}
            </FilterButton>
          ))}
          {prelim && (
            <FilterButton size="sm" active={conPreliminar} onClick={() => setConPreliminar((v) => !v)}>
              <Icon name="calendar" size={12} color="currentColor" /> Preliminar disponible
            </FilterButton>
          )}
        </div>
      </div>
      <ComparadorTabla lineas={lineas} activos={activos} sel={sel} moneda={moneda} dim={dim} dims={dims} onDim={setDim} />
    </Seccion>
  )
}
