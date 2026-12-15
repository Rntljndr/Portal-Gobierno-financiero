import { useState } from 'react'
import { HoverTooltip, SegmentedTabs, type TooltipDatos } from '@/shared/ui'
import { tonoDe, useHoverTooltip } from '@/shared/lib/use-hover-tooltip'
import { V3_COSTO_PERSONA, V3_MESES, type V3Linea } from '@/data/gasto-it-v3'
import { EJERCICIO, fmtHc, mensual, type Moneda } from '../../lib'
import { LineaMensual, LineaMensualLeyenda } from './linea-mensual'
import { EvolutivoTag } from '../ejecutiva/evolutivo-tag'

interface Props {
  titulo: string
  lineas: V3Linea[]
  moneda: Moneda
  /** Suma el gráfico de headcount (solo si la selección tiene nómina), como en Forecast. */
  conHeadcount?: boolean
  /** El headcount va a la derecha del gráfico de gasto, en dos columnas, en lugar de debajo. */
  hcAlLado?: boolean
}

/** Evolución mes a mes (plan, real y forecast) y el headcount de la nómina, debajo o a la derecha (`hcAlLado`).
 * El selector Puntos / Barras cambia los dos gráficos a la vez. */
export function EvolutivoMensual({ titulo, lineas, moneda, conHeadcount = false, hcAlLado = false }: Props) {
  const [grafico, setGrafico] = useState<'puntos' | 'barras'>('puntos')
  const nomina = lineas.filter((l) => l.rubro === 'Nómina')
  const hc = conHeadcount && nomina.length > 0
  const lado = hc && hcAlLado
  const gasto = (
    <div className="min-w-0">
      <LineaMensual meses={mensual(lineas)} moneda={moneda} ancho={lado ? 760 : 1240} modo={grafico} />
      <div className="mt-4 border-t border-border-table pt-4">
        <LineaMensualLeyenda modo={grafico} />
      </div>
    </div>
  )
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span data-marca="titulo" className="text-base font-bold text-primary">{titulo}</span>
        <EvolutivoTag lineas={lineas} />
        <div className="ml-auto">
          <SegmentedTabs
            size="sm"
            value={grafico}
            onChange={setGrafico}
            options={[
              { value: 'puntos', label: 'Puntos' },
              { value: 'barras', label: 'Barras' },
            ]}
          />
        </div>
      </div>
      {lado ? (
        // Nómina elegida: gasto y headcount lado a lado.
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {gasto}
          <HeadcountMensual lineas={nomina} modo={grafico} ancho={760} alLado />
        </div>
      ) : (
        <>
          {gasto}
          {hc && <HeadcountMensual lineas={nomina} modo={grafico} ancho={1240} />}
        </>
      )}
    </div>
  )
}

type Modo = 'puntos' | 'barras'
interface MesHc {
  label: string
  real: number
  plan: number
  cerrado: boolean
}

const H = 170
const P = { l: 48, r: 12, t: 12, b: 24 }
const MORADO = '#6922E7'

/** Headcount mes a mes de la nómina (monto ÷ costo por persona del país), en puntos o barras como el gráfico de
 * gasto: real o forecast y el plan, con el mismo patrón que el gráfico de Headcount de Forecast. */
function HeadcountMensual({ lineas, modo, ancho: W, alLado = false }: { lineas: V3Linea[]; modo: Modo; ancho: number; alLado?: boolean }) {
  const hc = (k: 'plan' | 'realForecast', i: number) => Math.round(lineas.reduce((s, l) => s + l[k][i] / V3_COSTO_PERSONA[l.pais], 0))
  const meses: MesHc[] = V3_MESES.map((label, i) => ({ label, real: hc('realForecast', i), plan: hc('plan', i), cerrado: i < EJERCICIO.cerrados }))
  // Escala legible: desde un mínimo redondeado (no desde 0) y 4 marcas en el eje, para leer personas y diferencias.
  const valores = meses.flatMap((m) => [m.real, m.plan])
  const pasoEje = Math.max(1, 10 ** Math.floor(Math.log10(Math.max(...valores, 1))) / 2)
  // Barras desde 0 (la altura compara cantidades); puntos desde un mínimo redondeado (se ve la diferencia).
  const min = modo === 'barras' ? 0 : Math.max(0, Math.floor((Math.min(...valores) * 0.95) / pasoEje) * pasoEje)
  const max = Math.ceil((Math.max(...valores, 1) * 1.05) / pasoEje) * pasoEje
  const marcas = [0, 1, 2, 3].map((k) => Math.round(min + ((max - min) * k) / 3))
  const paso = (W - P.l - P.r) / meses.length
  const y = (v: number) => P.t + (H - P.t - P.b) * (1 - (v - min) / (max - min || 1))
  const x = (i: number) => P.l + paso * (i + 0.5)
  const hover = useHoverTooltip()
  return (
    <div className={alLado ? 'min-w-0 lg:border-l lg:border-border-table lg:pl-6' : 'mt-6 border-t border-border-table pt-5'}>
      <div className="mb-2 flex items-center gap-3">
        <span className="text-base font-bold text-primary">Headcount</span>
        <span className="text-xs text-muted-foreground">Personas de la nómina por mes</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" className="block overflow-visible" role="img" aria-label="Headcount mensual">
        {marcas.map((v) => (
          <g key={v}>
            <line x1={P.l} x2={W - P.r} y1={y(v)} y2={y(v)} className="stroke-border-table" />
            <text x={P.l - 8} y={y(v) + 4} textAnchor="end" fontSize={11} className="fill-muted-foreground">
              {fmtHc(v)}
            </text>
          </g>
        ))}
        {modo === 'barras' ? <BarrasHc meses={meses} x={x} y={y} ancho={paso * 0.5} /> : <PuntosHc meses={meses} x={x} y={y} />}
        {meses.map((m, i) => (
          <text key={m.label} x={x(i)} y={H - 6} textAnchor="middle" fontSize={11} className="fill-muted-foreground">
            {m.label}
          </text>
        ))}
        {/* Franja de cada mes: el tooltip aparece en cualquier punto de la columna. */}
        {meses.map((m, i) => (
          <rect key={`h-${m.label}`} x={x(i) - paso / 2} y={P.t} width={paso} height={H - P.t} fill="transparent" {...hover.en(tipHc(m))} />
        ))}
      </svg>
      {hover.tip && <HoverTooltip {...hover.tip} />}
      <div className="mt-2 flex flex-wrap gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-2"><span className="inline-block h-3 w-2.5 rounded-sm bg-[#6922E7]" /> Real</span>
        <span className="flex items-center gap-2"><span className="inline-block h-3 w-2.5 rounded-sm bg-[#6922E7]/35" /> Forecast</span>
        <span className="flex items-center gap-2"><span className="inline-block h-0.5 w-4 bg-cs-gris-oscuro" /> Plan</span>
      </div>
    </div>
  )
}

interface MarcasProps {
  meses: MesHc[]
  x: (i: number) => number
  y: (v: number) => number
}

/** Tooltip del mes: personas reales (o forecast), el plan y la diferencia. */
const tipHc = (m: MesHc): TooltipDatos => ({
  titulo: m.label,
  filas: [
    { label: m.cerrado ? 'Real' : 'Forecast', valor: `${fmtHc(m.real)} personas`, color: m.cerrado ? MORADO : '#C3A6F5' },
    { label: 'Plan', valor: `${fmtHc(m.plan)} personas`, color: '#455B85' },
    { label: 'Var. vs plan', valor: `${m.real - m.plan > 0 ? '+' : ''}${fmtHc(m.real - m.plan)} personas`, tono: tonoDe(m.real - m.plan) },
  ],
})

function BarrasHc({ meses, x, y, ancho }: MarcasProps & { ancho: number }) {
  return (
    <>
      {meses.map((m, i) => (
        <g key={m.label}>
          <rect x={x(i) - ancho / 2} y={y(m.real)} width={ancho} height={H - P.b - y(m.real)} rx={3} fill={MORADO} opacity={m.cerrado ? 1 : 0.35} />
          <line x1={x(i) - ancho / 2 - 3} x2={x(i) + ancho / 2 + 3} y1={y(m.plan)} y2={y(m.plan)} stroke="#455B85" strokeWidth={2} />
        </g>
      ))}
    </>
  )
}

/** Puntos: la línea del real (sólida) que sigue con el forecast (punteada) y el plan como línea gris. */
function PuntosHc({ meses, x, y }: MarcasProps) {
  const pts = (k: 'real' | 'plan', desde = 0, hasta = meses.length) => meses.slice(desde, hasta).map((m, j) => `${x(desde + j)},${y(m[k])}`).join(' ')
  const corte = meses.findIndex((m) => !m.cerrado)
  const fin = corte < 0 ? meses.length : corte
  return (
    <>
      <polyline points={pts('plan')} fill="none" stroke="#455B85" strokeWidth={2} strokeDasharray="6 4" />
      <polyline points={pts('real', 0, fin)} fill="none" stroke={MORADO} strokeWidth={2} />
      {corte >= 0 && <polyline points={pts('real', Math.max(fin - 1, 0))} fill="none" stroke={MORADO} strokeWidth={2} strokeDasharray="5 4" opacity={0.6} />}
      {meses.map((m, i) => (
        <circle key={m.label} cx={x(i)} cy={y(m.real)} r={4.5} fill={m.cerrado ? MORADO : '#fff'} stroke={MORADO} strokeWidth={2} />
      ))}
    </>
  )
}
