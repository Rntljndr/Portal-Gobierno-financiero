import type { ReactNode } from 'react'
import { Icon, Tag } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'
import type { V3Linea } from '@/data/gasto-it-v3'
import { agrupar, DIM_LABEL, dimValor, type DimId } from '../../lib'
import { BarraDesvio } from '../base/barra-desvio'
import { SEP_COL, TD, TD_CIFRA, TR } from '../base/tabla'
import type { Columna } from './comparativo-tabla'

export type Hover = { onMouseEnter: (e: React.MouseEvent) => void; onMouseMove: (e: React.MouseEvent) => void; onMouseLeave: () => void }

export interface FilasProps {
  /** Ruta de aperturas: el nivel de la pestaña y luego cada nivel en que se abre una fila. */
  niveles: DimId[]
  columnas: Columna[]
  despues: number
  medida: (ls: V3Linea[]) => number
  ordenar: <T extends { lineas: V3Linea[] }>(xs: T[]) => T[]
  abiertos: Set<string>
  toggle: (k: string) => void
  rotulo: (dim: DimId, valor: string) => ReactNode
  enBarra: (nombre: string, ls: V3Linea[]) => Hover
}

/** Filas anidadas, con el diseño del "Detalle del gasto" de Visión Tecnología / Negocio: sangría por nivel, el nivel
 * hijo con su etiqueta gris y la flecha a la derecha para abrir el siguiente nivel. */
export function FilasComparativo(p: FilasProps & { lineas: V3Linea[] }) {
  const out: ReactNode[] = []
  const nivel = (ls: V3Linea[], depth: number, prefijo: string) => {
    const dim = p.niveles[depth]
    const grupos = p.ordenar(agrupar(ls, (l) => dimValor(dim, l)))
    const maxAbs = Math.max(...grupos.map((g) => Math.abs(p.medida(g.lineas))), 1)
    for (const g of grupos) {
      const key = `${prefijo}›${g.key}`
      const abre = depth < p.niveles.length - 1
      const abierto = abre && p.abiertos.has(key)
      out.push(
        <tr key={key} onClick={abre ? () => p.toggle(key) : undefined} className={cn(TR, abre && 'cursor-pointer', depth > 0 && 'bg-surface-subtle/60')} aria-expanded={abre ? abierto : undefined}>
          <td className={TD} style={{ paddingLeft: 12 + depth * 22 }}>
            {/* Si el rótulo es largo (p. ej. PEP N7 con su ID), la etiqueta del nivel baja a la línea siguiente. */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className={depth ? 'text-cs-gris-oscuro' : 'font-medium'}>{p.rotulo(dim, g.key)}</span>
              {depth > 0 && (
                <Tag color="gray" size="sm">
                  {DIM_LABEL[dim]}
                </Tag>
              )}
            </div>
          </td>
          {p.columnas.map((c, i) => [
            <td key={i} className={cn(TD_CIFRA, c.separa && SEP_COL)}>
              {c.celda(g.lineas)}
            </td>,
            i === p.despues - 1 && (
              <td key="barra" className="cursor-default px-3 py-3" {...p.enBarra(g.key, g.lineas)}>
                <BarraDesvio monto={p.medida(g.lineas)} maxAbs={maxAbs} />
              </td>
            ),
          ])}
          <td className="px-3 py-3 text-right">{abre && <Icon name={abierto ? 'chevron_up' : 'chevron_down'} size={16} color="var(--color-primary)" />}</td>
        </tr>,
      )
      if (abierto) nivel(g.lineas, depth + 1, key)
    }
  }
  nivel(p.lineas, 0, '')
  return <>{out}</>
}
