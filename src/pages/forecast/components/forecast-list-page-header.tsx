import { Breadcrumb, PageHeader } from '@/shared/ui'
import { ForecastListHeaderActions } from './forecast-list-header-actions'
import { MIGAS } from '@/shared/lib/migas'

interface ForecastListPageHeaderProps {
  tab: 'n4' | 'n7'
  onTabChange: (tab: 'n4' | 'n7') => void
  hasActivo: boolean
  onOpenConfiguraciones: () => void
  onCerrar: () => void
}

/** Breadcrumb + PageHeader de ForecastListPage — extraído aparte para mantener la página bajo el
 * límite de líneas del linter. */
export function ForecastListPageHeader({ tab, onTabChange, hasActivo, onOpenConfiguraciones, onCerrar }: ForecastListPageHeaderProps) {
  return (
    <>
      <Breadcrumb items={[...MIGAS.enCurso, { label: 'Forecast' }]} />
      <PageHeader
        title="Forecast"
        subtitle="Gestión de ejercicios de proyección del plan"
        action={<ForecastListHeaderActions tab={tab} onTabChange={onTabChange} hasActivo={hasActivo} onOpenConfiguraciones={onOpenConfiguraciones} onCerrar={onCerrar} />}
      />
    </>
  )
}
