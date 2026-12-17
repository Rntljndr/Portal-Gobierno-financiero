import { useEffect, useState } from 'react'
import { cn } from '@/shared/lib/utils'
import { marcarNavegacionMenu } from '@/shared/lib/migas'
import { SidebarHeader } from './sidebar-header'
import { SidebarNav } from './sidebar-nav'

const STORAGE_KEY = 'sidebar-collapsed'

function loadCollapsed(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

export function Sidebar({ forceCollapsed = false }: { forceCollapsed?: boolean }) {
  const [userCollapsed, setCollapsed] = useState(loadCollapsed)
  // Con el agente abierto el sidebar se comprime; al cerrarlo vuelve a la preferencia del usuario.
  const collapsed = userCollapsed || forceCollapsed

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(userCollapsed))
    } catch {
      // localStorage no disponible — la preferencia simplemente no persiste
    }
  }, [userCollapsed])

  return (
    <aside
      onClickCapture={marcarNavegacionMenu}
      className={cn(
        'flex h-full shrink-0 flex-col overflow-hidden text-sidebar-foreground transition-[width,min-width] duration-200 ease-[cubic-bezier(0.4,0,0.2,1)]',
        collapsed ? 'w-14 min-w-14' : 'w-60 min-w-60',
      )}
      style={{ background: 'linear-gradient(180deg, var(--color-sidebar-bg) 0%, var(--color-sidebar-bg-2) 100%)' }}
    >
      <SidebarHeader collapsed={collapsed} onToggle={() => setCollapsed((v) => !v)} />
      <SidebarNav collapsed={collapsed} />
    </aside>
  )
}
