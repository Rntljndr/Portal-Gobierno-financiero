import { Icon, type IconName } from '@/shared/ui'
import { SidebarNavItem } from './sidebar-nav-item'
import { SidebarTooltip } from './sidebar-tooltip'

const sectionLabel = 'px-[22px] pt-[18px] pb-2.5 text-[10.5px] font-semibold tracking-[0.18em] text-white/45 uppercase'

/** Ciclo de vida del módulo PMO (mismas etiquetas del prototipo). */
const CICLO: { to: string; label: string; icon: IconName }[] = [
  { to: '/proyectos', label: 'Resumen ejecutivo', icon: 'dashboard' },
  { to: '/proyectos/planificacion', label: 'Planificación', icon: 'edit' },
  { to: '/proyectos/cartera-activa', label: 'Cartera Activa', icon: 'ejercicios' },
  { to: '/proyectos/implementados', label: 'Implementados', icon: 'flag' },
]

/** Reportes del módulo: los que arma cada persona y la biblioteca de los publicados por el equipo. */
const REPORTES: { to: string; label: string; icon: IconName }[] = [{ to: '/proyectos/reportes-a-medida', label: 'Reportes a medida', icon: 'chart' }]

/** Accesos al sitio PMO actual (se abren en otra pestaña). */
const ECOSISTEMA: { href: string; label: string; icon: IconName }[] = [
  { href: 'https://pmo-prd.cencosud.net/CentralAprobaciones', label: 'Mis Aprobaciones', icon: 'check' },
  { href: 'https://pmo-prd.cencosud.net/Reportes', label: 'Reportes', icon: 'chart' },
  { href: 'https://pmo-prd.cencosud.net/CentroApoyo', label: 'Centro de apoyo', icon: 'info' },
]

function activo(pathname: string, to: string) {
  return to === '/proyectos' ? pathname === '/proyectos' || pathname === '/proyectos/' : pathname.startsWith(to)
}

export function SidebarProyectos({ collapsed, pathname }: { collapsed: boolean; pathname: string }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto pb-2">
      {!collapsed && <div className={sectionLabel}>Ciclo de vida</div>}
      {CICLO.map((i) => (
        <SidebarNavItem key={i.to} to={i.to} icon={i.icon} label={i.label} active={activo(pathname, i.to)} collapsed={collapsed} />
      ))}
      {collapsed ? <div className="mx-3 my-2 border-t border-white/12" /> : <div className={sectionLabel}>Reportes</div>}
      {REPORTES.map((i) => (
        <SidebarNavItem key={i.to} to={i.to} icon={i.icon} label={i.label} active={activo(pathname, i.to)} collapsed={collapsed} />
      ))}
      {collapsed ? <div className="mx-3 my-2 border-t border-white/12" /> : <div className={sectionLabel}>Ecosistema PMO</div>}
      {ECOSISTEMA.map((i) => (
        <a
          key={i.href}
          href={i.href}
          target="_blank"
          rel="noreferrer"
          title="Se abre en otra pestaña"
          className={
            collapsed
              ? 'group relative mx-1.5 my-0.5 flex justify-center rounded-[10px] py-2.5 text-white/78 hover:bg-white/8'
              : 'my-0.5 mx-3 flex items-center gap-3 rounded-[10px] px-3.5 py-2.5 text-[13px] font-medium text-white/78 hover:bg-white/8 hover:text-white'
          }
        >
          <Icon name={i.icon} size={16} color="rgba(255,255,255,0.78)" />
          {!collapsed && <span className="flex-1">{i.label}</span>}
          {!collapsed && <span className="text-[11px] text-white/50">↗</span>}
          {collapsed && <SidebarTooltip label={i.label} />}
        </a>
      ))}
      {!collapsed && (
        <>
          <div className="px-[22px] pt-1.5 text-[10.5px] text-white/45">Accesos al sitio actual</div>
          <div className="mx-4 mt-auto mb-2 rounded-xl border border-white/15 p-3.5">
            <div className="text-xs font-semibold text-white">El avance no es el resultado</div>
            <div className="mt-1.5 text-[11px] leading-relaxed text-white/70">Consulta entregables, implementación y métricas por separado en la ficha.</div>
          </div>
        </>
      )}
    </div>
  )
}
