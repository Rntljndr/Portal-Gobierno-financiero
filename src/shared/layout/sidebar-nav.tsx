import { useLocation } from 'react-router'
import { SidebarNavItem } from './sidebar-nav-item'
import { SidebarGastosTree } from './sidebar-gastos-tree'
import { REPORTES_GRUPOS } from './sidebar-gastos-group'
import { SidebarAdminItems } from './sidebar-admin-items'
import { getActiveTopTab } from './top-tabs'
import { SidebarProyectos } from './sidebar-proyectos'

const sectionLabel = 'px-[22px] pt-[18px] pb-2.5 text-[10.5px] font-semibold tracking-[0.18em] text-white/45 uppercase'

interface SidebarNavProps {
  collapsed: boolean
}

export function SidebarNav({ collapsed }: SidebarNavProps) {
  const { pathname, search } = useLocation()
  const tab = getActiveTopTab(pathname)

  if (tab === 'admin') {
    return (
      <div className="min-h-0 flex-1 overflow-y-auto pb-2">
        <SidebarNavItem to="/administracion" icon="home" label="Administración" active={pathname === '/administracion'} collapsed={collapsed} />
        {!collapsed && <div className={sectionLabel}>ADMINISTRACIÓN</div>}
        <SidebarAdminItems collapsed={collapsed} currentPath={pathname} />
      </div>
    )
  }

  if (tab === 'proyectos') return <SidebarProyectos collapsed={collapsed} pathname={pathname} />

  if (tab === 'solicitudes') {
    return (
      <div className="min-h-0 flex-1 overflow-y-auto pb-2">
        {!collapsed && (
          <div className="px-5 pt-8 pb-4 text-center text-[12px] leading-relaxed text-white/40">
            Solicitudes
            <br />
            Próximamente disponible.
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="min-h-0 flex-1 overflow-y-auto pb-2">
      <SidebarNavItem to="/" icon="home" label="Inicio" active={pathname === '/'} collapsed={collapsed} />
      <Seccion titulo="Gestión de gastos" collapsed={collapsed} />
      <SidebarGastosTree collapsed={collapsed} currentPath={pathname} />
      <Seccion titulo="Reportes" collapsed={collapsed} />
      <SidebarAdminItems collapsed={collapsed} currentPath={`${pathname}${search}`} groups={REPORTES_GRUPOS} />
    </div>
  )
}

/** Rótulo de sección; con el sidebar colapsado a íconos, una línea divisoria. */
function Seccion({ titulo, collapsed }: { titulo: string; collapsed: boolean }) {
  return collapsed ? <div className="mx-3 my-2 border-t border-white/12" /> : <div className={sectionLabel}>{titulo}</div>
}
