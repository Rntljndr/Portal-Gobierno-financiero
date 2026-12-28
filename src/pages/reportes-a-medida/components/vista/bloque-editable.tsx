import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/utils'
import { CATALOGO, type Bloque } from '../../lib/bloques'
import type { Modo, useGrilla } from '../../lib/use-grilla'
import { BarraBloque } from './barra-bloque'

interface BloqueEditableProps {
  bloque: Bloque
  grilla: ReturnType<typeof useGrilla>
  children: ReactNode
  onCambiar: (cambios: Partial<Bloque>) => void
  onEliminar: () => void
}

/** Un bloque en edición: la barra de arriba (manija ⠿, nombre, forma, cantidad, eliminar), el contenido y tres
 * tiradores para estirar desde el borde derecho, el de abajo o la esquina. */
export function BloqueEditable({ bloque: b, grilla: g, children, onCambiar, onEliminar }: BloqueEditableProps) {
  const d = CATALOGO[b.tipo]
  const activo = g.activo === b.id
  return (
    <div className={cn('relative h-full rounded-xl border-2 border-dashed bg-white', activo ? 'z-20 border-primary shadow-[0_12px_32px_rgba(6,20,148,0.18)]' : 'border-info-line hover:border-primary/60')}>
      <div className="h-full overflow-hidden rounded-[10px]">
        <div ref={g.medir(b.id)}>
          <BarraBloque bloque={b} grilla={g} onCambiar={onCambiar} onEliminar={onEliminar} />
          <div className="pointer-events-none select-none">{children}</div>
        </div>
      </div>
      <Tirador modo="ancho" grilla={g} id={b.id} label={`Ancho de ${d.label}`} className="top-1/2 -right-2 h-12 w-4 -translate-y-1/2 cursor-ew-resize" />
      <Tirador modo="alto" grilla={g} id={b.id} label={`Alto de ${d.label}`} className="-bottom-2 left-1/2 h-4 w-12 -translate-x-1/2 cursor-ns-resize" />
      <Tirador modo="ambos" grilla={g} id={b.id} label={`Ancho y alto de ${d.label}`} className="-right-2 -bottom-2 size-5 cursor-nwse-resize" esquina />
    </div>
  )
}

/** Tirador para estirar. Con el teclado: flechas (izquierda/derecha cambian el ancho; arriba/abajo, el alto). */
function Tirador({ modo, grilla: g, id, label, className, esquina }: { modo: Modo; grilla: ReturnType<typeof useGrilla>; id: string; label: string; className: string; esquina?: boolean }) {
  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuetext={label}
      title="Arrastra para estirar"
      onPointerDown={g.empezar(id, modo)}
      onKeyDown={(e) => g.conTeclado(id, modo, e.key) && e.preventDefault()}
      className={cn('absolute z-10 flex touch-none items-center justify-center rounded-full border border-info-line bg-white shadow-sm hover:border-primary focus-visible:border-primary', esquina && 'rounded-md', className)}
    >
      <span className={cn('rounded-full bg-info-line', modo === 'ancho' ? 'h-6 w-1' : modo === 'alto' ? 'h-1 w-6' : 'size-2')} />
    </div>
  )
}
