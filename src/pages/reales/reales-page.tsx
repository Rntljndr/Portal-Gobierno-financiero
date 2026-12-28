import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'
import { Alert, Breadcrumb, BulkUploadDrawer, ColumnsDrawer, EjercicioSelect, Toast } from '@/shared/ui'
import { currentExercise } from '@/data/exercises'
import { useRole } from '@/shared/context/use-role'
import { downloadRealesCsv } from './lib/download-csv'
import { useReales } from './lib/use-reales'
import { useInfiniteScroll } from './lib/use-infinite-scroll'
import { useBulkUploadToast } from './lib/use-bulk-upload-toast'
import { realesColsForMode } from './lib/reales-table-cols'
import { RealesPageHeader } from './components/reales-page-header'
import { RealesCountrySummary } from './components/reales-country-summary'
import { RealesTopActions } from './components/reales-top-actions'
import { RealesToolbar } from './components/reales-toolbar'
import { RealesFiltersPanel } from './components/reales-filters'
import { RealesTable } from './components/reales-table'
import { RealesComparisonDrawer } from './components/reales-comparison-drawer'
import { RealesInfiniteFooter } from './components/reales-infinite-footer'
import type { RealesN7Row, RealesRow } from '@/data/reales'
import { MIGAS } from '@/shared/lib/migas'
import { fijarAnioReales } from './lib/reales-anio'
import { useMesCierre } from '@/shared/context/use-mes-cierre'

export function RealesPage({ anteriores = false }: { anteriores?: boolean } = {}) {
  const navigate = useNavigate()
  const { anio, cerrado, setAnio } = useAnioReales(anteriores)
  const s = useReales()
  const { role } = useRole()
  const { cierreAnio } = useMesCierre()
  const isCdG = role === 'cdg' && !cerrado && cierreAnio?.anio !== anio
  const [cargaMasivaOpen, setCargaMasivaOpen] = useState(false)
  const upload = useBulkUploadToast()
  // Ajuste R3: scroll infinito en la vista general (N4 y N7), con posición/cantidad cargada recordada por pestaña.
  const infinite = useInfiniteScroll(`reales-${s.tab}`, s.totalFiltered)
  const paged = s.activeData.slice(0, infinite.visibleCount)

  const pagedCodigos = paged.map((r) => r.codigo)
  const conAnio = cerrado ? `?anio=${anio}` : '' // el año viaja al N7 y SubPEP
  const goToN7 = (row: RealesRow | RealesN7Row) => navigate(`/reales/${encodeURIComponent(row.codigo)}${conAnio}`)

  return (
    <div ref={infinite.containerRef} className="h-full overflow-y-auto">
      <Encabezado anio={anio} cerrado={cerrado} tab={s.tab} onTab={s.setTab} onAnio={setAnio} />
      <RealesTopActions
        filtersOpen={s.filtersOpen}
        onToggleFilters={() => s.setFiltersOpen((v) => !v)}
        activeFilterCount={s.activeFilterCount}
        activeForecastLabel={cerrado ? null : s.activeForecastLabel}
      />
      <RealesCountrySummary rows={s.countryBaseData} currency={s.currency} />
      <RealesToolbar
        filtersOpen={s.filtersOpen}
        onToggleFilters={() => s.setFiltersOpen((v) => !v)}
        activeFilterCount={s.activeFilterCount}
        comparisonCount={s.comparisonKeys.length}
        onOpenComparar={() => s.setCompDrawerOpen(true)}
        onDownload={() => downloadRealesCsv(s.filteredN4, `Reales_N4_${anio}.csv`)}
        onOpenColumnas={() => s.setColumnsDrawerOpen(true)}
        onOpenCargaMasiva={isCdG ? () => setCargaMasivaOpen(true) : undefined}
        allComparisonsCollapsed={s.allRowsCollapsed(pagedCodigos)}
        onToggleAllComparisons={() => s.toggleAllRows(pagedCodigos)}
        activeForecastLabel={cerrado ? null : s.activeForecastLabel}
        showFiltros={false}
      />
      <RealesFiltersPanel open={s.filtersOpen} isN7={s.isN7} filters={s.filters} options={s.options} onChange={s.onChangeFilter} onClear={s.clearFilters} activeCount={s.activeFilterCount} />
      <RealesTable
        rows={paged}
        mode={s.isN7 ? 'n7' : 'n4'}
        visibleCols={s.visibleCols}
        currency={s.currency}
        comparisons={s.comparisonKeys}
        forecastRound={s.forecastRound}
        collapsedRows={s.collapsedRows}
        onToggleRowCollapse={s.toggleRowCollapse}
        itemLabel={s.isN7 ? 'PEPs N7' : 'servicios'}
        onRowClick={s.isN7 ? (row) => navigate(`/reales/${encodeURIComponent((row as RealesN7Row).parentCodigo)}/${encodeURIComponent(row.codigo)}${conAnio}`) : goToN7}
      />
      <RealesInfiniteFooter
        visibleCount={paged.length}
        total={s.totalFiltered}
        itemLabel={s.isN7 ? 'PEPs N7' : 'servicios'}
        hasMore={infinite.hasMore}
        loadingMore={infinite.loadingMore}
        sentinelRef={infinite.sentinelRef}
      />
      <RealesComparisonDrawer open={s.compDrawerOpen} onClose={() => s.setCompDrawerOpen(false)} applied={s.comparisons} onApply={s.setComparisons} />
      {isCdG && (
        <BulkUploadDrawer
          open={cargaMasivaOpen}
          onClose={() => setCargaMasivaOpen(false)}
          onApplied={upload.onApplied}
          title="Carga masiva de reales"
          applyLabel="Aplicar carga"
        />
      )}
      <Toast message={upload.toast} />
      <ColumnsDrawer
        open={s.columnsDrawerOpen}
        cols={realesColsForMode(s.isN7 ? 'n7' : 'n4')}
        visibleCols={s.visibleCols}
        onApply={s.setVisibleCols}
        onClose={() => s.setColumnsDrawerOpen(false)}
      />
    </div>
  )
}

interface EncabezadoProps {
  anio: number
  cerrado: boolean
  tab: 'n4' | 'n7'
  onTab: (t: 'n4' | 'n7') => void
  onAnio: (a: number) => void
}

/** Breadcrumb, título y, en un ejercicio cerrado (Ejercicios anteriores), el selector de año y el aviso de consulta. */
function Encabezado({ anio, cerrado, tab, onTab, onAnio }: EncabezadoProps) {
  return (
    <>
      <Breadcrumb items={[...(cerrado ? MIGAS.anteriores : MIGAS.enCurso), { label: cerrado ? `Reales ${anio}` : 'Reales' }]} />
      <RealesPageHeader tab={tab} onTabChange={onTab} selectorAnio={cerrado && <EjercicioSelect value={anio} onChange={onAnio} actual={currentExercise.year} soloCerrados />} />
      <AvisoAnioCerrado anio={anio} />
      {cerrado && (
        <Alert className="mx-8 mb-4" title={`Ejercicio ${anio} cerrado`}>
          Los 12 meses son real contable de SAP. Es una consulta: no hay forecast ni preliminares, ni carga masiva.
        </Alert>
      )}
    </>
  )
}

/** Aviso tras el Cierre de año hecho en esta pantalla: el ejercicio queda en solo lectura. */
function AvisoAnioCerrado({ anio }: { anio: number }) {
  const { cierreAnio } = useMesCierre()
  if (cierreAnio?.anio !== anio) return null
  return (
    <Alert variant="success" className="mx-8 mb-4" title={<>Año <strong>{anio}</strong> cerrado</>}>
      Lo cerró {cierreAnio.usuario} el {cierreAnio.fecha}. Los reales de {anio} quedan en solo lectura: ya no se pueden usar la Carga masiva N7 ni la de headcounts.
    </Alert>
  )
}

/** Año que muestra Reales (?anio=): el en curso o, desde Ejercicios anteriores, uno cerrado (12 meses de real, solo
 * consulta). Lo fija en el módulo antes de dibujar. */
function useAnioReales(anteriores: boolean) {
  const [params, setParams] = useSearchParams()
  const anio = Number(params.get('anio')) || (anteriores ? currentExercise.year - 1 : currentExercise.year)
  fijarAnioReales(anio)
  return { anio, cerrado: anio < currentExercise.year, setAnio: (a: number) => setParams({ anio: String(a) }, { replace: true }) }
}
