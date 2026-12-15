import { useState } from 'react'
import { Button, Icon, MultiSelect, Tag } from '@/shared/ui'
import { useReporte } from '../../lib/contexto'
import { cn } from '@/shared/lib/utils'
import { contarFiltros, DIM_LABEL, FILTROS_POR_VISION, GRUPOS_RUBRO, opcionesDe, type DimId, type Filtros } from '../../lib'

interface Props {
  filtros: Filtros
  onFiltros: (f: Filtros) => void
  /** Filtros a mostrar; por defecto, los de la visión. */
  dims?: DimId[]
}

/** Botón Filtros (con el rubro elegido y "Limpiar") bajo la barra de países; no queda fijo al bajar. */
export function FiltrosGlobales({ filtros, onFiltros }: Props) {
  const { rubros, setRubros } = useReporte()
  const [abierto, setAbierto] = useState(false)
  const n = contarFiltros(filtros)
  const rubro = rubros.length ? GRUPOS_RUBRO.filter((g) => rubros.includes(g.id)).map((g) => g.label).join(' + ') : null

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="outline" size="sm" onClick={() => setAbierto((v) => !v)} aria-expanded={abierto}>
          <Icon name="filter" size={14} color="currentColor" />
          Más filtros
          {n > 0 && <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-bold text-white">{n}</span>}
          <Icon name={abierto ? 'chevron_up' : 'chevron_down'} size={14} color="currentColor" />
        </Button>
        {rubro && (
          <Tag color="blue" size="sm">
            {rubro}
            <button type="button" aria-label="Quitar rubro" onClick={() => setRubros([])} className="ml-0.5 font-bold">
              ×
            </button>
          </Tag>
        )}
        {n > 0 && (
          <Button variant="ghost" size="sm" onClick={() => onFiltros({})}>
            Limpiar
          </Button>
        )}
      </div>
      {abierto && <PanelFiltros filtros={filtros} onFiltros={onFiltros} />}
    </div>
  )
}

/** Selectores de los filtros (los mismos arriba y en la barra fija). */
export function PanelFiltros({ filtros, onFiltros, dims }: Props) {
  const { lineasBase, rol } = useReporte()
  const FILTROS = dims ?? FILTROS_POR_VISION[rol === 'negocio' ? 'negocio' : 'tecnologia']
  return (
    <div className={cn('grid grid-cols-1 gap-3 rounded-xl border border-border-table bg-white p-4 shadow-m sm:grid-cols-2', FILTROS.length > 2 && 'xl:grid-cols-4')}>
      {FILTROS.map((d) => (
        <div key={d}>
          <label className="mb-1 block text-xxs font-bold tracking-wider text-muted-foreground uppercase">{DIM_LABEL[d]}</label>
          <MultiSelect placeholder="Todos" options={opcionesDe(lineasBase, d)} values={filtros[d] ?? []} onChange={(v) => onFiltros({ ...filtros, [d]: v })} />
        </div>
      ))}
      <p className={cn('text-xs text-muted-foreground sm:col-span-2', FILTROS.length > 2 && 'xl:col-span-4')}>Los filtros se aplican a todo el reporte: tarjetas, países, variaciones y detalle.</p>
    </div>
  )
}
