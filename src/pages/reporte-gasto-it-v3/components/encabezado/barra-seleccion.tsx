import type { ReactNode } from 'react'
import { FilterButton } from '@/shared/ui'
import { V3_FLAG, V3_PAISES_AZ, type V3Pais } from '@/data/gasto-it-v3'
import { useReporte } from '../../lib/contexto'
import { PeriodoCompacto, RubroCompacto } from './periodo-compacto'
import { FiltrosCompacto } from './filtros-compacto'
import type { Filtros } from '../../lib'
import { BARRA_FIJA } from '../../lib/flags'

/** Barra fija bajo las visiones: país, "Ver montos por" a la derecha y, al bajar, el período y (al pasar el resumen
 * por rubro) el rubro en versión compacta.
 * Acompaña al usuario para que siempre sepa qué está mirando. Los filtros van aparte, debajo, y no quedan fijos. */
interface BarraSeleccionProps {
  compacto: boolean
  rubroFijo: boolean
  moneda: ReactNode
  /** Filtros aplicados: al bajar quedan a la vista en una línea. */
  filtros: Filtros
  onFiltros: (f: Filtros) => void
}

export function BarraSeleccion({ compacto, rubroFijo, moneda, filtros, onFiltros }: BarraSeleccionProps) {
  const { alcance, setPais, vistaMoneda } = useReporte()
  // Tecnología y Negocio: en moneda local (Origen o Destino ML) se mira un país a la vez, sin "Todos".
  const conTodos = vistaMoneda === 'usd' || alcance.rol === 'gestion'
  // Visión Tecnología / Negocio: sin barra fija (lib/flags.ts). Los reportes de Seguimiento la conservan.
  const fija = BARRA_FIJA || alcance.rol === 'gestion'
  return (
    <div className={fija ? 'sticky top-0 z-20 -mx-8 border-b border-border-table bg-background/95 px-8 py-3 backdrop-blur' : '-mx-8 px-8'}>
      <div className="flex flex-wrap items-center gap-2">
        {conTodos && (
          <FilterButton size="sm" active={alcance.pais === 'todos'} onClick={() => setPais('todos')} title="Todos los países">
            Todos
          </FilterButton>
        )}
        {V3_PAISES_AZ.map((p: V3Pais) => (
          <FilterButton key={p} size="sm" active={alcance.pais === p} onClick={() => setPais(p)}>
            <span className="text-base leading-none">{V3_FLAG[p]}</span>
            {p}
          </FilterButton>
        ))}
        <div className="ml-auto">{moneda}</div>
      </div>
      {compacto && <PeriodoCompacto />}
      {fija && rubroFijo && <RubroCompacto />}
      {fija && compacto && <FiltrosCompacto filtros={filtros} onFiltros={onFiltros} />}
    </div>
  )
}
