import { V3_EJERCICIO, type V3Linea, type V3Pais } from '@/data/gasto-it-v3'
import { compararPreliminar, FCST_MES_EN_CURSO, fmtMonto, fmtPct, monedaDePais, paisOrigenDe, type Moneda } from '../../lib'
import { EmptyState } from '@/shared/ui'
import { useReporte } from '../../lib/contexto'
import { ComparativoTabla, type Columna } from './comparativo-tabla'
import { tipPrelim, DIMS_PRELIM as DIMS, MES_PRELIM as MES, orgDeServicios, pctVar, pctVsForecast } from '../../lib/preliminares'
import { RotuloPrelim } from './preliminares-rotulo'
import { Dif } from './kpi'


/** Preliminares del mes abierto contra el plan y el forecast de ese mes (solo el mes, no acumulado): cuánto se ha
 * cargado y dónde ya se supera lo proyectado. No es real hasta el cierre. Con "Todos" en moneda local, cada país va
 * en su moneda (por país de origen o de destino) y no se suman monedas distintas. */
export function PreliminaresMes({ lineas, moneda }: { lineas: V3Linea[]; moneda: Moneda }) {
  const { vistaMoneda, alcance, lineasTodas } = useReporte()
  const origen = vistaMoneda === 'origen'
  const porPais = vistaMoneda !== 'usd' && alcance.pais === 'todos'
  const paisDe = (l: V3Linea) => (origen ? paisOrigenDe(l) : l.pais) as V3Pais
  // Mismas pestañas en toda moneda. Con "Todos" en moneda local, las pestañas que no son país se abren primero por
  // país (cada uno en su moneda) y luego siguen su apertura.
  const paisDim = origen ? ('paisOrigen' as const) : ('pais' as const)
  const dims = porPais ? DIMS.map((d) => (d.nivel === 'pais' || d.nivel === 'paisOrigen' ? d : { ...d, niveles: [paisDim, ...d.niveles] })) : DIMS
  // Moneda de la fila: USD, o en moneda local la de su país (ninguna si mezcla países). Sirve también para la descarga
  // "Todo", donde cada país va en su moneda.
  const mon = (ls: V3Linea[]): Moneda | null => {
    if (vistaMoneda === 'usd') return moneda
    const p = paisDe(ls[0])
    return ls.every((l) => paisDe(l) === p) ? monedaDePais(p) : null
  }
  const org = orgDeServicios(lineas)
  // Al inicio del mes casi no hay preliminares cargados.
  if (compararPreliminar(lineas).preliminar === 0)
    return <EmptyState icon="calendar" title={`Aún no hay preliminares de ${MES}`} text="Los preliminares se cargan durante el mes. Vuelve en unos días para ver cómo va contra el plan y el forecast." />

  return (
    <div className="flex flex-col gap-4">
      <ComparativoTabla
        key={`${vistaMoneda}|${alcance.pais}`}
        titulo={`Preliminares de ${MES} por dimensión`}
        subtitulo={
          porPais
            ? 'Cada país en su moneda local: no se suman monedas distintas. Abre una fila para ver cada país en su moneda. Ordena con los títulos de las columnas.'
            : `Ordenado por la mayor variación contra el ${FCST_MES_EN_CURSO}. Abre una fila para bajar de nivel (por ejemplo, país → gerencia → servicio) y ordena con los títulos de las columnas. Montos de ${MES} en ${moneda.code}; año anterior = ${MES} ${V3_EJERCICIO - 1}.`
        }
        lineas={lineas}
        columnas={columnasPreliminar(mon)}
        dims={dims}
        rotulo={(d, v) => <RotuloPrelim dim={d} valor={v} org={org} />}
        fija
        descarga={`preliminares-${MES}-${V3_EJERCICIO}-${porPais ? 'moneda-local' : moneda.code.toLowerCase()}`}
        dif={(ls) => compararPreliminar(ls).dif}
        barra={`Var. preliminar vs ${FCST_MES_EN_CURSO} (%)`}
        barraPct={{ pct: pctVsForecast }}
        barraDespues={7}
        descargaTodo={{ lineas: lineasTodas, paisDe: vistaMoneda === 'usd' ? undefined : paisDe }}
        tip={tipPrelim(mon)}
      />
    </div>
  )
}

const SIN = <span className="text-muted-foreground">—</span>
type Comp = ReturnType<typeof compararPreliminar>

/** Columnas en el orden de los otros reportes: el preliminar (el "real" del mes) y, de cada referencia, su valor y
 * su variación en monto y en % (columnas separadas, para ordenar por cualquiera); el año anterior al final, solo como
 * dato. `mon` da la moneda de cada fila (null si mezcla países y no se puede sumar). */
function columnasPreliminar(mon: (ls: V3Linea[]) => Moneda | null): Columna[] {
  const monto = (label: string, f: (x: Comp) => number): Columna => ({
    label,
    celda: (ls) => {
      const m = mon(ls)
      return m ? fmtMonto(f(compararPreliminar(ls)), m) : SIN
    },
    csv: (ls) => {
      const m = mon(ls)
      return m ? f(compararPreliminar(ls)) * m.tasa : ''
    },
    orden: (ls) => f(compararPreliminar(ls)),
  })
  const varMonto = (label: string, ref: (x: Comp) => number): Columna => ({
    label,
    celda: (ls) => {
      const x = compararPreliminar(ls)
      const m = mon(ls)
      return m ? <Dif n={x.preliminar - ref(x)}>{fmtMonto(x.preliminar - ref(x), m, true)}</Dif> : SIN
    },
    csv: (ls) => {
      const m = mon(ls)
      const x = compararPreliminar(ls)
      return m ? (x.preliminar - ref(x)) * m.tasa : ''
    },
    orden: (ls) => {
      const x = compararPreliminar(ls)
      return x.preliminar - ref(x)
    },
  })
  const varPct = (label: string, ref: (x: Comp) => number, csvLabel: string): Columna => {
    const pct = (ls: V3Linea[]) => {
      const x = compararPreliminar(ls)
      return pctVar(x.preliminar, ref(x))
    }
    return { label, csvLabel, celda: (ls) => <Dif n={pct(ls)}>{fmtPct(pct(ls), true)}</Dif>, csv: (ls) => `${pct(ls).toFixed(1).replace('.', ',')} %`, orden: pct }
  }
  return [
    monto('Preliminar', (x) => x.preliminar),
    monto('Plan', (x) => x.planMes),
    varMonto('Var. vs plan', (x) => x.planMes),
    varPct('Var. %', (x) => x.planMes, 'Var. vs plan %'),
    monto(FCST_MES_EN_CURSO, (x) => x.forecastMes),
    varMonto(`Var. vs ${FCST_MES_EN_CURSO}`, (x) => x.forecastMes),
    varPct('Var. %', (x) => x.forecastMes, `Var. vs ${FCST_MES_EN_CURSO} %`),
    monto('Año anterior', (x) => x.anioAnterior),
  ]
}
