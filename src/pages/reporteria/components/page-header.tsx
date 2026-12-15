import { Badge, Breadcrumb, ConfiguracionesButton, Icon, PageHeader } from '@/shared/ui'
import { forecastVersions } from '../lib/filter-catalog'
import { useSavedConfigs } from '../lib/use-saved-configs'
import { MIGAS } from '@/shared/lib/migas'

interface ReporteriaHeaderProps {
  forecastVersion: string
  savedConfigsState: ReturnType<typeof useSavedConfigs>
}

export function ReporteriaHeader({ forecastVersion, savedConfigsState }: ReporteriaHeaderProps) {
  const forecastLabel = forecastVersions.find((f) => f.value === forecastVersion)?.label ?? forecastVersion

  return (
    <>
      <Breadcrumb
        items={[...MIGAS.reportePlanificacion, { label: 'Reportería planificación' }]}
      />
      <PageHeader
        title="Reportería planificación 2027"
        subtitle="Plan 2027 por país, PEP y mes"
        action={
          <>
            <Badge variant="primary">
              <Icon name="calendar" size={14} color="currentColor" />
              {forecastLabel}
            </Badge>
            <ConfiguracionesButton
              savedConfigs={savedConfigsState.savedConfigs}
              onLoad={savedConfigsState.onLoad}
              onSave={savedConfigsState.onSave}
              onDelete={savedConfigsState.onDelete}
            />
          </>
        }
      />
    </>
  )
}
