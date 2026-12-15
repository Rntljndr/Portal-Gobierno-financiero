import { Badge } from '@/shared/ui'
import { estadoSigno, ESTADO_META, fmtPct } from '../../lib'

/** % con signo + ícono + color por signo: + rojo, − verde, 0 gris (el color nunca va solo). */
export function EstadoChip({ pct, conLabel = false }: { pct: number; conLabel?: boolean }) {
  const m = ESTADO_META[estadoSigno(pct)]
  return (
    <Badge variant={m.badge} className="tabular-nums">
      <span aria-hidden className="text-xxs">
        {m.simbolo}
      </span>
      {fmtPct(pct, true)}
      {conLabel && <span className="font-normal">· {m.label}</span>}
    </Badge>
  )
}

/** Texto de monto/porcentaje coloreado por el signo de `pct`, con su símbolo. */
export function EstadoTexto({ pct, children }: { pct: number; children: React.ReactNode }) {
  const m = ESTADO_META[estadoSigno(pct)]
  return (
    <span className={`font-bold tabular-nums ${m.texto}`}>
      <span aria-hidden className="mr-1 text-xxs">
        {m.simbolo}
      </span>
      {children}
    </span>
  )
}

/** Diferencia en puntos porcentuales como chip ("▲ +0,02 pp"): rojo si sube, verde si baja, gris solo en 0. */
export function PpChip({ pp }: { pp: number }) {
  const v = Math.abs(pp) < 0.005 ? 0 : pp
  const m = ESTADO_META[estadoSigno(v === 0 ? 0 : v > 0 ? 99 : -99)]
  const txt = `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toLocaleString('es-CL', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} pp`
  return (
    <Badge variant={m.badge} className="tabular-nums">
      <span aria-hidden className="text-xxs">
        {m.simbolo}
      </span>
      {txt}
    </Badge>
  )
}
