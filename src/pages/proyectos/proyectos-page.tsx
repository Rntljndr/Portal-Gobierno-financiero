import type { RouteObject } from 'react-router'
import { pmoRoutes } from './pmo/pmo-app.jsx'
import { ReportesAMedidaPage } from '@/pages/reportes-a-medida/reportes-a-medida-page'
import { ReporteVistaPage } from '@/pages/reportes-a-medida/reporte-vista-page'

/** Gestión de Proyectos (módulo PMO): Resumen ejecutivo, Planificación, Cartera Activa e Implementados,
 * más Reportes a medida (biblioteca del equipo y reportes propios). */
export const proyectosRoutes: RouteObject[] = [
  { path: 'reportes-a-medida', element: <ReportesAMedidaPage /> },
  { path: 'reportes-a-medida/:id', element: <ReporteVistaPage /> },
  ...pmoRoutes,
]
