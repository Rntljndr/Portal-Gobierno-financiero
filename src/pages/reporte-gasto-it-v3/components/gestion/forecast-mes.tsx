import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/utils'
import { V3_MESES, V3_MESES_CERRADOS, V3_MESES_LARGOS, type V3Linea } from '@/data/gasto-it-v3'
import { FCST_ANTERIOR, FCST_EDICION, fcstPorMes, fmtMonto, fmtPct, varDe, type Moneda, type VersFcst } from '../../lib'
import { Seccion } from '../base/seccion'
import { SEP_COL, TD, TD_NUM, TH, TR, TR_HEAD } from '../base/tabla'
import { Dif } from './kpi'

const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const sumar = (xs: VersFcst[]): VersFcst => xs.reduce((t, m) => ({ plan: t.plan + m.plan, anterior: t.anterior + m.anterior, edicion: t.edicion + m.edicion }), { plan: 0, anterior: 0, edicion: 0 })
const ABIERTOS = V3_MESES_CERRADOS >= 11 ? V3_MESES[11] : `${V3_MESES[V3_MESES_CERRADOS]}–${V3_MESES[11]}`
/** La línea vertical va antes del forecast anterior: separa el bloque contra el plan del bloque contra el anterior. */
const SEPARA = 4
const COLUMNAS = [FCST_EDICION, 'Plan', 'Var. vs plan', 'Var. %', FCST_ANTERIOR, `Var. vs ${FCST_ANTERIOR.toLowerCase()}`, 'Var. %']

/** Mes a mes con la misma lectura que la tabla por dimensión: el forecast en edición, el plan y su variación, y el
 * forecast anterior y su variación. Al pie, solo el total de los meses abiertos: el real acumulado y el año completo
 * van en las tarjetas, porque no se comparan con los meses (handoff, dic 2026). */
export function ForecastMesAMes({ lineas, moneda }: { lineas: V3Linea[]; moneda: Moneda }) {
  const meses = fcstPorMes(lineas)
  const vars = (a: number, b: number) => {
    const v = varDe(a, b)
    return [
      <td key="m" className={TD_NUM}>
        <Dif n={v.monto}>{fmtMonto(v.monto, moneda, true)}</Dif>
      </td>,
      <td key="p" className={TD_NUM}>
        <Dif n={v.pct}>{fmtPct(v.pct, true)}</Dif>
      </td>,
    ]
  }
  const fila = (label: ReactNode, v: VersFcst, key: string, total = false) => (
    <tr key={key} className={total ? 'border-t-2 border-border-table-strong bg-surface-elevated' : TR}>
      <td className={cn(TD, 'font-bold')}>{label}</td>
      <td className={cn(TD_NUM, 'font-bold')}>{fmtMonto(v.edicion, moneda)}</td>
      <td className={TD_NUM}>{fmtMonto(v.plan, moneda)}</td>
      {vars(v.edicion, v.plan)}
      <td className={cn(TD_NUM, SEP_COL)}>{fmtMonto(v.anterior, moneda)}</td>
      {vars(v.edicion, v.anterior)}
    </tr>
  )
  return (
    <Seccion titulo="Qué cambió mes a mes" subtitulo="El forecast en edición contra el plan y contra el forecast anterior, en cada mes abierto.">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[960px]">
          <thead>
            <tr className={TR_HEAD}>
              <th className={`${TH} text-left`}>Mes</th>
              {COLUMNAS.map((c, i) => (
                <th key={i} className={cn(TH, 'text-right', i === SEPARA && SEP_COL)}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {meses.map((m) => fila(capital(V3_MESES_LARGOS[m.mes]), m, String(m.mes)))}
            {fila(`Meses abiertos (${ABIERTOS})`, sumar(meses), 'abiertos', true)}
          </tbody>
        </table>
      </div>
    </Seccion>
  )
}
