import { useState } from 'react'
import { Icon, Tag } from '@/shared/ui'
import { contarFiltros, DIM_LABEL, type DimId, type Filtros } from '../../lib'
import { PanelFiltros } from './filtros-globales'

/** Filtros en la barra fija (Handoff, 2-nov): una sola línea con los aplicados (scroll horizontal si no caben) y el
 * botón "Filtros" para abrirlos y cambiarlos sin volver arriba. */
export function FiltrosCompacto({ filtros, onFiltros, dims }: { filtros: Filtros; onFiltros: (f: Filtros) => void; dims?: DimId[] }) {
  const [abierto, setAbierto] = useState(false)
  const n = contarFiltros(filtros)
  const activos = (Object.entries(filtros) as [DimId, string[]][]).flatMap(([d, vs]) => (vs ?? []).map((v) => ({ d, v })))
  return (
    <div className="mt-2">
      <div className="flex items-center gap-2 text-xs" aria-label="Filtros aplicados">
        {/* Mismo botón que Reportería planificación (FiltersPanel). */}
        <button
          type="button"
          onClick={() => setAbierto((v) => !v)}
          aria-expanded={abierto}
          className="inline-flex shrink-0 items-center gap-2.5 rounded-[10px] border-[1.5px] border-primary/30 bg-white px-4 py-2.5 text-[13.5px] font-bold text-primary hover:border-primary hover:bg-[#F4F7FE]"
        >
          <Icon name="filter" size={15} color="var(--color-primary)" />
          <span>Filtros</span>
          {n > 0 && <span className="flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary px-1.5 text-[10.5px] font-bold text-white">{n}</span>}
          <Icon name={abierto ? 'chevron_left' : 'chevron_right'} size={13} color="var(--color-primary)" />
        </button>
        <div className="flex min-w-0 flex-1 flex-nowrap items-center gap-1.5 overflow-x-auto whitespace-nowrap pb-0.5">
          {n === 0 && <span className="text-muted-foreground">Sin filtros aplicados</span>}
          {activos.map(({ d, v }) => (
            <span key={`${d}-${v}`} className="shrink-0">
              <Tag color="blue" size="sm">
                {DIM_LABEL[d]}: <b className="font-bold">{v}</b>
                <button type="button" aria-label={`Quitar ${v}`} className="ml-0.5 font-bold" onClick={() => onFiltros({ ...filtros, [d]: filtros[d]!.filter((x) => x !== v) })}>
                  ×
                </button>
              </Tag>
            </span>
          ))}
        </div>
        {n > 0 && (
          <button type="button" onClick={() => onFiltros({})} className="shrink-0 font-bold text-primary hover:underline">
            Limpiar
          </button>
        )}
      </div>
      {abierto && (
        <div className="mt-2">
          <PanelFiltros filtros={filtros} onFiltros={onFiltros} dims={dims} />
        </div>
      )}
    </div>
  )
}
