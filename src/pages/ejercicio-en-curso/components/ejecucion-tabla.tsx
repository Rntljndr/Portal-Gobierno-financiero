import { EmptyState } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'
import { formatNumber } from '@/shared/lib/format'
import type { Servicio } from '@/data/services'
import { anioCerrado, ejecucionDe, rotulos } from '../lib/ejecucion'
import { AccionesLinea } from './acciones-linea'

const th = 'p-[12px_14px] text-left text-[10.5px] font-bold tracking-[0.05em] text-muted-foreground uppercase whitespace-nowrap bg-[#FAFBFE]'
const td = 'p-[13px_14px] align-middle text-[12.5px] text-foreground border-b border-border'
const tono = (n: number) => (n > 0 ? 'text-destructive' : n < 0 ? 'text-success' : 'text-muted-foreground')

function Monto({ moneda, valor, className }: { moneda: string; valor: number; className?: string }) {
  return (
    <td className={cn(td, 'text-right font-bold whitespace-nowrap tabular-nums', className)}>
      <span className="mr-1 text-[10px] font-semibold text-muted-foreground">{moneda}</span>
      {formatNumber(Math.round(valor))}
    </td>
  )
}

function Desvio({ moneda, desv, pct }: { moneda: string; desv: number; pct: number }) {
  return (
    <>
      <td className={cn(td, 'text-right font-bold whitespace-nowrap tabular-nums', tono(desv))}>
        {`${desv > 0 ? '+' : desv < 0 ? '−' : ''}${moneda} ${formatNumber(Math.round(Math.abs(desv)))}`}
      </td>
      <td className={cn(td, 'text-right font-bold tabular-nums', tono(desv))}>{`${pct > 0 ? '+' : pct < 0 ? '−' : ''}${Math.abs(pct).toFixed(1)}%`}</td>
    </>
  )
}

const Cabecera = ({ real, plan }: { real: string; plan: string }) => (
  <>
    <th className={cn(th, 'text-right')}>{real}</th>
    <th className={cn(th, 'text-right')}>{plan}</th>
    <th className={cn(th, 'text-right')}>Var. $</th>
    <th className={cn(th, 'text-right')}>Var. %</th>
  </>
)

/** Líneas del ejercicio (mismo patrón que la tabla de Mis líneas), con las mismas cifras y acciones que las
 * tarjetas: en curso, real acumulado vs plan acumulado y proyectado anual vs plan anual; cerrado, real vs plan anual. */
export function EjecucionTabla({ items }: { items: Servicio[] }) {
  const cerrado = anioCerrado()
  const r = rotulos()
  if (items.length === 0) {
    return (
      <div className="mx-8 mb-6">
        <EmptyState icon="search" title="Sin resultados" text="Ajusta los filtros o elige otro estado." />
      </div>
    )
  }
  return (
    <div className="mx-8 mb-6 overflow-x-auto rounded-2xl border border-border bg-white">
      <table className="w-full min-w-[1280px] border-collapse">
        <thead>
          <tr>
            <th className={th}>Servicio</th>
            <th className={th}>Equipo</th>
            {cerrado ? <Cabecera real={r.real} plan={r.plan} /> : <><Cabecera real={r.real} plan={r.planAcum} /><Cabecera real={r.forecast} plan={r.plan} /></>}
            <th className={th} />
          </tr>
        </thead>
        <tbody>
          {items.map((s) => {
            const x = ejecucionDe(s)
            return (
              <tr key={s.id} className="hover:bg-surface-hover">
                <td className={cn(td, 'min-w-[260px] max-w-[320px]')}>
                  <div className="mb-1 text-[11px] font-semibold text-primary tabular-nums">
                    {s.pep} <span className="text-muted-foreground">•</span> {s.pais}
                  </div>
                  <div className="font-bold text-foreground">{s.nombre}</div>
                </td>
                <td className={td}>{s.equipo}</td>
                <Monto moneda={s.moneda} valor={x.real} className="text-primary" />
                {!cerrado && (
                  <>
                    <Monto moneda={s.moneda} valor={x.planAcum} />
                    <Desvio moneda={s.moneda} desv={x.desvAcum} pct={x.desvAcumPct} />
                    <Monto moneda={s.moneda} valor={x.forecast} className="text-primary" />
                  </>
                )}
                <Monto moneda={s.moneda} valor={x.plan} />
                <Desvio moneda={s.moneda} desv={x.desv} pct={x.desvPct} />
                <td className={td}>
                  <div className="flex flex-col items-start gap-0.5">
                    <AccionesLinea s={s} />
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
