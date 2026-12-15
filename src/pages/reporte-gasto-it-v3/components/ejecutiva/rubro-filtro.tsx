import { cn } from '@/shared/lib/utils'
import { V3_FLAG } from '@/data/gasto-it-v3'
import { useReporte } from '../../lib/contexto'
import { alternarRubro, enGrupo, fmtMonto, fmtPct, GRUPOS_RUBRO, medir, PERIODOS, rubroActivo } from '../../lib'
import { Check } from '../base/check'
import { Seccion } from '../base/seccion'
import { Variacion } from '../base/variacion'

/** Resumen por rubro en tarjetas con casilla: al comenzar se incluyen los tres sin marcar (más liviano); marcar uno
 * o más muestra abajo solo esos, y clic en uno marcado lo desmarca. Sin totalizador: las tarjetas de período ya
 * muestran la suma de lo elegido. */
export function RubroFiltro({ defaultOpen }: { defaultOpen: boolean }) {
  const { lineas, moneda, periodo, rubros, setRubros, alcance } = useReporte()
  const total = medir(lineas, periodo).valor
  const per = PERIODOS.find((p) => p.value === periodo)!
  const ambito = alcance.pais === 'todos' ? 'Todos los países' : `${V3_FLAG[alcance.pais]} ${alcance.pais}`

  return (
    <Seccion
      titulo={`Resumen por rubro · ${ambito}`}
      subtitulo={`${per.label} · ${rubros.length ? 'todo lo de abajo muestra solo lo marcado; clic de nuevo para desmarcar.' : 'se incluyen los tres; marca uno o más para ver solo esos.'}`}
      defaultOpen={defaultOpen}
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3" role="group" aria-label="Rubro">
        {GRUPOS_RUBRO.map((g) => {
          const m = medir(
            lineas.filter((l) => enGrupo(g.id, l)),
            periodo,
          )
          const activo = rubroActivo(rubros, g.id)
          // Las no marcadas no cambian de aspecto: solo la marcada lleva borde y casilla de acento.
          return (
            <button
              key={g.id}
              type="button"
              role="checkbox"
              aria-checked={activo}
              onClick={() => setRubros(alternarRubro(rubros, g.id))}
              title={activo ? `Desmarcar ${g.label}` : `Ver ${rubros.length ? 'también ' : 'solo '}${g.label}`}
              className={cn(
                'flex flex-col gap-1.5 rounded-xl border px-4 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                activo ? 'border-primary bg-white ring-1 ring-primary' : 'border-border-table bg-white hover:border-border-strong',
              )}
            >
              {/* Título y monto en la misma línea: la tarjeta queda en dos líneas. */}
              <div className="flex items-center gap-2">
                <Check activo={activo} />
                <span className={cn('text-sm', activo ? 'font-medium text-primary' : 'text-foreground')}>{g.label}</span>
                <span className={cn('ml-auto text-base font-valor whitespace-nowrap tabular-nums', 'text-foreground')}>
                  {fmtMonto(m.valor, moneda)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 pl-6 text-label" title={`Plan ${fmtMonto(m.plan, moneda)}`}>
                <span className="text-cs-gris-oscuro">
                  Var. vs plan <Variacion monto={m.desv} pct={m.desvPct} moneda={moneda} className="ml-1" />
                </span>
                <span className="whitespace-nowrap text-muted-foreground tabular-nums">{fmtPct(total > 0 ? (m.valor / total) * 100 : 0)} del total</span>
              </div>
            </button>
          )
        })}
      </div>
    </Seccion>
  )
}
