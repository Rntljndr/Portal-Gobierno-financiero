import { cn } from '@/shared/lib/utils'

/** Clases compartidas por los adaptadores del módulo PMO. */

/** Del className del prototipo conserva solo lo de layout (márgenes, ancho, visibilidad responsive);
 * el aspecto (borde, radio, padding, tipografía, fondo) lo define el componente del portal. */
export function layoutClasses(className?: string, visual = /^(p[trblxy]?-|border|rounded|text-|bg-|font-|focus|disabled|outline|shadow)/) {
  return (className ?? '')
    .split(/\s+/)
    .filter((c) => c && !visual.test(c.replace(/^(sm|md|lg|xl):/, '')))
    .join(' ')
}

/** Celdas de tabla de Gestión de gastos (Mis servicios / Forecast). */
export const TH = 'p-[12px_14px] text-left text-[10.5px] font-bold tracking-[0.05em] text-muted-foreground uppercase whitespace-nowrap bg-[#FAFBFE] border-b border-border'
export const TD = 'p-[13px_14px] align-middle text-[12.5px] text-foreground border-b border-border'

/** En celdas se conservan alineación, peso y color; se reemplazan padding, tamaño de texto, bordes y fondo. */
export const CELL_VISUAL = /^(p[trblxy]?-|text-(xs|sm|base|\[)|border|bg-|divide)/

/** Pestaña de StatusTabs (Mis servicios): subrayado azul en la activa. */
const TAB = '-mb-px flex items-center gap-2 border-b-2 border-transparent px-3.5 py-2.5 text-[13px] font-semibold text-muted-foreground hover:text-cs-gris-oscuro'
export const tabClass = (active: boolean) => cn(TAB, active && 'border-primary text-primary')

/** Campo de texto de formulario de Gestión de gastos (crear servicio / crear forecast). Úsalo en todo <input> de
 * formularios nuevos: `className={cn(FIELD, 'w-full', error && 'border-destructive')}`. */
export const FIELD =
  'h-10 rounded-lg border border-border bg-white px-3 text-[13px] text-foreground outline-none placeholder:text-muted-foreground hover:border-border-strong focus:border-primary disabled:cursor-not-allowed disabled:bg-surface-disabled disabled:text-text-disabled'

/** Campo de texto de los paneles de filtros (Forecast / Reales / Preliminares). */
export const filterInputClass = 'h-[38px] w-full rounded-[10px] border-[1.5px] border-border bg-white px-3 text-[12.5px] outline-none placeholder:text-muted-foreground focus:border-primary'
