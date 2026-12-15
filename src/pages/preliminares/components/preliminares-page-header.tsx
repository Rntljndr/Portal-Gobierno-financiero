import { Badge, Button, Icon, SegmentedTabs } from '@/shared/ui'
import { useRole } from '@/shared/context/use-role'
import { CierreIndicator } from './cierre-indicator'

interface PreliminaresPageHeaderProps {
  tab: 'n4' | 'n7'
  onTabChange: (t: 'n4' | 'n7') => void
  mesAbierto: string
  /** Cierre Contable (Control de Gestión), a la derecha de Preliminares N4 / N7. */
  onCierreContable?: () => void
}

export function PreliminaresPageHeader({ tab, onTabChange, mesAbierto, onCierreContable }: PreliminaresPageHeaderProps) {
  const { role } = useRole()
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 p-[10px_32px_18px]">
      <div>
        <div className="flex items-center gap-2.5">
          <span className="text-[26px] leading-tight font-bold tracking-tight text-primary">Preliminares</span>
          <Badge variant="primary">{mesAbierto}</Badge>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2.5">
        <CierreIndicator mesAbierto={mesAbierto} />
        <div className="flex items-center gap-2.5">
          <span className="text-[10px] font-bold tracking-[0.1em] text-primary/70 uppercase">Ver</span>
          <SegmentedTabs
            value={tab}
            onChange={onTabChange}
            options={[
              { value: 'n4', label: 'Preliminares N4' },
              { value: 'n7', label: 'Preliminares N7' },
            ]}
          />
          {role === 'cdg' && onCierreContable && (
            <Button variant="primary" size="sm" onClick={onCierreContable} className="bg-[#B42318] hover:bg-[#941d15]">
              <Icon name="lock" size={12} color="#fff" /> Cierre Contable
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
