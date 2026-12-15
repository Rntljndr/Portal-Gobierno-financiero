import type { V3Linea } from '@/data/gasto-it-v3'
import { claseSigno, esCerrado, FCST_CIERRE, fmtMonto, fmtPct, medir, pesoVenta, type Moneda, type Periodo } from '../../lib'
import { EstadoChip, PpChip } from './estado-chip'
import { FilaDato } from './tarjeta-seleccion'

interface ResumenFilasProps {
  lineas: V3Linea[]
  periodo: Periodo
  moneda: Moneda
}

/** % del real sobre los ingresos, junto a la cifra principal, con su diferencia contra el plan en puntos
 * porcentuales: pp = (real ÷ ingresos reales) − (plan ÷ ingresos del plan). Reemplaza la fila "Var. % venta". */
export function PesoVentaReal({ lineas, periodo }: { lineas: V3Linea[]; periodo: Periodo }) {
  const v = pesoVenta(lineas, periodo)
  return (
    <span className="flex items-center gap-1.5 text-xs font-bold text-cs-gris-oscuro tabular-nums" title={`Plan: ${fmtPct(v.plan, false, 2)} de los ingresos`}>
      {fmtPct(v.real, false, 2)} de los ingresos
      <PpChip pp={v.real - v.plan} />
    </span>
  )
}

/** Una fila por comparación ("Var."): el valor de referencia, la variación en monto y su % en chip. */
function FilaVar({ label, base, dif, pct, moneda }: { label: string; base: number; dif: number; pct: number; moneda: Moneda }) {
  return (
    <FilaDato label={label}>
      <span className="font-medium whitespace-nowrap text-cs-gris-oscuro">{fmtMonto(base, moneda)}</span>
      <span className={`whitespace-nowrap ${claseSigno(pct)}`}>{fmtMonto(dif, moneda, true)}</span>
      <EstadoChip pct={pct} />
    </FilaDato>
  )
}

/** Comparaciones del real del período (las mismas en las tarjetas de período y en las de país): una fila por tema
 * con el dato contra el que se compara, la variación en monto y su %: plan, último forecast y, separado abajo, el
 * año anterior. El % sobre los ingresos (con sus pp contra el plan) va arriba, junto al monto. */
export function ResumenFilas({ lineas, periodo, moneda }: ResumenFilasProps) {
  const m = medir(lineas, periodo)
  return (
    <>
      <FilaVar label="Var. plan" base={m.plan} dif={m.desv} pct={m.desvPct} moneda={moneda} />
      {!esCerrado() && <FilaVar label={`Var. ${FCST_CIERRE}`} base={m.ufc} dif={m.desvFc} pct={m.desvFcPct} moneda={moneda} />}
      <div className="mt-0.5 border-t border-dashed border-border-table pt-1.5">
        <FilaVar label="Var. año ant." base={m.ant} dif={m.varAnt} pct={m.varPct} moneda={moneda} />
      </div>
    </>
  )
}
