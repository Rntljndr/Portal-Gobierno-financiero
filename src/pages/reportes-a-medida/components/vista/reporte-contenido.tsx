import { EmptyState } from '@/shared/ui'
import type { ProyectoReporte } from '../../lib/proyectos-datos'
import type { Reporte } from '../../lib/reportes-data'
import { totales } from '../../lib/reporte-calculos'
import { ReporteKpis } from './reporte-kpis'
import { ReporteAvance, ReporteSalud } from './reporte-bloques'
import { ReporteEvolucion } from './reporte-evolucion'
import { ReporteTabla } from './reporte-tabla'

/** Arma el reporte según su forma: resumen, evolución, ranking o detalle. Todos cierran con la tabla de proyectos. */
export function ReporteContenido({ reporte, lista }: { reporte: Reporte; lista: ProyectoReporte[] }) {
  if (lista.length === 0) {
    return <EmptyState icon="search" title="No hay proyectos con estos filtros" text="Cambia el país o la unidad para ver datos." />
  }
  const t = totales(lista)
  const conAvance = reporte.fuente !== 'Planificación'

  return (
    <div className="space-y-5">
      <ReporteKpis fuente={reporte.fuente} t={t} />
      {reporte.plantilla === 'resumen' && (
        <div className="grid gap-5 lg:grid-cols-2">
          <ReporteSalud lista={lista} />
          {conAvance && <ReporteAvance lista={lista} titulo="Proyectos que más atrasan" limite={4} />}
        </div>
      )}
      {reporte.plantilla === 'evolucion' && (
        <div className="grid gap-5 lg:grid-cols-[3fr_2fr]">
          {conAvance ? <ReporteEvolucion lista={lista} /> : <ReporteSalud lista={lista} />}
          {conAvance && <ReporteAvance lista={lista} titulo="Avance por proyecto" />}
        </div>
      )}
      {reporte.plantilla === 'ranking' && (
        <div className="grid gap-5 lg:grid-cols-[3fr_2fr]">
          {conAvance && <ReporteAvance lista={lista} titulo="Ranking por brecha de avance" />}
          <ReporteSalud lista={lista} />
        </div>
      )}
      <ReporteTabla lista={lista} />
    </div>
  )
}
