import { useState, type ReactNode } from 'react'
import { DescargaOpciones, HoverTooltip, ReporteTabs, SortIcon, type AlcanceDescarga, type TooltipDatos } from '@/shared/ui'
import { useHoverTooltip } from '@/shared/lib/use-hover-tooltip'
import type { V3Linea } from '@/data/gasto-it-v3'
import { descargarCsv, SEP_PEP, type DimId } from '../../lib'
import { Seccion } from '../base/seccion'
import { SEP_COL, TH, TR_HEAD } from '../base/tabla'
import { bloquesTodo, csvTabla } from './comparativo-csv'
import { FilasComparativo, type Hover } from './comparativo-filas'

/** Pestaña de la tabla: agrupa por `nivel` y cada fila se abre, uno tras otro, en los `niveles` (por defecto, los
 * servicios). */
export interface DimTabla {
  value: string
  label: string
  nivel: DimId
  niveles?: DimId[]
}

const DIMS: DimTabla[] = [
  { value: 'pais', label: 'País', nivel: 'pais' },
  { value: 'division', label: 'División', nivel: 'division' },
  { value: 'negocio', label: 'Negocio', nivel: 'negocio' },
  { value: 'gerencia', label: 'Gerencia', nivel: 'gerencia' },
  { value: 'rubro', label: 'Rubro', nivel: 'rubro' },
  { value: 'cuentaContable', label: 'Cuenta contable', nivel: 'cuentaContable' },
]

export interface Columna {
  label: string
  celda: (ls: V3Linea[]) => ReactNode
  /** Valor para la descarga (CSV); sin él, la columna no se descarga. */
  csv?: (ls: V3Linea[]) => number | string
  /** Título en el CSV si el de la tabla se repite (p. ej. "Var. %"). */
  csvLabel?: string
  /** Valor para ordenar desde el encabezado; sin él, la columna no ordena. */
  orden?: (ls: V3Linea[]) => number
  /** Línea vertical a su izquierda: abre otro bloque de comparación. */
  separa?: boolean
}

interface ComparativoTablaProps {
  titulo: ReactNode
  subtitulo: string
  lineas: V3Linea[]
  columnas: Columna[]
  /** Diferencia que ordena las filas por defecto (mayor movimiento primero) y dibuja la barra ← Baja · Sube →. */
  dif: (ls: V3Linea[]) => number
  barra: string
  /** Barra en % (proporcional al % y no al monto). */
  barraPct?: { pct: (ls: V3Linea[]) => number }
  /** Columna tras la que va la barra (por defecto, al final). */
  barraDespues?: number
  /** Datos del tooltip de la barra (el título es el nombre de la fila). */
  tip: (ls: V3Linea[]) => Omit<TooltipDatos, 'titulo'>
  /** Pestañas propias; por defecto País, División, Negocio, Gerencia, Rubro y Cuenta contable. */
  dims?: DimTabla[]
  /** Nombre del archivo de "Descargar" (según filtros o todo). */
  descarga: string
  /** Descarga "Todo": todas las líneas del reporte y, en moneda local, el país de cada una (un bloque por país). */
  descargaTodo: { lineas: V3Linea[]; paisDe?: (l: V3Linea) => string }
  /** Sin chevrón de colapsar (la tabla siempre abierta). */
  fija?: boolean
  /** Rótulo de una fila (p. ej. el servicio con su PEP); por defecto, su valor. */
  rotulo?: (dim: DimId, valor: string) => ReactNode
}

/** Tabla de comparación por dimensión, con las pestañas y el diseño de tabla de los demás reportes: cada fila se abre
 * por niveles, se ordena desde el encabezado y todas las filas quedan en una zona con scroll. */
export function ComparativoTabla(props: ComparativoTablaProps) {
  const { titulo, subtitulo, lineas, columnas, dif, barra, barraPct, tip, dims = DIMS, descarga, descargaTodo, fija = false, rotulo = (_d, v) => v } = props
  const despues = props.barraDespues ?? columnas.length
  const [dimSel, setDim] = useState(dims[0].value)
  const actual = dims.find((d) => d.value === dimSel) ?? dims[0]
  const niveles: DimId[] = [actual.nivel, ...(actual.niveles ?? ['servicio'])]
  const [abiertos, setAbiertos] = useState<Set<string>>(new Set())
  const [orden, setOrden] = useState<{ col: number; dir: 1 | -1 } | null>(null)
  const hover = useHoverTooltip()
  const enBarra = (nombre: string, ls: V3Linea[]): Hover => hover.en({ titulo: nombre.split(SEP_PEP).join(' · '), ...tip(ls) })
  const valorOrden = (ls: V3Linea[]) => (orden ? columnas[orden.col].orden!(ls) * orden.dir : Math.abs(dif(ls)))
  const ordenar = <T extends { lineas: V3Linea[] }>(xs: T[]) => xs.sort((a, b) => valorOrden(b.lineas) - valorOrden(a.lineas))
  const toggle = (k: string) => setAbiertos((s) => new Set(s.has(k) ? [...s].filter((x) => x !== k) : [...s, k]))
  const clicOrden = (i: number) => setOrden((o) => (o?.col === i ? { col: i, dir: o.dir === 1 ? -1 : 1 } : { col: i, dir: 1 }))
  const descargar = (alcance: AlcanceDescarga) => {
    const bloques = alcance === 'todo' ? bloquesTodo(descargaTodo.lineas, descargaTodo.paisDe) : [{ lineas }]
    descargarCsv(csvTabla(actual, niveles, bloques, columnas), `${descarga}-${actual.value}${alcance === 'todo' ? '-todo' : ''}.csv`)
  }
  const cambiarDim = (d: string) => {
    setDim(d)
    setAbiertos(new Set())
  }

  return (
    <Seccion titulo={titulo} subtitulo={subtitulo} fija={fija} acciones={<DescargaOpciones onDescargar={descargar} />}>
      <ReporteTabs className="-mx-6 mb-3 px-6" value={actual.value} onChange={cambiarDim} options={dims.map((d) => ({ value: d.value, label: d.label }))} />
      <div className="max-h-[560px] overflow-auto rounded-lg border border-border-table">
        <table className="w-full min-w-[900px]">
          <thead className="sticky top-0 z-[1] bg-white">
            <tr className={TR_HEAD}>
              <th className={`${TH} min-w-[260px] text-left font-medium`}>{actual.label}</th>
              {columnas.map((c, i) => [
                <th key={i} className={`${TH.replace('whitespace-nowrap', '')} text-right align-bottom font-medium ${c.separa ? SEP_COL : ''}`} aria-sort={orden?.col === i ? (orden.dir === 1 ? 'descending' : 'ascending') : undefined}>
                  {c.orden ? (
                    <button type="button" onClick={() => clicOrden(i)} className="inline-flex items-center gap-1 text-right hover:text-primary" title="Ordenar por esta columna">
                      {/* Títulos largos en dos líneas, para que la tabla quepa sin scroll horizontal. */}
                      <span className="max-w-[6.5rem] leading-tight">{c.label}</span>
                      <SortIcon dir={orden?.col === i ? (orden.dir === 1 ? 'desc' : 'asc') : null} />
                    </button>
                  ) : (
                    c.label
                  )}
                </th>,
                i === despues - 1 && (
                  <th key="barra" className={`${TH.replace('whitespace-nowrap', '')} w-[150px] min-w-[130px] text-center font-medium`}>
                    {barra}
                  </th>
                ),
              ])}
              <th className={`${TH} w-10`} />
            </tr>
          </thead>
          <tbody>
            <FilasComparativo lineas={lineas} niveles={niveles} columnas={columnas} despues={despues} medida={barraPct ? barraPct.pct : dif} ordenar={ordenar} abiertos={abiertos} toggle={toggle} rotulo={rotulo} enBarra={enBarra} />
          </tbody>
        </table>
      </div>
      {hover.tip && <HoverTooltip {...hover.tip} />}
    </Seccion>
  )
}
