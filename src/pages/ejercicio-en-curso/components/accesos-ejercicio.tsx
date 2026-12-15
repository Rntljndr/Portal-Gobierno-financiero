import { useNavigate } from 'react-router'
import { Icon, KpiCard } from '@/shared/ui'
import { anioForecast, forecastRoundsAnteriores } from '@/data/forecast'
import { forecastAbierto, forecastVigente } from '../lib/ejecucion'
import { PRELIM_MES_OPEN_LABEL } from '@/data/preliminares'
import { REALES_LAST_CLOSED, REALES_ULTIMO_REAL_LABEL } from '@/data/reales'
import { fijarAnioAnterior } from '@/shared/lib/anio-anterior'

const fcst = forecastVigente
const fechaCorta = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString('es', { day: 'numeric', month: 'short' })

/** Accesos del ejercicio con el estilo del "Resumen consolidado" del Reporte de plan, bajo el panel azul de
 * ejecución: cada tarjeta abre su módulo. En un ejercicio cerrado: sus reales, sus forecasts y su reportería. */
export function AccesosEjercicio({ anio, cerrado, pendientes }: { anio: number; cerrado: boolean; pendientes: number }) {
  const navigate = useNavigate()
  // Reportería: en curso abre la Visión Tecnología; en un año cerrado, R. Ejercicios anteriores con ese año.
  const reporte = (
    <KpiCard
      label="Reportería"
      value={cerrado ? `Reportes ${anio}` : 'Reportes'}
      valueSize="md"
      icon={<Icon name="chart" size={16} color="var(--color-primary)" />}
      iconBg="#EEF1FB"
      delta={<span className="text-cs-gris-oscuro">{cerrado ? 'Reportes de ejercicios anteriores' : 'Reportes del ejercicio en curso'}</span>}
      onClick={() => {
        if (!cerrado) return navigate('/reporte-ejercicio-curso?vista=corporativo')
        fijarAnioAnterior(anio)
        navigate('/reporte-ejercicios-anteriores?vista=corporativo')
      }}
    />
  )
  // Ejercicio cerrado: Reales, Forecast y Reportería del año.
  if (cerrado)
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <KpiCard
          label={`Reales ${anio}`}
          value="Diciembre"
          valueSize="md"
          icon={<Icon name="check" size={16} color="#067647" />}
          iconBg="#E1FBEF"
          delta={<span className="text-cs-gris-oscuro">12 de 12 meses cerrados</span>}
          onClick={() => navigate(`/ejercicios/anteriores/reales?anio=${anio}`)}
        />
        <KpiCard
          label={`Forecast ${anio}`}
          value={`${forecastRoundsAnteriores.filter((r) => anioForecast(r) === anio).length} forecasts`}
          valueSize="md"
          icon={<Icon name="trendup" size={16} color="var(--color-primary)" />}
          iconBg="#EEF1FB"
          delta={<span className="text-cs-gris-oscuro">Elige uno para verlo como quedó al cerrar</span>}
          onClick={() => navigate(`/ejercicios/anteriores/forecast?anio=${anio}`)}
        />
        {reporte}
      </div>
    )
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      <KpiCard
        label={fcst ? `${fcst.titulo} · ${forecastAbierto() ? 'abierto' : 'cerrado'}` : 'Forecast'}
        value={`${pendientes} pendientes`}
        valueSize="md"
        icon={<Icon name="trendup" size={16} color="var(--color-primary)" />}
        iconBg="#EEF1FB"
        delta={<span className="text-cs-gris-oscuro">{fcst ? (forecastAbierto() ? `Líneas por actualizar · cierra el ${fechaCorta(fcst.fechaTermino)}` : `Sin actualizar · cerró el ${fechaCorta(fcst.fechaTermino)}`) : 'Sin forecast abierto'}</span>}
        onClick={() => navigate('/forecast')}
      />
      <KpiCard
        label="Reales"
        value={REALES_ULTIMO_REAL_LABEL}
        valueSize="md"
        icon={<Icon name="check" size={16} color="#067647" />}
        iconBg="#E1FBEF"
        delta={<span className="text-cs-gris-oscuro">Último mes cerrado · {REALES_LAST_CLOSED} de 12</span>}
        onClick={() => navigate('/reales')}
      />
      <KpiCard
        label="Preliminares"
        value={PRELIM_MES_OPEN_LABEL}
        valueSize="md"
        icon={<Icon name="calendar" size={16} color="#B45309" />}
        iconBg="#FFFBEB"
        delta={<span className="text-cs-gris-oscuro">Mes abierto</span>}
        onClick={() => navigate('/preliminares')}
      />
      {reporte}
    </div>
  )
}
