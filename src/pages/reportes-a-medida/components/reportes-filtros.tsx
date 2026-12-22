import { Icon, Select } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'
import { filterInputClass } from '@/pages/proyectos/pmo/pmo-classes'
import { PmoFilterField, PmoFilterToggle, PmoFiltersPanel } from '@/pages/proyectos/pmo/pmo-filters'
import { AREAS, FUENTES, PLANTILLAS, SIN_FILTROS, type FiltrosReportes } from '../lib/reportes-data'
const TODOS = 'Todos'
const ETIQUETA: Record<keyof FiltrosReportes, string> = { fuente: 'Fuente', area: 'Área', plantilla: 'Forma' }

interface ReportesFiltrosProps {
  busqueda: string
  onBusqueda: (v: string) => void
  filtros: FiltrosReportes
  onFiltros: (f: FiltrosReportes) => void
  abierto: boolean
  onAbierto: (v: boolean) => void
}

/** Buscador, botón "Filtros" y chips de filtros activos: el mismo patrón de las listas de Gestión de proyectos. */
export function ReportesFiltros({ busqueda, onBusqueda, filtros, onFiltros, abierto, onAbierto }: ReportesFiltrosProps) {
  const activos = (Object.keys(filtros) as (keyof FiltrosReportes)[]).filter((k) => filtros[k])
  const set = (k: keyof FiltrosReportes, v: string) => onFiltros({ ...filtros, [k]: v === TODOS ? '' : v })
  const etiquetaValor = (k: keyof FiltrosReportes) => (k === 'plantilla' ? PLANTILLAS.find((p) => p.value === filtros.plantilla)?.label : filtros[k])

  return (
    <section>
      <div className="flex flex-wrap items-center gap-3">
        <PmoFilterToggle open={abierto} onToggle={() => onAbierto(!abierto)} activeCount={activos.length} />
        <input
          className={cn(filterInputClass, 'max-w-sm')}
          value={busqueda}
          onChange={(e) => onBusqueda(e.target.value)}
          aria-label="Buscar reportes"
          placeholder="Buscar por nombre, autor o área"
        />
      </div>
      {activos.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {activos.map((k) => (
            <button key={k} type="button" onClick={() => set(k, '')} className="inline-flex items-center gap-1.5 rounded-full bg-info-surface px-3 py-1 text-xs text-primary">
              {ETIQUETA[k]}: {etiquetaValor(k)}
              <Icon name="x_close" size={12} color="currentColor" />
            </button>
          ))}
        </div>
      )}
      <div className={cn(abierto && 'my-4')}>
        <PmoFiltersPanel open={abierto} activeCount={activos.length} onClear={() => onFiltros(SIN_FILTROS)}>
          <PmoFilterField label="Fuente de datos">
            <Select value={filtros.fuente || TODOS} onChange={(v) => set('fuente', v)} options={[TODOS, ...FUENTES]} aria-label="Fuente de datos" />
          </PmoFilterField>
          <PmoFilterField label="Área">
            <Select value={filtros.area || TODOS} onChange={(v) => set('area', v)} options={[TODOS, ...AREAS]} aria-label="Área" />
          </PmoFilterField>
          <PmoFilterField label="Forma">
            <Select
              value={filtros.plantilla || TODOS}
              onChange={(v) => set('plantilla', v)}
              options={[{ value: TODOS, label: TODOS }, ...PLANTILLAS.map((p) => ({ value: p.value, label: p.label }))]}
              aria-label="Forma"
            />
          </PmoFilterField>
        </PmoFiltersPanel>
      </div>
    </section>
  )
}
