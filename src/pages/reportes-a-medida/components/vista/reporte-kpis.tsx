import { Icon, KpiCard } from '@/shared/ui'
import type { Fuente } from '../../lib/reportes-data'
import { totales, usd } from '../../lib/reporte-calculos'

/** Indicadores del reporte (hasta cuatro, según la cantidad elegida). En Planificación no hay avance: se muestra
 * lo solicitado y el beneficio por dólar. Se acomodan solos al ancho del bloque. */
export function ReporteKpis({ fuente, t, limite }: { fuente: Fuente; t: ReturnType<typeof totales>; limite: number | null }) {
  const azul = 'var(--color-primary)'
  const plan = fuente === 'Planificación'
  const kpis = [
    <KpiCard key="p" label="Proyectos" value={String(t.proyectos)} icon={<Icon name="ejercicios" size={16} color={azul} />} iconBg="var(--color-chart-track)" delta={plan ? 'Propuestas en evaluación' : `${t.alerta} en riesgo o atrasados`} />,
    <KpiCard key="i" label={plan ? 'Inversión solicitada' : 'Inversión aprobada'} value={usd(t.aprobada)} icon={<Icon name="dollar" size={16} color={azul} />} iconBg="var(--color-chart-track)" delta={plan ? 'Por aprobar en comité' : `${usd(t.gastado)} gastado · ${t.ejecucion} %`} />,
    plan ? (
      <KpiCard key="a" label="Beneficio por US$ 1" value={t.aprobada ? `US$ ${(t.beneficios / t.aprobada).toFixed(1).replace('.', ',')}` : '—'} icon={<Icon name="trendup" size={16} color="var(--color-success)" />} iconBg="var(--color-success-surface)" delta="Beneficio esperado por cada dólar" />
    ) : (
      <KpiCard key="a" label="Avance promedio" value={`${t.avance} %`} icon={<Icon name="chart" size={16} color={azul} />} iconBg="var(--color-chart-track)" delta={`Esperado a la fecha: ${t.esperado} %`} />
    ),
    <KpiCard key="b" label="Beneficios esperados" value={usd(t.beneficios)} icon={<Icon name="trendup" size={16} color="var(--color-success)" />} iconBg="var(--color-success-surface)" delta={plan ? 'Años 0 a 5' : `Implementación promedio: ${t.implementacion} %`} />,
  ]
  return <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(200px,1fr))]">{limite ? kpis.slice(0, limite) : kpis}</div>
}
