import { forecastRoundsIniciales } from '@/data/forecast'
import { V3_MES_EN_CURSO, V3_MESES, V3_MESES_CERRADOS, V3_MESES_LARGOS, V3_ULTIMO_CIERRE, type V3Linea } from '@/data/gasto-it-v3'
import { compararForecast, compararPreliminar, cumplimientoCierre, FCST_ANTERIOR, FCST_ANTERIOR_TITULO, FCST_CIERRE, FCST_EDICION, FCST_MES_EN_CURSO, fcstAcumCerrado, fcstPorMes, fmtMonto, preliminarAnio, type Moneda, type VersFcst } from '../../lib'
import { useReporte } from '../../lib/contexto'
import { TarjetaVariaciones, type FilaVariacion } from '../base/tarjeta-variaciones'

export type Sub = 'forecast' | 'preliminares'

const MES = V3_MESES_LARGOS[V3_MES_EN_CURSO]

/** Resumen del reporte de seguimiento (forecast en edición o preliminares del mes): cada uno es un reporte
 * propio, al que se entra desde el menú de reportes. */
export function GestionCards({ sub, lineas, moneda }: { sub: Sub; lineas: V3Linea[]; moneda: Moneda }) {
  return (
    <div className="flex flex-col gap-2">
      <div className={`grid grid-cols-1 gap-3 ${sub === 'forecast' ? 'sm:grid-cols-2 xl:grid-cols-4' : 'lg:grid-cols-3'}`}>
        {sub === 'forecast' && <TarjetasForecast lineas={lineas} moneda={moneda} />}
        {sub === 'preliminares' && <TarjetasPreliminares lineas={lineas} moneda={moneda} />}
      </div>
    </div>
  )
}

const pctVar = (a: number, b: number) => (b > 0 ? ((a - b) / b) * 100 : 0)
const sumarVers = (xs: VersFcst[]): VersFcst => xs.reduce((t, v) => ({ plan: t.plan + v.plan, anterior: t.anterior + v.anterior, edicion: t.edicion + v.edicion }), { plan: 0, anterior: 0, edicion: 0 })
const ABIERTOS = V3_MESES_CERRADOS >= 11 ? V3_MESES[11] : `${V3_MESES[V3_MESES_CERRADOS]}–${V3_MESES[11]}`
const fila = (label: string, base: string, valor: number, ref: number): FilaVariacion => ({ label, base, monto: valor - ref, pct: pctVar(valor, ref) })

/** Resumen del Seguimiento del forecast (handoff, dic 2026): lo que se está proyectando (el forecast en edición en los
 * meses abiertos, contra el plan y contra el forecast anterior, con su monto a la vista), el real acumulado, el
 * cumplimiento del último mes cerrado contra su forecast y el año completo (real + forecast). Sin tarjeta del forecast
 * anterior: lo único que agregaba era su monto. */
function TarjetasForecast({ lineas, moneda }: { lineas: V3Linea[]; moneda: Moneda }) {
  const abiertos = sumarVers(fcstPorMes(lineas))
  const acum = fcstAcumCerrado(lineas)
  const anio = compararForecast(lineas)
  const u = cumplimientoCierre(lineas)
  const fcst = forecastRoundsIniciales.find((r) => r.estado === 'Abierto')
  const m = (n: number) => fmtMonto(n, moneda)
  const ultimo = V3_MESES_LARGOS[V3_ULTIMO_CIERRE]
  const vsPlan = (v: VersFcst, valor: number) => fila('Var. vs plan', `Plan ${m(v.plan)}`, valor, v.plan)
  const vsAnterior = (v: VersFcst) => fila(`Var. vs ${FCST_ANTERIOR.toLowerCase()}`, `${FCST_ANTERIOR}${FCST_ANTERIOR_TITULO ? ` (${FCST_ANTERIOR_TITULO})` : ''} ${m(v.anterior)}`, v.edicion, v.anterior)
  return (
    <>
      <TarjetaVariaciones
        titulo={FCST_EDICION}
        detalle={`${fcst ? `${fcst.titulo} · ` : ''}${ABIERTOS}`}
        valor={abiertos.edicion}
        moneda={moneda}
        umbral={0}
        extra={<span className="text-label whitespace-nowrap text-muted-foreground">{`${FCST_ANTERIOR}: ${m(abiertos.anterior)}`}</span>}
        filas={[vsPlan(abiertos, abiertos.edicion), vsAnterior(abiertos)]}
      />
      <TarjetaVariaciones titulo="Real acumulado" detalle={`Real cerrado de enero a ${ultimo}`} valor={acum.edicion} moneda={moneda} umbral={0} filas={[vsPlan(acum, acum.edicion)]} />
      <TarjetaVariaciones
        titulo={`Cumplimiento de ${ultimo}`}
        detalle="Real del último mes cerrado"
        valor={u.real}
        moneda={moneda}
        umbral={0}
        filas={[fila('Var. vs plan', `Plan ${m(u.plan)}`, u.real, u.plan), fila(`Var. vs ${FCST_CIERRE}`, `${FCST_CIERRE} (lo proyectado para ${ultimo}): ${m(u.forecast)}`, u.real, u.forecast)]}
      />
      <TarjetaVariaciones titulo="Año completo" detalle="Real + forecast en edición" valor={anio.edicion} moneda={moneda} umbral={0} filas={[vsPlan(anio, anio.edicion), vsAnterior(anio)]} />
    </>
  )
}

const MES_CORTO = V3_MESES[V3_MES_EN_CURSO]

/** Resumen informativo de preliminares (no se selecciona: lo de abajo no cambia): el mes abierto, el acumulado con
 * el preliminar y el proyectado con el preliminar. Las tres con la misma comparativa: contra el plan y contra el forecast
 * del mes, con la misma lectura de variación (validación con usuarios, nov 2026), con la misma tarjeta de la Visión Tecnología. Con "Todos" en moneda local no se suman monedas
 * distintas: no hay resumen. */
function TarjetasPreliminares({ lineas, moneda }: { lineas: V3Linea[]; moneda: Moneda }) {
  const { vistaMoneda, alcance } = useReporte()
  if (vistaMoneda !== 'usd' && alcance.pais === 'todos')
    return (
      <div className="rounded-xl border border-dashed border-border-table bg-white px-4 py-3 text-xs text-muted-foreground lg:col-span-3">
        <b className="text-foreground">Cada país en su moneda local.</b> No se suman monedas distintas, por eso no hay resumen total: elige un país para verlo, o usa Destino USD.
      </div>
    )
  const p = compararPreliminar(lineas)
  const a = preliminarAnio(lineas)
  // Mismas dos variaciones en las tres tarjetas: contra el plan y contra el forecast del mes (su última proyección).
  const filas = (valor: number, plan: number, fcst: number): FilaVariacion[] => [
    { label: 'Var. vs plan', base: `Plan ${fmtMonto(plan, moneda)}`, monto: valor - plan, pct: pctVar(valor, plan) },
    { label: `Var. vs ${FCST_MES_EN_CURSO}`, base: `${FCST_MES_EN_CURSO} ${fmtMonto(fcst, moneda)}`, monto: valor - fcst, pct: pctVar(valor, fcst) },
  ]
  return (
    <>
      <TarjetaVariaciones titulo={`Preliminares de ${MES}`} detalle="Mes abierto" valor={p.preliminar} moneda={moneda} umbral={0} filas={filas(p.preliminar, p.planMes, p.forecastMes)} />
      <TarjetaVariaciones titulo="Acumulado con preliminares" detalle={`Real Ene a ${V3_MESES[V3_MES_EN_CURSO - 1]} + preliminar ${MES_CORTO}`} valor={a.acum} moneda={moneda} umbral={0} filas={filas(a.acum, a.planAcum, a.fcstAcum)} />
      <TarjetaVariaciones titulo="Proyectado con preliminares" detalle={V3_MES_EN_CURSO >= 11 ? 'Igual al acumulado: diciembre es el último mes' : `Acum. + ${FCST_MES_EN_CURSO} (${V3_MESES[V3_MES_EN_CURSO + 1]} a Dic)`} valor={a.proy} moneda={moneda} umbral={0} filas={filas(a.proy, a.planAnual, a.fcstAnual)} />
    </>
  )
}
