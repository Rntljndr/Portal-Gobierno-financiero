import { Navigate, useSearchParams } from 'react-router'
import { Alert, Breadcrumb, EjercicioSelect, EmptyState, PageHeader, Select } from '@/shared/ui'
import { currentExercise } from '@/data/exercises'
import { anioForecast } from '@/data/forecast'
import { MIGAS } from '@/shared/lib/migas'
import { useForecastStore } from '@/pages/forecast/lib/use-forecast-store'
import { ForecastDetailPage } from '@/pages/forecast/forecast-detail-page'
import { useAnioAnterior } from './use-anio-anterior'

/** Forecast de un ejercicio cerrado: muestra en pantalla el forecast del año elegido (por defecto, el último de ese
 * año), en solo lectura y con la misma vista del forecast. Se cambia de año o de forecast en el encabezado. */
export function ForecastAnterioresPage() {
  const { anio, faltaEnUrl } = useAnioAnterior()
  const [params, setParams] = useSearchParams()
  const { rounds } = useForecastStore()
  if (faltaEnUrl) return <Navigate to={`?anio=${anio}`} replace />
  const delAnio = rounds.filter((r) => anioForecast(r) === anio).sort((a, b) => (a.fechaInicio < b.fechaInicio ? 1 : -1))
  const round = delAnio.find((r) => r.id === params.get('forecast')) ?? delAnio[0]
  const elegir = (a: number, forecast?: string) => setParams({ anio: String(a), ...(forecast ? { forecast } : {}) }, { replace: true })

  const encabezado = (
    <>
      <Breadcrumb items={[...MIGAS.anteriores, { label: `Forecast ${anio}` }]} />
      <PageHeader
        title={`Forecast · Ejercicio ${anio}`}
        subtitle={round ? `${round.titulo} · cerrado, solo lectura` : 'Sin forecasts en este ejercicio'}
        action={
          <div className="flex items-center gap-3">
            {delAnio.length > 1 && (
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-primary">Forecast</span>
                <Select className="w-48" value={round?.id ?? ''} onChange={(id) => elegir(anio, id)} options={delAnio.map((r) => ({ value: r.id, label: r.titulo }))} />
              </div>
            )}
            <EjercicioSelect value={anio} onChange={(a) => elegir(a)} actual={currentExercise.year} soloCerrados />
          </div>
        }
      />
      <Alert className="mx-8 mb-4" title={`Ejercicio ${anio} cerrado`}>
        Se ve el forecast tal como quedó al cerrarse. Para ver otro forecast de {anio}, elígelo arriba.
      </Alert>
    </>
  )

  if (!round)
    return (
      <div className="h-full overflow-y-auto">
        {encabezado}
        <div className="mx-8 mb-8">
          <EmptyState icon="calendar" title={`Sin forecasts en ${anio}`} text="Ese ejercicio no tiene forecasts registrados." />
        </div>
      </div>
    )
  return <ForecastDetailPage key={round.id} roundId={round.id} encabezado={encabezado} />
}
