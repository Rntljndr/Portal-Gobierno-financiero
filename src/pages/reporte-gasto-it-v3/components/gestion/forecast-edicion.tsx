import type { V3Linea, V3Pais } from '@/data/gasto-it-v3'
import { compararForecast, FCST_ANTERIOR, FCST_EDICION, fmtMonto, fmtPct, monedaDePais, paisOrigenDe, varDe, type CompFcst, type Moneda } from '../../lib'
import { useReporte } from '../../lib/contexto'
import { DIMS_PRELIM, orgDeServicios } from '../../lib/preliminares'
import { tonoDe } from '@/shared/lib/use-hover-tooltip'
import { ComparativoTabla, type Columna } from './comparativo-tabla'
import { ForecastMesAMes } from './forecast-mes'
import { RotuloPrelim } from './preliminares-rotulo'
import { Dif } from './kpi'

/** Seguimiento del forecast (validación con Enzo y Vicente, nov 2026; conceptos homologados con Dahiana, dic 2026): el
 * forecast en edición contra el plan y contra el forecast anterior, mes a mes y por dimensión, con la misma lectura,
 * pestañas, aperturas (hasta el PEP N7 con su ID de servicio) y filtros que Seguimiento de preliminares. */
export function ForecastEdicion({ lineas, moneda }: { lineas: V3Linea[]; moneda: Moneda }) {
  const { vistaMoneda, lineasTodas } = useReporte()
  const paisDe = (l: V3Linea) => (vistaMoneda === 'origen' ? paisOrigenDe(l) : l.pais) as V3Pais
  // Moneda de cada fila: la del reporte en USD; en moneda local, la de su país (para la descarga "Todo" por país).
  const mon = (ls: V3Linea[]) => (vistaMoneda === 'usd' ? moneda : monedaDePais(paisDe(ls[0])))
  const org = orgDeServicios(lineas)
  return (
    <div className="flex flex-col gap-4">
      <ForecastMesAMes lineas={lineas} moneda={moneda} />
      <ComparativoTabla
        key={vistaMoneda}
        titulo="Qué movió el forecast"
        subtitulo="Año completo (real cerrado + forecast). Se lee como los demás reportes: el forecast en edición contra el plan y contra el forecast anterior. Ordenado por el mayor cambio contra el forecast anterior. Abre una fila para bajar de nivel (por ejemplo, gerencia → equipo → servicio → PEP N7) y ordena con los títulos de las columnas."
        lineas={lineas}
        columnas={columnasForecast(moneda, mon)}
        dims={DIMS_PRELIM}
        rotulo={(d, v) => <RotuloPrelim dim={d} valor={v} org={org} />}
        fija
        dif={(ls) => {
          const x = compararForecast(ls)
          return x.edicion - x.anterior
        }}
        barra="Edición vs anterior"
        descarga="seguimiento-forecast"
        descargaTodo={{ lineas: lineasTodas, paisDe: vistaMoneda === 'usd' ? undefined : paisDe }}
        tip={(ls) => {
          const x = compararForecast(ls)
          const v = varDe(x.edicion, x.anterior)
          return { filas: [{ label: `Var. vs ${FCST_ANTERIOR.toLowerCase()}`, valor: `${fmtMonto(v.monto, mon(ls), true)} · ${fmtPct(v.pct, true)}`, tono: tonoDe(v.monto) }] }
        }}
      />
    </div>
  )
}

/** Columnas de "Qué movió el forecast", con la lectura de Seguimiento de preliminares: el forecast en edición, el plan y
 * su variación, y el forecast anterior y su variación (monto y % en columnas separadas, para ordenar por cualquiera). */
function columnasForecast(moneda: Moneda, mon: (ls: V3Linea[]) => Moneda): Columna[] {
  const c = (ls: V3Linea[]) => compararForecast(ls)
  const pctCsv = (n: number) => `${n.toFixed(1).replace('.', ',')} %`
  const monto = (label: string, f: (x: CompFcst) => number): Columna => ({
    label,
    celda: (ls) => fmtMonto(f(c(ls)), moneda),
    csv: (ls) => f(c(ls)) * mon(ls).tasa,
    orden: (ls) => f(c(ls)),
  })
  const variacion = (label: string, ref: (x: CompFcst) => number): Columna[] => {
    const v = (ls: V3Linea[]) => varDe(c(ls).edicion, ref(c(ls)))
    return [
      { label, celda: (ls) => <Dif n={v(ls).monto}>{fmtMonto(v(ls).monto, moneda, true)}</Dif>, csv: (ls) => v(ls).monto * mon(ls).tasa, orden: (ls) => v(ls).monto },
      { label: 'Var. %', csvLabel: `${label} %`, celda: (ls) => <Dif n={v(ls).pct}>{fmtPct(v(ls).pct, true)}</Dif>, csv: (ls) => pctCsv(v(ls).pct), orden: (ls) => v(ls).pct },
    ]
  }
  return [
    monto(FCST_EDICION, (x) => x.edicion),
    monto('Plan', (x) => x.plan),
    ...variacion('Var. vs plan', (x) => x.plan),
    // Línea vertical: cierra el bloque contra el plan y abre el del forecast anterior.
    { ...monto(FCST_ANTERIOR, (x) => x.anterior), separa: true },
    ...variacion(`Var. vs ${FCST_ANTERIOR.toLowerCase()}`, (x) => x.anterior),
  ]
}
