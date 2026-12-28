import { EmptyState } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'
import type { ProyectoReporte } from '../../lib/proyectos-datos'
import type { Fuente } from '../../lib/reportes-data'
import { CATALOGO, detalleBloque, type Bloque } from '../../lib/bloques'
import { FILA, GAP } from '../../lib/grilla'
import { serieDe } from '../../lib/series'
import { useGrilla } from '../../lib/use-grilla'
import { BloqueContenido } from './bloque-contenido'
import { BloqueEditable } from './bloque-editable'

interface LienzoProps {
  bloques: Bloque[]
  lista: ProyectoReporte[]
  fuente: Fuente
  /** Si viene, el lienzo está en edición y cada cambio pasa por aquí. */
  onCambiar?: (bloques: Bloque[]) => void
}

/** La grilla libre del reporte (4 columnas, filas de 10 px). En edición los bloques se mueven en cualquier dirección y
 * se estiran a lo ancho y a lo alto; lo que queda debajo se corre. */
export function LienzoReporte({ bloques, lista, fuente, onCambiar }: LienzoProps) {
  const g = useGrilla(bloques, onCambiar)
  if (lista.length === 0) return <EmptyState icon="search" title="No hay proyectos con estos filtros" text="Cambia el país o la unidad para ver datos." />
  if (bloques.length === 0) return <EmptyState icon="chart" title="El reporte no tiene bloques" text={onCambiar ? 'Agrega bloques o pide una propuesta de diseño a la IA.' : 'Edita el diseño para agregar bloques.'} />

  return (
    <div ref={g.grilla} className={cn('grid grid-cols-4', g.activo && 'select-none')} style={{ gridAutoRows: FILA, columnGap: GAP }}>
      {bloques.map((b) => {
        const c = g.porId.get(b.id)
        if (!c) return null
        const kpis = b.tipo === 'kpis'
        const interior = (
          <div ref={onCambiar ? undefined : g.medir(b.id)} className={kpis && !onCambiar ? '' : 'p-5'}>
            {!kpis && !onCambiar && (
              <>
                <h3 className="pr-2 font-semibold text-primary">{CATALOGO[b.tipo].label}</h3>
                <p className="mt-1 mb-4 text-xs text-muted-foreground">{detalleBloque(b, totalDe(b, lista))}</p>
              </>
            )}
            <BloqueContenido bloque={b} lista={lista} fuente={fuente} />
          </div>
        )
        return (
          <div key={b.id} className="relative min-h-0 min-w-0" style={{ gridColumn: `${c.x + 1} / span ${c.w}`, gridRow: `${c.y + 1} / span ${c.h}` }}>
            <div style={{ height: `calc(100% - ${GAP}px)` }}>
              {onCambiar ? (
                <BloqueEditable bloque={b} grilla={g} onCambiar={(x) => g.cambiarDatos(b.id, x)} onEliminar={() => onCambiar(bloques.filter((y) => y.id !== b.id))}>
                  {interior}
                </BloqueEditable>
              ) : (
                <div className={cn('h-full overflow-auto', !kpis && 'rounded-xl border border-border-table bg-white')}>{interior}</div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

const totalDe = (b: Bloque, lista: ProyectoReporte[]) => (b.tipo === 'tabla' || b.tipo === 'avance' || b.tipo === 'inversion' || b.tipo === 'beneficios' ? lista.length : serieDe(b.tipo, lista, null).puntos.length)
