import { cn } from '@/shared/lib/utils'
import type { V3Linea } from '@/data/gasto-it-v3'
import { useReporte } from '../../lib/contexto'
import { claseDesvio, esCerrado, fmtMonto, fmtPct, medir, pesoVenta, type Moneda, FCST_CIERRE } from '../../lib'
import { TD, TD_CIFRA, TH, TR, TR_HEAD } from '../base/tabla'

export interface FilaAlcance {
  key: string
  flag?: string
  lineas: V3Linea[]
  /** Moneda de la fila (Destino ML con todos los países: la de cada país). */
  moneda?: Moneda
}

interface Props {
  columna: string
  filas: FilaAlcance[]
  /** Fila de total: solo cuando no está ya arriba (p. ej. Destino ML por país); en el resumen, el total son los KPIs. */
  total?: V3Linea[]
  onClick?: (key: string) => void
  /** Fila elegida (resaltada). */
  activa?: string
  /** Dentro de una zona con scroll: el encabezado queda fijo y el scroll lo pone la zona. */
  encabezadoFijo?: boolean
  /** Columnas del Resumen negocio de Visión Tecnología: % de ingresos junto al real y al plan, y año anterior. */
  extendida?: boolean
}

/** Encabezado pegado arriba de la zona con scroll. */
const FIJO = 'sticky top-0 z-10 bg-white'

type Col = 'real' | 'ingReal' | 'plan' | 'ingPlan' | 'desv' | 'desvPct' | 'ant' | 'fc' | 'ingresos'
const TITULO: Record<Col, string> = {
  real: 'Real',
  ingReal: 'S/Ingresos',
  plan: 'Plan',
  ingPlan: 'S/Ingresos',
  desv: 'Var. vs plan',
  desvPct: 'Var. %',
  ant: 'Año anterior',
  fc: `Var. vs ${FCST_CIERRE}`,
  ingresos: '% ingresos',
}
/** Orden común de los reportes: Real · Plan · Var. vs plan · Var. % · Var. vs últ. forecast · % ingresos. */
const COMUNES: Col[] = ['real', 'plan', 'desv', 'desvPct', 'fc', 'ingresos']
/** Extendida: Real · S/Ingresos · Plan · S/Ingresos · Var. vs plan · Var. % · Año anterior · Var. vs últ. forecast. */
const EXTENDIDAS: Col[] = ['real', 'ingReal', 'plan', 'ingPlan', 'desv', 'desvPct', 'ant', 'fc']

/** Una fila por país (o división / bandera) en el período elegido arriba. Cifras en peso regular; rojo o verde solo
 * si la variación supera el umbral (lib/umbral.ts). */
export function TablaAlcance({ columna, filas, total, onClick, activa, encabezadoFijo, extendida = false }: Props) {
  const { moneda, periodo } = useReporte()
  // Un ejercicio cerrado no tiene último forecast.
  const cols = (extendida ? EXTENDIDAS : COMUNES).filter((c) => c !== 'fc' || !esCerrado())
  const celdas = (ls: V3Linea[], mon: Moneda, fuerte = false) => {
    const m = medir(ls, periodo)
    const pv = pesoVenta(ls, periodo)
    const peso = fuerte ? 'font-valor' : ''
    const celda: Record<Col, [string, string?, string?]> = {
      real: [fmtMonto(m.valor, mon)],
      ingReal: [fmtPct(pv.real, false, 2), 'text-cs-gris-oscuro', 'Real sobre los ingresos'],
      plan: [fmtMonto(m.plan, mon), 'text-cs-gris-oscuro'],
      ingPlan: [fmtPct(pv.plan, false, 2), 'text-cs-gris-oscuro', 'Plan sobre los ingresos'],
      desv: [fmtMonto(m.desv, mon, true), claseDesvio(m.desvPct)],
      desvPct: [fmtPct(m.desvPct, true), claseDesvio(m.desvPct)],
      ant: [fmtMonto(m.ant, mon), 'text-cs-gris-oscuro', 'Mismo período del año anterior'],
      fc: [fmtPct(m.desvFcPct, true), claseDesvio(m.desvFcPct), `Contra el ${FCST_CIERRE} (la última proyección de ese mes)`],
      ingresos: [fmtPct(pv.real, false, 2), 'text-cs-gris-oscuro'],
    }
    return cols.map((c) => (
      <td key={c} className={cn(TD_CIFRA, peso, celda[c][1])} title={celda[c][2]}>
        {celda[c][0]}
      </td>
    ))
  }

  return (
    <div className={cn('rounded-xl border border-border-table', !encabezadoFijo && 'overflow-x-auto')}>
      <table className="w-full min-w-[720px]">
        <thead>
          <tr className={TR_HEAD}>
            <th className={cn(TH, 'text-left font-medium', encabezadoFijo && FIJO)}>{columna}</th>
            {cols.map((c) => (
              <th key={c} className={cn(TH, 'text-right font-medium', encabezadoFijo && FIJO)}>
                {TITULO[c]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filas.map((f) => (
            <tr
              key={f.key}
              className={cn(TR, onClick && 'cursor-pointer hover:bg-surface-hover', activa === f.key && 'bg-surface-hover')}
              onClick={onClick ? () => onClick(f.key) : undefined}
              aria-selected={onClick ? activa === f.key : undefined}
            >
              <td className={cn(TD, 'whitespace-nowrap', activa === f.key && 'font-medium text-primary')}>
                {f.flag && <span className="mr-2 text-base">{f.flag}</span>}
                {f.key}
                {f.moneda && <span className="ml-2 text-label text-muted-foreground">{f.moneda.code}</span>}
              </td>
              {celdas(f.lineas, f.moneda ?? moneda)}
            </tr>
          ))}
          {total && (
            <tr className="border-t-2 border-border-table-strong">
              <td className={cn(TD, 'font-valor')}>Total</td>
              {celdas(total, moneda, true)}
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
