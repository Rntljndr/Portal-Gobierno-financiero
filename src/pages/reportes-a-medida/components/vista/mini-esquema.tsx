import { cn } from '@/shared/lib/utils'
import { CATALOGO, NOMBRE_FORMA, type Bloque, type Forma } from '../../lib/bloques'

const DIBUJO: Record<Forma, string> = { tarjetas: '▭▭▭', texto: '≡', progreso: '▬▬', barras: '▇▅▃', dona: '◔', tabla: '☷', lineas: '⟋' }

/** Vista previa del diseño: cada bloque como una caja con su nombre, su forma y su ancho real en la grilla. */
export function MiniEsquema({ bloques, className }: { bloques: Bloque[]; className?: string }) {
  return (
    <div className={cn('grid grid-cols-4 gap-1.5 rounded-xl border border-border bg-surface-elevated p-2', className)} aria-label="Vista previa del diseño">
      {bloques.map((b) => (
        <div key={b.id} className="min-w-0 rounded-md border border-info-line bg-white px-2 py-1.5" style={{ gridColumn: `span ${b.ancho} / span ${b.ancho}` }}>
          <div className="flex items-center gap-1.5">
            <span className="shrink-0 text-[11px] text-primary" aria-hidden>{DIBUJO[b.forma]}</span>
            <span className="min-w-0 truncate text-[10.5px] font-semibold text-foreground">{CATALOGO[b.tipo].label}</span>
          </div>
          <div className="truncate text-[10px] text-muted-foreground">
            {NOMBRE_FORMA[b.forma]}
            {b.limite && CATALOGO[b.tipo].limites && b.tipo !== 'kpis' && b.tipo !== 'conclusiones' ? ` · Top ${b.limite}` : ''}
          </div>
        </div>
      ))}
    </div>
  )
}
