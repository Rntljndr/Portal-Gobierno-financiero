import { Card, EmptyState } from '@/shared/ui'
import { PmoResultCount, PmoTabs } from '@/pages/proyectos/pmo/pmo-filters'
import type { Reporte } from '../lib/reportes-data'
import { ReporteCard } from './reporte-card'

export type Vista = 'biblioteca' | 'mios'

interface ReportesListaProps {
  vista: Vista
  onVista: (v: Vista) => void
  visibles: Reporte[]
  totalBiblioteca: number
  totalMios: number
  onAbrir: (r: Reporte) => void
  onPublicar: (r: Reporte) => void
}

/** Tarjeta con las pestañas "Biblioteca del equipo" y "Mis reportes" y la grilla de reportes. */
export function ReportesLista({ vista, onVista, visibles, totalBiblioteca, totalMios, onAbrir, onPublicar }: ReportesListaProps) {
  const sinPropios = vista === 'mios' && totalMios === 0
  return (
    <Card className="min-w-0 overflow-hidden p-0">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <h2 className="text-lg font-bold text-primary">{vista === 'biblioteca' ? 'Biblioteca del equipo' : 'Mis reportes'}</h2>
        <PmoResultCount count={visibles.length} />
      </div>
      <PmoTabs
        className="px-5"
        label="Reportes"
        value={vista}
        onChange={(v) => onVista(v as Vista)}
        options={[
          { value: 'biblioteca', label: 'Biblioteca del equipo', count: totalBiblioteca },
          { value: 'mios', label: 'Mis reportes', count: totalMios },
        ]}
      />
      <div className="p-5">
        {visibles.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {visibles.map((r) => (
              <ReporteCard key={r.id} reporte={r} onAbrir={onAbrir} onPublicar={onPublicar} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={sinPropios ? 'chart' : 'search'}
            title={sinPropios ? 'Aún no tienes reportes' : 'No hay reportes con esos filtros'}
            text={sinPropios ? 'Crea uno con «Crear reporte» o duplica uno de la biblioteca.' : 'Prueba con otra búsqueda o limpia los filtros.'}
          />
        )}
      </div>
    </Card>
  )
}
