import { Icon, Select } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'
import { CATALOGO, NOMBRE_FORMA, type Bloque } from '../../lib/bloques'
import type { useGrilla } from '../../lib/use-grilla'

interface BarraBloqueProps {
  bloque: Bloque
  grilla: ReturnType<typeof useGrilla>
  onCambiar: (cambios: Partial<Bloque>) => void
  onEliminar: () => void
}

/** Barra de arriba de un bloque en edición: manija ⠿ (arrastra en cualquier dirección), nombre, alto automático y
 * eliminar; debajo, la forma y la cantidad de datos. */
export function BarraBloque({ bloque: b, grilla: g, onCambiar, onEliminar }: BarraBloqueProps) {
  const d = CATALOGO[b.tipo]
  const moviendo = g.activo === b.id && g.modoActivo === 'mover'
  return (
    <div className="space-y-2 border-b border-border bg-surface-elevated px-3 py-2">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onPointerDown={g.empezar(b.id, 'mover')}
          onKeyDown={(e) => g.conTeclado(b.id, 'mover', e.key) && e.preventDefault()}
          aria-label={`Mover ${d.label} (arrastra o usa las flechas)`}
          title="Arrastra para mover en cualquier dirección"
          className={cn('grid size-7 shrink-0 touch-none place-items-center rounded-md text-muted-foreground hover:bg-white hover:text-primary', moviendo ? 'cursor-grabbing' : 'cursor-grab')}
        >
          <Manija />
        </button>
        <span className="min-w-0 flex-1 truncate text-xs font-semibold text-primary" title={d.label}>{d.label}</span>
        {b.alto != null && (
          <button type="button" onClick={() => onCambiar({ alto: null })} title="Volver al alto del contenido" aria-label={`Alto automático para ${d.label}`} className="grid size-8 shrink-0 place-items-center rounded-md text-primary hover:bg-white">
            <Icon name="restore" size={14} color="currentColor" />
          </button>
        )}
        <button type="button" onClick={onEliminar} aria-label={`Eliminar ${d.label}`} title="Eliminar bloque" className="grid size-8 shrink-0 place-items-center rounded-md text-destructive hover:bg-destructive-surface">
          <Icon name="trash" size={14} color="currentColor" />
        </button>
      </div>
      {(d.formas.length > 1 || d.limites) && (
        <div className="flex flex-wrap gap-2 pl-9">
          {d.formas.length > 1 && <Select className="h-8 min-w-[120px] flex-1" value={b.forma} onChange={(v) => onCambiar({ forma: v as Bloque['forma'] })} options={d.formas.map((f) => ({ value: f, label: NOMBRE_FORMA[f] }))} aria-label={`Forma de ${d.label}`} />}
          {d.limites && (
            <Select
              className="h-8 min-w-[96px] flex-1"
              value={String(b.limite ?? 'todos')}
              onChange={(v) => onCambiar({ limite: v === 'todos' ? null : Number(v) })}
              options={[...d.limites.map((n) => ({ value: String(n), label: b.tipo === 'kpis' ? `${n} datos` : b.tipo === 'conclusiones' ? `${n} frases` : `Top ${n}` })), ...(b.tipo === 'kpis' || b.tipo === 'conclusiones' ? [] : [{ value: 'todos', label: 'Todos' }])]}
              aria-label={`Cantidad de datos de ${d.label}`}
            />
          )}
        </div>
      )}
    </div>
  )
}

/** Manija ⠿: se toma de aquí para mover el bloque. */
function Manija() {
  return (
    <svg width="12" height="16" viewBox="0 0 12 16" aria-hidden fill="currentColor">
      {[3, 8, 13].flatMap((y) => [<circle key={`a${y}`} cx="3.5" cy={y} r="1.5" />, <circle key={`b${y}`} cx="8.5" cy={y} r="1.5" />])}
    </svg>
  )
}
