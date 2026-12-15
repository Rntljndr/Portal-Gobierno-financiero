import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { Alert, EjercicioSelect, Pagination } from '@/shared/ui'
import { currentExercise } from '@/data/exercises'
import { REALES_LAST_CLOSED } from '@/data/reales'
import { MisServiciosHeader } from '@/pages/mis-servicios/components/page-header'
import { EditElementsTabs } from '@/pages/mis-servicios/components/edit-elements-tabs'
import { ELEMENTOS_ANUALES } from '@/pages/mis-servicios/lib/elementos-anuales'
import { FilterBar } from '@/pages/mis-servicios/components/filter-bar'
import { CountryBudgetPanel } from '@/pages/mis-servicios/components/country-budget-panel'
import { ViewModeToggle, type ViewMode } from '@/pages/mis-servicios/components/view-mode-toggle'
import { useMisServicios } from '@/pages/mis-servicios/lib/use-mis-servicios'
import { anioCerrado, cumple, forecastAbierto, forecastVigente, ejecucionPorDestino, ejecucionPorOrigen, fijarAnioEjecucion } from './lib/ejecucion'
import { EjecucionTabla } from './components/ejecucion-tabla'
import { EjecucionCards } from './components/ejecucion-cards'
import { AccesosEjercicio } from './components/accesos-ejercicio'
import { MIGAS } from '@/shared/lib/migas'

const PAGE = 9
const fcst = forecastVigente
const diasHasta = (iso: string) => Math.max(0, Math.ceil((new Date(`${iso}T18:00:00`).getTime() - Date.now()) / 86400000))
const fechaLarga = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' })

/** Ejercicio en curso: mismas piezas que el ejercicio en planificación (Mis líneas 2027), con la ejecución del
 * año: aviso del forecast en edición, accesos a forecast / reales / preliminares, filtros, ejecución por país
 * y líneas con plan, real acumulado, forecast anual y desvío. */
export function EjercicioEnCursoPage({ anteriores = false }: { anteriores?: boolean } = {}) {
  const state = useMisServicios()
  const [params, setParams] = useSearchParams()
  // Ejercicio en curso: siempre el año vigente. Ejercicios anteriores: un año cerrado elegido en el selector (?anio=).
  const anio = anteriores ? Math.min(Number(params.get('anio')) || currentExercise.year - 1, currentExercise.year - 1) : currentExercise.year
  const setAnio = (a: number) => setParams({ anio: String(a) }, { replace: true })
  // Antes de dibujar: el año que se muestra (el en curso o uno cerrado, en solo lectura).
  fijarAnioEjecucion(anio)
  const cerrado = anioCerrado()
  const [page, setPage] = useState(1)
  const [verAviso, setVerAviso] = useState(true)
  const [vista, setVista] = useState<ViewMode>('cards')
  const lineas = state.filteredAll

  // Se recalcula en cada render: cumple() depende del año elegido.
  const pendientes = lineas.filter((s) => cumple(s, 'pendiente')).length
  const filtradas = lineas
  const totalPages = Math.max(1, Math.ceil(filtradas.length / PAGE))
  const pagina = filtradas.slice((page - 1) * PAGE, page * PAGE)

  return (
    <div className="h-full overflow-y-auto">
      <Encabezado anio={anio} onAnio={anteriores ? setAnio : undefined} />
      {cerrado && (
        <Alert className="mx-8 mb-3.5" title={`Ejercicio ${anio} cerrado`}>
          Se muestra el real del año completo contra su plan, en solo lectura. Sus forecasts y reales se consultan en las tarjetas de abajo.
        </Alert>
      )}
      {!cerrado && verAviso && fcst && (
        <Alert
          variant="success"
          className="mx-8 mb-3.5"
          onDismiss={() => setVerAviso(false)}
          title={
            forecastAbierto() ? (
              <>
                Quedan <strong className="font-bold text-primary">{diasHasta(fcst.fechaTermino)}</strong> días para actualizar el {fcst.titulo}
              </>
            ) : (
              <>El {fcst.titulo} está cerrado</>
            )
          }
        >
          {forecastAbierto() ? (
            <>
              Vence el <strong className="font-bold text-foreground">{fechaLarga(fcst.fechaTermino)}, {fcst.horaTermino} hrs</strong>. {pendientes} de tus líneas aún
              no actualizan su forecast.
            </>
          ) : (
            <>
              Cerró el <strong className="font-bold text-foreground">{fechaLarga(fcst.fechaTermino)}, {fcst.horaTermino} hrs</strong>. Puedes ver el forecast de tus
              líneas, sin editarlo.
            </>
          )}
        </Alert>
      )}
      {/* Drivers, cecos, banderas y gerencias son anualizados: el ejercicio en curso también muestra los suyos. */}
      <EditElementsTabs titulo={`Elementos del ejercicio ${anio}`} items={ELEMENTOS_ANUALES} />
      <FilterBar filters={state.filters} onChange={state.onChangeFilter} onClear={state.clearFilters} />
      <CountryBudgetPanel
        key={anio}
        titulo={`Ejecución ${anio} por país`}
        rows={(v) => (v === 'origen' ? ejecucionPorOrigen(lineas) : ejecucionPorDestino(lineas, v === 'usd'))}
        conUsd
        mesesReales={cerrado ? 12 : REALES_LAST_CLOSED}
      />
      {/* Accesos del ejercicio bajo el panel azul, fuera de él. */}
      <div className="mx-8 -mt-3 mb-7">
        <span className="mb-2.5 block text-[15px] leading-tight font-extrabold tracking-tight text-primary">Acceso rápido</span>
        <AccesosEjercicio anio={anio} cerrado={cerrado} pendientes={pendientes} />
      </div>

      <div className="mx-8 mb-3 flex items-end justify-between gap-4">
        <div>
          <span className="block text-[17px] leading-tight font-extrabold tracking-tight text-primary">PEP N4</span>
          <span className="mt-0.5 block text-[12.5px] text-muted-foreground">Ejecución de las líneas bajo tu responsabilidad</span>
        </div>
        <ViewModeToggle value={vista} onChange={setVista} />
      </div>
      {vista === 'tabla' ? <EjecucionTabla items={pagina} /> : <EjecucionCards items={pagina} />}
      <Pagination page={page} totalPages={totalPages} totalItems={filtradas.length} pageSize={PAGE} onPageChange={setPage} itemLabel="servicios" />
      <div className="h-6" />
    </div>
  )
}

/** Encabezado; en Ejercicios anteriores, con el selector de año (solo años cerrados). */
function Encabezado({ anio, onAnio }: { anio: number; onAnio?: (a: number) => void }) {
  const cerrado = anio !== currentExercise.year
  return (
    <MisServiciosHeader
      breadcrumb={cerrado ? MIGAS.anteriores : MIGAS.enCurso}
      titulo={cerrado ? `Mis líneas · Ejercicio ${anio}` : `Mis líneas en ejecución · ${anio}`}
      subtitulo={cerrado ? 'Ejercicio cerrado · 12 de 12 meses · solo lectura' : `Sigue el real, los preliminares y el forecast de tus líneas · ${REALES_LAST_CLOSED} de 12 meses cerrados`}
      accion={onAnio ? <EjercicioSelect value={anio} onChange={onAnio} actual={currentExercise.year} soloCerrados /> : <span />}
    />
  )
}
