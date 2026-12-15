import { cn } from '@/shared/lib/utils'
import { useReporte } from '../../lib/contexto'
import { alternarRubro, claseSigno, enGrupo, enGrupos, fmtMonto, fmtPct, GRUPOS_RUBRO, medir, PERIODOS, type GrupoRubro } from '../../lib'
import { Check } from '../base/check'
import { useAvisarVisible } from '../../lib/use-avisar-visible'
import { EstadoChip } from '../base/estado-chip'
import { Seccion } from '../base/seccion'
import { REGLAS_RUBRO } from '../../lib/flags'
import { RubroFiltro } from './rubro-filtro'
import { V3_FLAG } from '@/data/gasto-it-v3'

/** Resumen por rubro (como el del Reporte Tecnología, sin el total que ya está arriba): Servicios, Nómina
 * y Amortización. Clic en una tarjeta = filtra todo lo que está abajo por ese rubro; clic de nuevo, lo quita. */
export function RubroTiles({ defaultOpen }: { defaultOpen: boolean }) {
  // Primer entregable: sin reglas de rubro ni totalizador (lib/flags.ts); el rubro es un filtro simple.
  return REGLAS_RUBRO ? <RubroTilesConReglas defaultOpen={defaultOpen} /> : <RubroFiltro defaultOpen={defaultOpen} />
}

function RubroTilesConReglas({ defaultOpen }: { defaultOpen: boolean }) {
  const { lineas, moneda, periodo, rubros, setRubros, alcance, marcarRubroVisible } = useReporte()
  // Al pasar las tarjetas, el rubro queda fijo en la barra (como el período).
  const ref = useAvisarVisible<HTMLDivElement>(marcarRubroVisible, 230)
  const total = medir(lineas, periodo).valor
  const per = PERIODOS.find((p) => p.value === periodo)!
  // Servicios y Nómina se pueden elegir solos o juntos (lo que impacta el EBITDA); Amortización es una selección única.
  const elegir = (id: GrupoRubro) => setRubros(alternarRubro(rubros, id))
  const juntos = rubros.length > 1 ? lineas.filter((l) => enGrupos(rubros, l)) : null
  const mj = juntos ? medir(juntos, periodo) : null

  return (
    <Seccion
      titulo={alcance.pais === 'todos' ? 'Resumen por rubro · Todos los países' : `Resumen por rubro · ${V3_FLAG[alcance.pais]} ${alcance.pais}`}
      subtitulo={`${per.label} · elige Servicios y/o Nómina (juntos se ven en conjunto) o Amortización; todo lo de abajo muestra solo lo elegido.`}
      defaultOpen={defaultOpen}
    >
      <div ref={ref} className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {GRUPOS_RUBRO.map((g) => {
          const ls = lineas.filter((l) => enGrupo(g.id, l))
          const m = medir(ls, periodo)
          const activo = rubros.includes(g.id)
          return (
            <button
              key={g.id}
              type="button"
              role="checkbox"
              aria-checked={activo}
              onClick={() => elegir(g.id)}
              className={cn(
                'flex flex-col gap-2 rounded-xl border p-4 text-left transition-colors',
                activo ? 'border-primary bg-surface-hover' : 'border-border-table bg-white hover:border-border-strong',
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2">
                  {/* Check en los tres (Handoff, 2-nov). Servicios y Nómina se combinan; Amortización va sola. */}
                  <Check activo={activo} />
                  <span className="text-xxs font-bold tracking-wider text-muted-foreground uppercase">{g.label}</span>
                </span>
                <span className="text-xs text-muted-foreground">{ls.length} líneas</span>
              </div>
              <div className="text-2xl font-bold tracking-tight text-foreground tabular-nums">{fmtMonto(m.valor, moneda)}</div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <EstadoChip pct={m.desvPct} />
                <span>vs plan {fmtMonto(m.plan, moneda)}</span>
                <span>· {fmtPct(total > 0 ? (m.valor / total) * 100 : 0)} del total</span>
              </div>
            </button>
          )
        })}
      </div>
      {mj && (
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-primary bg-info-surface px-4 py-3">
          <span className="text-xxs font-bold tracking-wider text-primary uppercase">{GRUPOS_RUBRO.filter((g) => rubros.includes(g.id)).map((g) => g.label).join(' + ')} · en conjunto</span>
          <span className="text-xl font-bold text-foreground tabular-nums">{fmtMonto(mj.valor, moneda)}</span>
          <span className="flex items-center gap-2 text-xs text-muted-foreground">
            <EstadoChip pct={mj.desvPct} />
            vs plan {fmtMonto(mj.plan, moneda)}
            <span className={claseSigno(mj.desvPct)}>{fmtMonto(mj.desv, moneda, true)}</span>· {fmtPct(total > 0 ? (mj.valor / total) * 100 : 0)} del total
          </span>
        </div>
      )}
    </Seccion>
  )
}
