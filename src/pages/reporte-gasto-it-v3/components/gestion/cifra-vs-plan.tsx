import { fmtMonto, fmtPct, varDe, type Moneda } from '../../lib'
import { Dif } from './kpi'

/** Monto de una versión del forecast con su variación contra el plan debajo (en %), para leer las tres versiones
 * contra el plan sin sumar columnas. */
export function CifraVsPlan({ valor, plan, moneda }: { valor: number; plan: number; moneda: Moneda }) {
  const v = varDe(valor, plan)
  return (
    <span className="inline-flex flex-col items-end leading-tight">
      {fmtMonto(valor, moneda)}
      <span className="text-xxs font-normal">
        <Dif n={v.pct}>{fmtPct(v.pct, true)} vs plan</Dif>
      </span>
    </span>
  )
}

/** Variación en monto y en % en una celda ("+USD 1,2 M · +3,4 %"). */
export function VarCelda({ a, b, moneda }: { a: number; b: number; moneda: Moneda }) {
  const v = varDe(a, b)
  return (
    <Dif n={v.monto}>
      {fmtMonto(v.monto, moneda, true)} · {fmtPct(v.pct, true)}
    </Dif>
  )
}
