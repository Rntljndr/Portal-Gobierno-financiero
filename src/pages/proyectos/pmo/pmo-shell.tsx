/**
 * Estructura de página del módulo PMO, igual a la de Gestión de gastos: Breadcrumb, PageHeader (título,
 * bajada y acciones), pestañas del ciclo de vida con contador (StatusTabs), contenido y VolverBar al pie.
 */
import type { ReactNode } from 'react'
import { NavLink, useNavigate } from 'react-router'
import { Badge, Breadcrumb, Button, Icon, PageHeader, VolverBar } from '@/shared/ui'
import { marcarNavegacionMenu, type Miga } from '@/shared/lib/migas'
import { tabClass } from './pmo-classes'
import { TabCount } from './pmo-filters'

interface PmoShellProps {
  title: string
  subtitle?: ReactNode
  titleAddon?: ReactNode
  /** Migas intermedias entre "Gestión de Proyectos" y la pantalla (p. ej. Cartera Activa en un detalle). */
  crumbs?: Miga[]
  /** Pestañas del ciclo de vida; vacío para no mostrarlas (Planificación ya se navega desde el menú lateral). */
  tabs: { to: string; label: string; count?: number }[]
  /** Etiqueta de prototipo; se omite en la ficha de la propuesta. */
  demo?: string
  /** Texto de la última miga cuando difiere del título (p. ej. "Ficha de <propuesta>"). */
  crumbLabel?: string
  lifecycleLabel: string
  /** Acciones del encabezado (p. ej. Exportar portafolio). */
  actions?: ReactNode
  onReset?: () => void
  resetLabel?: string
  /** "Volver" al pie, como en los detalles de Gestión de gastos. */
  back?: { label: string; to: string }
  children: ReactNode
}

export function PmoShell({ title, subtitle, titleAddon, crumbs = [], tabs, demo, crumbLabel, lifecycleLabel, actions, onReset, resetLabel, back, children }: PmoShellProps) {
  const navigate = useNavigate()
  return (
    <div className="flex min-h-full flex-col">
      <Breadcrumb modulo="/proyectos" items={[{ label: 'Gestión de Proyectos', to: '/proyectos' }, ...crumbs, { label: crumbLabel ?? title }]} />
      <PageHeader
        title={title}
        titleAddon={titleAddon}
        subtitle={subtitle ?? 'PMO · Gestión de proyectos e inversión'}
        action={
          <>
            {demo && <Badge variant="neutral">{demo}</Badge>}
            {onReset && (
              <Button variant="outline" onClick={onReset}>
                <Icon name="restore" size={14} color="currentColor" /> {resetLabel}
              </Button>
            )}
            {actions}
          </>
        }
      />
      {tabs.length > 0 && (
        <nav aria-label={lifecycleLabel} className="mx-8 flex flex-wrap gap-1 border-b border-border" onClickCapture={marcarNavegacionMenu}>
          {tabs.map((t) => (
            <NavLink key={t.to} to={t.to} end={t.to === '/proyectos'} className={({ isActive }) => tabClass(isActive)}>
              {({ isActive }) => (
                <>
                  {t.label}
                  {t.count !== undefined && <TabCount active={isActive}>{t.count}</TabCount>}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      )}
      <main className="w-full max-w-[1600px] flex-1 px-8 pt-6 pb-10">{children}</main>
      {back && <VolverBar label={back.label} onBack={() => navigate(back.to)} />}
    </div>
  )
}
