import { EmptyState } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'
import { formatNumber } from '@/shared/lib/format'
import type { Servicio } from '@/data/services'
import { anioCerrado, ejecucionDe, rotulos } from '../lib/ejecucion'
import { AccionesLinea } from './acciones-linea'

const tono = (n: number) => (n > 0 ? 'text-destructive' : n < 0 ? 'text-success' : 'text-muted-foreground')
const firmado = (n: number, moneda: string) => `${n > 0 ? '+' : n < 0 ? '−' : ''}${moneda} ${formatNumber(Math.round(Math.abs(n)))}`

function Fila({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className="flex items-baseline justify-between">
      <span>{label}</span>
      <b className={cn('text-[12.5px] font-bold tabular-nums text-foreground', className)}>{children}</b>
    </div>
  )
}

/** Tarjeta de una línea (mismo diseño que la de Mis líneas). En curso: real acumulado vs plan acumulado y
 * proyectado anual vs plan anual, cada uno con su desvío. Cerrado: real anual vs plan anual. */
function EjecucionCard({ s }: { s: Servicio }) {
  const x = ejecucionDe(s)
  return (
    <div className="flex flex-col rounded-2xl border border-border bg-white p-4 transition-all hover:-translate-y-px hover:border-cs-azul hover:shadow-[0_8px_20px_rgba(6,20,148,0.08)]">
      <div className="mb-2.5 min-w-0">
        <div className="mb-1 flex items-center text-[11px] font-bold tracking-[0.04em] text-primary tabular-nums">
          {s.pep}
          <span className="mx-2.5 text-muted-foreground">•</span>
          {s.pais}
        </div>
        <div className="line-clamp-2 text-[13.5px] leading-snug font-bold tracking-tight text-foreground">{s.nombre}</div>
        <div className="mt-0.5 text-[11.5px] text-muted-foreground">
          {s.gerenciaPadre} <span className="text-slate-300">•</span> {s.gerencia} <span className="text-slate-300">•</span> {s.equipo}
        </div>
      </div>
      <div className="mb-3 flex flex-col gap-1.5 text-xs text-cs-gris-oscuro">
        {anioCerrado() ? (
          <Comparacion s={s} real={[rotulos().real, x.real]} plan={[rotulos().plan, x.plan]} desv={x.desv} pct={x.desvPct} />
        ) : (
          <>
            <Comparacion s={s} real={[rotulos().real, x.real]} plan={[rotulos().planAcum, x.planAcum]} desv={x.desvAcum} pct={x.desvAcumPct} />
            <div className="my-0.5 h-px bg-border" />
            <Comparacion s={s} real={[rotulos().forecast, x.forecast]} plan={[rotulos().plan, x.plan]} desv={x.desv} pct={x.desvPct} />
          </>
        )}
      </div>
      <div className="mt-auto flex items-center justify-end gap-1 border-t border-border pt-2.5">
        <AccionesLinea s={s} />
      </div>
    </div>
  )
}

/** Real contra plan con su desvío ($ y %). */
function Comparacion({ s, real, plan, desv, pct }: { s: Servicio; real: [string, number]; plan: [string, number]; desv: number; pct: number }) {
  return (
    <>
      <Fila label={real[0]} className="text-primary">
        {s.moneda} {formatNumber(Math.round(real[1]))}
      </Fila>
      <Fila label={plan[0]}>
        {s.moneda} {formatNumber(Math.round(plan[1]))}
      </Fila>
      <Fila label="Variación" className={tono(desv)}>
        {firmado(desv, s.moneda)} · {`${pct > 0 ? '+' : pct < 0 ? '−' : ''}${Math.abs(pct).toFixed(1)}%`}
      </Fila>
    </>
  )
}

export function EjecucionCards({ items }: { items: Servicio[] }) {
  if (items.length === 0) {
    return (
      <div className="mx-8 mb-6">
        <EmptyState icon="search" title="Sin resultados" text="Ajusta los filtros o elige otro estado." />
      </div>
    )
  }
  return (
    <div className="mx-8 mb-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {items.map((s) => (
        <EjecucionCard key={s.id} s={s} />
      ))}
    </div>
  )
}
