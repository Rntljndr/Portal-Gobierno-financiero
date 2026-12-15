import { Icon } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'
import { SidebarLogo } from './sidebar-logo'

interface SidebarHeaderProps {
  collapsed: boolean
  onToggle: () => void
}

export function SidebarHeader({ collapsed, onToggle }: SidebarHeaderProps) {
  return (
    <div
      className={cn(
        'flex shrink-0 items-center gap-3 border-b border-sidebar-border p-[22px_22px_16px]',
        collapsed && 'flex-col justify-center gap-2 p-[14px_0]',
      )}
    >
      <SidebarLogo />
      {!collapsed && (
        <div className="flex h-10 flex-col justify-center">
          <div className="text-[9px] leading-[11px] font-semibold tracking-[0.16em] text-white/55">PORTAL</div>
          <div className="text-[13px] leading-[14.5px] font-bold tracking-tight text-white">
            Gobierno
            <br />
            Financiero Tech
          </div>
        </div>
      )}
      <button
        type="button"
        onClick={onToggle}
        title={collapsed ? 'Expandir menú' : 'Colapsar menú'}
        className={cn(
          'flex size-[26px] shrink-0 items-center justify-center rounded-md border border-white/18 bg-white/10 hover:bg-white/18',
          !collapsed && 'ml-auto',
        )}
      >
        <Icon name={collapsed ? 'chevron_right' : 'chevron_left'} size={14} color="rgba(255,255,255,0.80)" />
      </button>
    </div>
  )
}
