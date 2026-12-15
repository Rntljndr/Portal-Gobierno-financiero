import { Icon, Button, ReporteTabs } from '@/shared/ui'
import { countryTabs } from '@/data/reporteria'

interface CountryTabsProps {
  active: string
  onChange: (tab: string) => void
  showConsolidado?: boolean
  onColumnasClick?: () => void
}

/** Pestañas de "Explorar en detalle": el patrón de pestañas de todas las tablas de reportes (ReporteTabs). */
export function CountryTabs({ active, onChange, showConsolidado, onColumnasClick }: CountryTabsProps) {
  const tabs = [...(showConsolidado ? ['Consolidado'] : []), ...countryTabs, 'Tablón']
  return (
    <ReporteTabs
      className="mx-8 mb-4"
      value={active}
      onChange={onChange}
      options={tabs.map((t) => ({ value: t, label: t }))}
      extra={
        active === 'Tablón' && (
          <Button variant="outline" size="sm" onClick={onColumnasClick}>
            <Icon name="eye" size={14} color="var(--color-primary)" /> Columnas
          </Button>
        )
      }
    />
  )
}
