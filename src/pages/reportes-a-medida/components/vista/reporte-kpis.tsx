import { Icon, KpiCard } from '@/shared/ui'
import type { Fuente } from '../../lib/reportes-data'
import { totales, usd } from '../../lib/reporte-calculos'

/** Cuatro indicadores del reporte. En Planificación no hay avance: se muestra lo solicitado y lo esperado. */
export function ReporteKpis({ fuente, t }: { fuente: Fuente; t: ReturnType<typeof totales> }) {
  const azul = 'var(--color-primary)'
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <KpiCard label="Proyectos" value={String(t.proyectos)} icon={<Icon name="ejercicios" size={16} color={azul} />} iconBg="var(--color-chart-track)" delta={fuente === 'Planificación' ? 'Propuestas en evaluación' : `${t.alerta} en riesgo o atrasados`} />
      <KpiCard label={fuente === 'Planificación' ? 'Inversión solicitada' : 'Inversión aprobada'} value={usd(t.aprobada)} icon={<Icon name="dollar" size={16} color={azul} />} iconBg="var(--color-chart-track)" delta={fuente === 'Planificación' ? 'Por aprobar en comité' : `${usd(t.gastado)} gastado · ${t.ejecucion} %`} />
      {fuente === 'Planificación' ? (
        <KpiCard label="Beneficio por US$ 1" value={t.aprobada ? `US$ ${(t.beneficios / t.aprobada).toFixed(1).replace('.', ',')}` : '—'} icon={<Icon name="trendup" size={16} color="var(--color-success)" />} iconBg="var(--color-success-surface)" delta="Beneficio esperado por cada dólar" />
      ) : (
        <KpiCard label="Avance promedio" value={`${t.avance} %`} icon={<Icon name="chart" size={16} color={azul} />} iconBg="var(--color-chart-track)" delta={`Esperado a la fecha: ${t.esperado} %`} />
      )}
      <KpiCard label="Beneficios esperados" value={usd(t.beneficios)} icon={<Icon name="trendup" size={16} color="var(--color-success)" />} iconBg="var(--color-success-surface)" delta={fuente === 'Planificación' ? 'Años 0 a 5' : `Implementación promedio: ${t.implementacion} %`} />
    </div>
  )
}
