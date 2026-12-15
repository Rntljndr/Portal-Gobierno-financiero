import type { ReactNode } from 'react'
import type { V3Linea } from '@/data/gasto-it-v3'
import { useReporte } from '../../lib/contexto'
import { esCerrado, fmtMonto, fmtPct, medir, pesoVenta, type Moneda, FCST_CIERRE } from '../../lib'
import { Variacion } from '../base/variacion'

interface TarjetaAlcanceProps {
  titulo: string
  flag?: string
  lineas: V3Linea[]
  /** Moneda de la tarjeta (por defecto, la del reporte; en Destino ML con todos los países, la de cada país). */
  moneda?: Moneda
  onClick?: () => void
  /** Tarjeta elegida (borde de acento). */
  activa?: boolean
}

/** Tarjeta de un país, división o bandera: el valor principal con su % de los ingresos al lado, y tres datos
 * (variación contra el plan, contra el último forecast y contra el año anterior), como las tarjetas de período. */
export function TarjetaAlcance({ titulo, flag, lineas, moneda, onClick, activa }: TarjetaAlcanceProps) {
  const ctx = useReporte()
  const mon = moneda ?? ctx.moneda
  const m = medir(lineas, ctx.periodo)
  const contenido = (
    <>
      <div className="flex items-center gap-2 text-sm font-medium text-foreground">
        {flag && <span className="text-xl leading-none">{flag}</span>}
        {titulo}
        {moneda && <span className="ml-auto text-label text-muted-foreground">{mon.code}</span>}
      </div>
      {/* % de ingresos a la derecha del valor, en la misma línea. */}
      <div className="flex flex-wrap items-baseline gap-x-2">
        <span className="text-xl leading-tight font-valor whitespace-nowrap text-foreground tabular-nums">{fmtMonto(m.valor, mon)}</span>
        <span className="text-label whitespace-nowrap text-muted-foreground tabular-nums">{fmtPct(pesoVenta(lineas, ctx.periodo).real, false, 2)} de los ingresos</span>
      </div>
      <div className="flex flex-col gap-1">
        <Dato label="Var. vs plan">
          <Variacion monto={m.desv} pct={m.desvPct} moneda={mon} />
        </Dato>
        {!esCerrado() && (
          <Dato label={`Var. vs ${FCST_CIERRE}`}>
            <Variacion monto={m.desvFc} pct={m.desvFcPct} moneda={mon} />
          </Dato>
        )}
        <Dato label="Var. vs año anterior">
          <Variacion pct={m.varPct} moneda={mon} />
        </Dato>
      </div>
    </>
  )
  const clase = 'flex flex-col gap-2 rounded-xl border bg-white px-4 py-3 text-left'
  return onClick ? (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={activa}
      className={`${clase} ${activa ? 'border-primary ring-1 ring-primary' : 'border-border-table hover:border-border-strong'}`}
    >
      {contenido}
    </button>
  ) : (
    <div className={`${clase} border-border-table`}>{contenido}</div>
  )
}

function Dato({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2 text-label">
      <span className="text-cs-gris-oscuro">{label}</span>
      {children}
    </div>
  )
}
