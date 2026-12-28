import { cn } from '@/shared/lib/utils'
import type { Punto, Serie } from '../../lib/series'

/** Colores de gráficos del sistema de diseño: azul, naranjo, verde, violeta y ámbar. */
const PALETA = ['var(--color-primary)', '#F97316', '#10B981', '#8B5CF6', 'var(--color-chart-warning)', '#455B85']
const TONO: Record<NonNullable<Punto['tono']>, string> = { ok: 'var(--color-success)', alerta: 'var(--color-chart-warning)', error: 'var(--color-destructive)' }

/** Barras horizontales. Con un segundo valor, lo dibuja encima en un tono más fuerte (p. ej. gastado sobre aprobado). */
export function Barras({ serie, marcador = false }: { serie: Serie; marcador?: boolean }) {
  const max = Math.max(1, ...serie.puntos.map((p) => Math.max(p.valor, p.valor2 ?? 0)))
  return (
    <div className="space-y-3">
      {serie.puntos.map((p) => (
        <div key={p.label}>
          <div className="mb-1 flex items-baseline justify-between gap-3 text-xs">
            <span className="min-w-0 truncate font-semibold text-foreground">{p.label}</span>
            <span className={cn('shrink-0 tabular-nums', p.tono === 'error' ? 'font-semibold text-destructive' : p.tono === 'alerta' ? 'font-semibold text-warning' : 'text-muted-foreground')}>{p.texto}</span>
          </div>
          <div className="relative h-2.5 overflow-hidden rounded-full bg-chart-track">
            {marcador ? (
              <>
                <div className="h-full rounded-full" style={{ width: `${(p.valor / max) * 100}%`, background: TONO[p.tono ?? 'ok'] }} />
                {p.valor2 !== undefined && <div className="absolute top-0 h-full w-0.5 bg-cs-negro" style={{ left: `${(p.valor2 / max) * 100}%` }} />}
              </>
            ) : (
              <>
                <div className="h-full rounded-full bg-primary/30" style={{ width: `${(p.valor / max) * 100}%` }} />
                {p.valor2 !== undefined && <div className="absolute top-0 left-0 h-full rounded-full bg-primary" style={{ width: `${(p.valor2 / max) * 100}%` }} />}
                {p.valor2 === undefined && <div className="absolute top-0 left-0 h-full rounded-full" style={{ width: `${(p.valor / max) * 100}%`, background: p.tono ? TONO[p.tono] : 'var(--color-primary)' }} />}
              </>
            )}
          </div>
        </div>
      ))}
      {serie.leyenda && <Leyenda items={marcador ? [[serie.leyenda[0], TONO.ok], [serie.leyenda[1], 'var(--color-cs-negro)']] : [[serie.leyenda[0], 'color-mix(in srgb, var(--color-primary) 30%, white)'], [serie.leyenda[1], 'var(--color-primary)']]} />}
    </div>
  )
}

/** Dona con el total al centro. Sirve para partes de un todo (salud, países, unidades). */
export function Dona({ serie, total }: { serie: Serie; total: string }) {
  const suma = serie.puntos.reduce((t, p) => t + p.valor, 0) || 1
  const R = 42
  const C = 2 * Math.PI * R
  let acumulado = 0
  return (
    <div className="flex flex-wrap items-center gap-5">
      <svg viewBox="0 0 120 120" className="size-32 shrink-0 -rotate-90" role="img" aria-label="Distribución">
        <circle cx="60" cy="60" r={R} fill="none" stroke="var(--color-chart-track)" strokeWidth="16" />
        {serie.puntos.map((p, i) => {
          const largo = (p.valor / suma) * C
          const el = <circle key={p.label} cx="60" cy="60" r={R} fill="none" stroke={p.tono ? TONO[p.tono] : PALETA[i % PALETA.length]} strokeWidth="16" strokeDasharray={`${largo} ${C - largo}`} strokeDashoffset={-acumulado} />
          acumulado += largo
          return el
        })}
        <text x="60" y="60" transform="rotate(90 60 60)" textAnchor="middle" dominantBaseline="central" className="fill-primary text-[15px] font-bold">
          {total}
        </text>
      </svg>
      <ul className="min-w-0 max-w-[280px] flex-1 space-y-1.5 text-xs">
        {serie.puntos.map((p, i) => (
          <li key={p.label} className="flex items-center gap-2">
            <span className="size-2.5 shrink-0 rounded-full" style={{ background: p.tono ? TONO[p.tono] : PALETA[i % PALETA.length] }} />
            <span className="min-w-0 flex-1 truncate text-foreground">{p.label}</span>
            <span className="shrink-0 font-semibold text-foreground tabular-nums">{Math.round((p.valor / suma) * 100)} %</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Los mismos datos como tabla compacta. */
export function TablaSerie({ serie, columna }: { serie: Serie; columna: string }) {
  return (
    <table className="w-full text-xs">
      <thead>
        <tr className="border-b border-border text-left text-muted-foreground">
          <th className="py-2 font-medium">Nombre</th>
          <th className="py-2 text-right font-medium">{columna}</th>
        </tr>
      </thead>
      <tbody>
        {serie.puntos.map((p) => (
          <tr key={p.label} className="border-b border-border-table last:border-0">
            <td className="max-w-0 truncate py-2 pr-3 text-foreground">{p.label}</td>
            <td className={cn('py-2 text-right whitespace-nowrap tabular-nums', p.tono === 'error' ? 'text-destructive' : p.tono === 'alerta' ? 'text-warning' : 'text-foreground')}>{p.texto}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/** Dos líneas (real y esperado) mes a mes. */
export function Lineas({ meses }: { meses: { label: string; plan: number; fBase: number }[] }) {
  const W = 360
  const H = 150
  const x = (i: number) => 24 + (i * (W - 36)) / (meses.length - 1)
  const y = (v: number) => H - 22 - (v / 100) * (H - 34)
  const linea = (k: 'plan' | 'fBase') => meses.map((m, i) => `${x(i)},${y(m[k])}`).join(' ')
  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Avance real y esperado por mes" className="overflow-visible">
        {[0, 50, 100].map((v) => (
          <g key={v}>
            <line x1={24} x2={W - 12} y1={y(v)} y2={y(v)} stroke="var(--color-chart-track)" />
            <text x={18} y={y(v) + 3} textAnchor="end" fontSize={8} fill="var(--color-muted-foreground)">{v}%</text>
          </g>
        ))}
        <polyline points={linea('fBase')} fill="none" stroke="var(--color-primary)" strokeOpacity={0.35} strokeWidth={2} strokeDasharray="4 3" />
        <polyline points={linea('plan')} fill="none" stroke="var(--color-primary)" strokeWidth={2.5} />
        {meses.map((m, i) => (
          <text key={m.label} x={x(i)} y={H - 6} textAnchor="middle" fontSize={8} fill="var(--color-muted-foreground)">{m.label}</text>
        ))}
      </svg>
      <Leyenda items={[['Avance real', 'var(--color-primary)'], ['Avance esperado', 'color-mix(in srgb, var(--color-primary) 35%, white)']]} />
    </div>
  )
}

function Leyenda({ items }: { items: [string, string][] }) {
  return (
    <div className="mt-2 flex flex-wrap gap-4 text-xs text-muted-foreground">
      {items.map(([t, c]) => (
        <span key={t} className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full" style={{ background: c }} /> {t}
        </span>
      ))}
    </div>
  )
}
