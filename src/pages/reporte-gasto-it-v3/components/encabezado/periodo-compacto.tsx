import { cn } from '@/shared/lib/utils'
import { useReporte } from '../../lib/contexto'
import { alternarRubro, rubroActivo, enGrupo, fmtMonto, GRUPOS_RUBRO, medir, PERIODOS } from '../../lib'
import { Check } from '../base/check'
import { EstadoChip } from '../base/estado-chip'

/** Versión pequeña de las tarjetas de período, fija bajo los países al bajar: sigue mostrando qué período se está
 * mirando (y su real y desvío) y permite cambiarlo sin volver arriba. */
export function PeriodoCompacto() {
  const { lineasAbajo, moneda, periodo, setPeriodo } = useReporte()
  return (
    <div className="mt-3 grid grid-cols-1 gap-2 md:grid-cols-3" role="radiogroup" aria-label="Período del reporte">
      {PERIODOS.map((p) => {
        const m = medir(lineasAbajo, p.value)
        const activo = p.value === periodo
        return (
          <button
            key={p.value}
            type="button"
            role="radio"
            aria-checked={activo}
            onClick={() => setPeriodo(p.value)}
            className={cn(
              'flex items-center gap-3 rounded-lg border bg-white px-3 py-1.5 text-left transition-colors',
              activo ? 'border-primary bg-surface-hover shadow-m' : 'border-border-table hover:border-border-strong',
            )}
          >
            <span className={cn('flex size-3.5 shrink-0 items-center justify-center rounded-full border-2', activo ? 'border-primary' : 'border-border-strong')} aria-hidden>
              {activo && <span className="size-1.5 rounded-full bg-primary" />}
            </span>
            <span className="min-w-0 flex-1 truncate text-xxs font-bold tracking-wider text-muted-foreground uppercase">{p.label}</span>
            <span className="text-sm font-bold text-foreground tabular-nums">{fmtMonto(m.valor, moneda)}</span>
            <EstadoChip pct={m.desvPct} />
          </button>
        )
      })}
    </div>
  )
}

/** Versión pequeña del "Resumen por rubro", fija en la barra al pasar sus tarjetas, igual que el período: muestra
 * qué rubro se está filtrando (con su monto y desvío) y permite cambiarlo con la misma regla de selección. */
export function RubroCompacto() {
  const { lineas, moneda, periodo, rubros, setRubros } = useReporte()
  return (
    <div className="mt-2 grid grid-cols-1 gap-2 md:grid-cols-3" role="group" aria-label="Rubro del reporte">
      {GRUPOS_RUBRO.map((g) => {
        const m = medir(
          lineas.filter((l) => enGrupo(g.id, l)),
          periodo,
        )
        const activo = rubroActivo(rubros, g.id)
        return (
          <button
            key={g.id}
            type="button"
            aria-pressed={activo}
            onClick={() => setRubros(alternarRubro(rubros, g.id))}
            className={cn(
              'flex items-center gap-3 rounded-lg border bg-white px-3 py-1.5 text-left transition-colors',
              activo ? 'border-primary bg-surface-hover shadow-m' : 'border-border-table hover:border-border-strong',
            )}
          >
            <Check activo={activo} />
            <span className="min-w-0 flex-1 truncate text-xxs font-bold tracking-wider text-muted-foreground uppercase">{g.label}</span>
            <span className="text-sm font-bold text-foreground tabular-nums">{fmtMonto(m.valor, moneda)}</span>
            <EstadoChip pct={m.desvPct} />
          </button>
        )
      })}
    </div>
  )
}
