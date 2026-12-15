import { useSearchParams } from 'react-router'
import { ReporteriaPage } from '@/pages/reporteria/reporteria-page'
import { ReporteDireccionPage } from '@/pages/reporte-direccion/reporte-direccion-page'
import { ConsolidadoPage } from '@/pages/consolidado/consolidado-page'

/** Reporte ejercicio en planificación: Reportería planificación, Reporte Negocio y Reporte Tecnología. Cada uno se abre
 * desde el sidebar (?reporte=); no hay tarjetas para saltar entre ellos dentro de la pantalla. */
export function ReportePlanPage() {
  const [params] = useSearchParams()
  const reporte = params.get('reporte')
  if (reporte === 'negocio') return <ReporteDireccionPage key="n" />
  if (reporte === 'tecnologia') return <ConsolidadoPage key="t" />
  return <ReporteriaPage key="r" />
}
