import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '@/shared/lib/utils'

export interface TooltipFila {
  label: string
  valor: ReactNode
  /** Color de la serie (punto a la izquierda), el mismo del gráfico. */
  color?: string
  /** Variación: + rojo, − verde (texto). */
  tono?: 'sube' | 'baja'
}

export interface TooltipDatos {
  titulo: string
  filas: TooltipFila[]
  /** Nota al pie (p. ej. qué compara la barra). */
  pie?: ReactNode
}

/** Recuadro del tooltip de los gráficos: sigue al cursor (fijo en la ventana, sobre todo) y se da vuelta cerca del
 * borde derecho o inferior. Mismo estilo que el tooltip de los gráficos mensuales (fondo oscuro, texto blanco). */
export function HoverTooltip({ x, y, datos }: { x: number; y: number; datos: TooltipDatos }) {
  const izq = x > window.innerWidth - 300
  const arriba = y > window.innerHeight - 180
  return createPortal(
    <div
      role="tooltip"
      className="pointer-events-none fixed z-[100] min-w-[180px] max-w-[320px] rounded-lg bg-[rgba(30,30,30,0.93)] px-3.5 py-2.5 text-white shadow-[0_6px_24px_rgba(0,0,0,0.38)]"
      style={{ left: x, top: y, transform: `translate(${izq ? 'calc(-100% - 14px)' : '14px'}, ${arriba ? 'calc(-100% - 14px)' : '14px'})` }}
    >
      <div className="mb-1.5 border-b border-white/10 pb-1 text-[13px] font-semibold">{datos.titulo}</div>
      <div className="flex flex-col gap-1">
        {datos.filas.map((f) => (
          <div key={f.label} className="flex items-center justify-between gap-4 text-[11px]">
            <span className="flex items-center gap-1.5 text-[#D0D0D0]">
              {f.color && <span className="inline-block size-2 shrink-0 rounded-full" style={{ background: f.color }} />}
              {f.label}
            </span>
            <span className={cn('font-medium whitespace-nowrap tabular-nums', f.tono === 'sube' && 'text-[#FCA5A5]', f.tono === 'baja' && 'text-[#86EFAC]')}>{f.valor}</span>
          </div>
        ))}
      </div>
      {datos.pie && <div className="mt-1.5 border-t border-white/10 pt-1 text-[10px] text-[#A0A0A0]">{datos.pie}</div>}
    </div>,
    document.body,
  )
}
