import { useState } from 'react'
import { Link } from 'react-router'
import { Icon } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'
import { GASTOS_GRUPOS, itemActivo, type GastoGrupo } from './sidebar-gastos-group'
import { SidebarTooltip } from './sidebar-tooltip'
import { useAnioAnteriorGuardado } from '@/shared/lib/anio-anterior'

interface SidebarGastosTreeProps {
  collapsed: boolean
  currentPath: string
}

/** Los ejercicios del menú: planificación, en curso y anteriores. Ejercicios anteriores muestra el año elegido
 * (como 2027 y 2026 en los suyos), para que se sepa de qué año son su forecast y sus reales. */
export function SidebarGastosTree({ collapsed, currentPath }: SidebarGastosTreeProps) {
  const anioAnterior = useAnioAnteriorGuardado()
  return (
    <>
      {GASTOS_GRUPOS.map((g) => (
        <Grupo key={g.to} grupo={g.to === '/ejercicios/anteriores' && anioAnterior ? { ...g, anio: anioAnterior } : g} collapsed={collapsed} currentPath={currentPath} />
      ))}
    </>
  )
}

/** Nivel 1: el nombre abre la pantalla del ejercicio y el chevron despliega sus módulos (nivel 2). Con el
 * sidebar colapsado queda solo el ícono. */
function Grupo({ grupo, collapsed, currentPath }: { grupo: GastoGrupo; collapsed: boolean; currentPath: string }) {
  const [open, setOpen] = useState(true)
  const active = itemActivo(grupo, currentPath)

  return (
    <>
      <div
        className={cn(
          'group relative my-0.5 flex items-center rounded-[10px] text-[13px] font-medium text-white/78 hover:bg-white/8 hover:text-white',
          collapsed ? 'mx-1.5 justify-center px-0 py-2.5' : 'mx-3 gap-2 px-3.5 py-2.5',
          active && 'border border-white/22 bg-sidebar-active font-semibold text-white',
          active && (collapsed ? 'py-[9px]' : 'p-[9px_13px]'),
        )}
      >
        <Link to={grupo.to} className={cn('flex min-w-0 flex-1 items-center gap-3', collapsed && 'justify-center')}>
          <Icon name={grupo.icon} size={16} color={active ? '#fff' : 'rgba(255,255,255,0.78)'} />
          {!collapsed && (
            <>
              <span className="min-w-0 flex-1 leading-tight">{grupo.label}</span>
              {grupo.anio && <span className="shrink-0 rounded-full bg-white/14 px-1.5 py-px text-[9.5px] font-semibold text-white/85">{grupo.anio}</span>}
            </>
          )}
        </Link>
        {!collapsed && grupo.hijos.length > 0 && (
          <button type="button" aria-label={open ? 'Contraer' : 'Desplegar'} aria-expanded={open} onClick={() => setOpen((v) => !v)} className="rounded p-0.5 hover:bg-white/10">
            <Icon name={open ? 'chevron_up' : 'chevron_down'} size={12} color="rgba(255,255,255,0.6)" />
          </button>
        )}
        {collapsed && <SidebarTooltip label={grupo.anio ? `${grupo.label} ${grupo.anio}` : grupo.label} />}
      </div>
      {!collapsed && open && grupo.hijos.length > 0 && (
        <div className="ml-9 flex flex-col gap-0.5 border-l border-white/12 py-0.5 pl-3.5">
          {grupo.hijos.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                'mx-2 my-px rounded-lg px-3 py-1.5 text-[12.5px] leading-tight text-white/70 hover:bg-white/8 hover:text-white',
                itemActivo(item, currentPath) && 'border border-white/22 bg-white/12 py-[6px] font-semibold text-white',
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </>
  )
}
