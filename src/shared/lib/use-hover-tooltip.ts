import { useState, type MouseEvent } from 'react'
import type { TooltipDatos } from '@/shared/ui/hover-tooltip'

export interface TooltipEstado {
  x: number
  y: number
  datos: TooltipDatos
}

/** Estado del tooltip de un gráfico: `en(datos)` da los eventos para la marca (barra, punto o franja del mes, en HTML
 * o SVG) y `tip` es lo que se pinta con <HoverTooltip {...tip} /> mientras el cursor está encima. */
export function useHoverTooltip() {
  const [tip, setTip] = useState<TooltipEstado | null>(null)
  const en = (datos: TooltipDatos) => ({
    onMouseEnter: (e: MouseEvent) => setTip({ x: e.clientX, y: e.clientY, datos }),
    onMouseMove: (e: MouseEvent) => setTip({ x: e.clientX, y: e.clientY, datos }),
    onMouseLeave: () => setTip(null),
  })
  return { tip, en }
}

/** Variación para una fila del tooltip: tono por signo (+ sube, − baja). */
export const tonoDe = (n: number) => (n > 0 ? ('sube' as const) : n < 0 ? ('baja' as const) : undefined)
