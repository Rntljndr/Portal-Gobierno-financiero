import { useState, type ReactNode } from 'react'
import { Card, HoverTooltip, IconBox, SegmentedTabs, type IconName, type TooltipDatos } from '@/shared/ui'
import { tonoDe, useHoverTooltip } from '@/shared/lib/use-hover-tooltip'
import { V3_RUBRO_META, type V3Linea } from '@/data/gasto-it-v3'
import { useReporte } from '../../lib/contexto'
import { agrupar, esCerrado, fmtMonto, fmtPct, medir, PERIODOS, type Contra, FCST_CIERRE } from '../../lib'
import { Variacion } from '../base/variacion'
import { BarraDesvio } from '../base/barra-desvio'
import { Seccion } from '../base/seccion'

const TOP = 5
type Orden = 'monto' | 'pct'

interface ListaProps {
  titulo: string
  icono: IconName
  lineas: V3Linea[]
  clave: (l: V3Linea) => string
  contra: Contra
  orden: Orden
}

/** Top de una dimensión en su propio recuadro: cuánto se aleja del plan o del último forecast (para arriba o para
 * abajo), con la barra Ahorro · Sobregasto para comparar de un vistazo. El orden es el mismo para las tres listas. */
function Lista({ titulo, icono, lineas, clave, contra, orden }: ListaProps) {
  const { periodo, moneda } = useReporte()
  const filas = agrupar(lineas, clave)
    .map((g) => {
      const m = medir(g.lineas, periodo)
      return { key: g.key, valor: m.valor, ref: contra === 'fcst' ? m.ufc : m.plan, monto: contra === 'fcst' ? m.desvFc : m.desv, pct: contra === 'fcst' ? m.desvFcPct : m.desvPct }
    })
    .sort((a, b) => (orden === 'pct' ? Math.abs(b.pct) - Math.abs(a.pct) : Math.abs(b.monto) - Math.abs(a.monto)))
    .slice(0, TOP)
  const maxAbs = Math.max(...filas.map((f) => Math.abs(orden === 'pct' ? f.pct : f.monto)), 1)
  const hover = useHoverTooltip()
  const per = PERIODOS.find((p) => p.value === periodo)
  const refLabel = contra === 'fcst' ? FCST_CIERRE : 'Plan'
  const tip = (f: (typeof filas)[number]): TooltipDatos => ({
    titulo: f.key,
    filas: [
      { label: per?.label ?? 'Real', valor: fmtMonto(f.valor, moneda) },
      { label: refLabel, valor: fmtMonto(f.ref, moneda) },
      { label: `Var. vs ${refLabel.toLowerCase()}`, valor: `${fmtMonto(f.monto, moneda, true)} · ${fmtPct(f.pct, true)}`, tono: tonoDe(f.monto) },
    ],
  })
  return (
    <Card padding="md" className="min-w-0">
      <div className="mb-3 flex items-center gap-2">
        <IconBox icon={icono} variant="info" />
        <span className="text-sm font-medium text-foreground">{titulo}</span>
      </div>
      <ol className="flex flex-col">
        {filas.map((f, i) => (
          <li key={f.key} className="border-b border-border-table py-2.5 text-xs last:border-0">
            <div className="flex items-start gap-2">
              <span className="w-4 text-muted-foreground">{i + 1}</span>
              {/* Nombre completo (puede ocupar dos líneas) y un solo código de color: monto y % en texto, sin chip. */}
              {/* Nombre hasta la mitad del recuadro, en máximo dos líneas (el completo, en el tooltip). */}
              <span className="line-clamp-2 max-w-1/2 min-w-0 text-foreground" title={f.key}>
                {f.key}
              </span>
              <Variacion monto={f.monto} pct={f.pct} moneda={moneda} className="ml-auto" />
            </div>
            <div className="mt-1.5 cursor-default py-1 pl-6" {...hover.en(tip(f))}>
              <BarraDesvio monto={orden === 'pct' ? f.pct : f.monto} maxAbs={maxAbs} pct={f.pct} />
            </div>
          </li>
        ))}
      </ol>
      {hover.tip && <HoverTooltip {...hover.tip} />}
    </Card>
  )
}

interface TopDesviosProps {
  defaultOpen?: boolean
  /** Líneas a analizar (por defecto, las del reporte). Los resúmenes pasan las de su selección. */
  lineas?: V3Linea[]
  /** Dentro de otra sección (bajo el mes a mes de un resumen), sin su propio recuadro. */
  embebido?: { titulo: string }
}

/** Principales variaciones contra el plan o contra el último forecast cerrado, ordenables por monto o por %. Visión Tecnología:
 * gerencias, cuentas contables y servicios. Visión Negocio: negocios, rubros y servicios. El análisis completo
 * está en el detalle del gasto. */
export function TopDesvios({ defaultOpen = true, lineas, embebido }: TopDesviosProps) {
  const { lineasAbajo, periodo, rol, alcance } = useReporte()
  const [contraSel, setContra] = useState<Contra>('plan')
  // Un solo orden para las tres listas (Handoff, 2-nov): si se elige monto, todas cambian a monto.
  const [orden, setOrden] = useState<Orden>('monto')
  // Un ejercicio cerrado solo se compara contra su plan.
  const contra: Contra = esCerrado() ? 'plan' : contraSel
  const per = PERIODOS.find((p) => p.value === periodo)!
  const negocio = (l: V3Linea) => (alcance.pais === 'todos' ? `${l.negocio} ${l.pais}` : l.negocio)
  const listas =
    rol === 'negocio'
      ? [
          { titulo: 'Negocios', icono: 'flag' as IconName, clave: negocio },
          { titulo: 'Rubros', icono: 'chart' as IconName, clave: (l: V3Linea) => V3_RUBRO_META[l.rubro].labelNegocio },
          { titulo: 'Servicios', icono: 'drives' as IconName, clave: (l: V3Linea) => l.servicio },
        ]
      : [
          { titulo: 'Gerencias', icono: 'ceco' as IconName, clave: (l: V3Linea) => l.gerencia },
          { titulo: 'Cuentas contables', icono: 'dollar' as IconName, clave: (l: V3Linea) => l.cuentaContable },
          { titulo: 'Servicios', icono: 'drives' as IconName, clave: (l: V3Linea) => l.servicio },
        ]
  const subtitulo = `${per.label} · los ${TOP} que más se alejan ${contra === 'fcst' ? `del ${FCST_CIERRE}` : 'del plan'}, para arriba o para abajo. Rojo o verde solo sobre ±2 %.`
  const controles = <Controles contra={contra} setContra={setContra} orden={orden} setOrden={setOrden} />
  const grilla = (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      {listas.map((l) => (
        <Lista key={l.titulo} titulo={l.titulo} icono={l.icono} lineas={lineas ?? lineasAbajo} clave={l.clave} contra={contra} orden={orden} />
      ))}
    </div>
  )

  if (embebido)
    return (
      <div className="mt-6 border-t border-border-table pt-5">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <div data-marca="titulo" className="text-base font-bold text-primary">{embebido.titulo}</div>
            <div className="text-label text-muted-foreground">{subtitulo}</div>
          </div>
          {controles}
        </div>
        {grilla}
      </div>
    )
  return (
    <Seccion titulo="Principales variaciones" subtitulo={subtitulo} acciones={controles} defaultOpen={defaultOpen}>
      {grilla}
    </Seccion>
  )
}

interface ControlesProps {
  contra: Contra
  setContra: (c: Contra) => void
  orden: Orden
  setOrden: (o: Orden) => void
}

/** Una sola línea: contra qué se compara y cómo se ordena (Handoff, 2-nov). */
function Controles({ contra, setContra, orden, setOrden }: ControlesProps) {
  return (
    <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2">
      {!esCerrado() && (
        <Control etiqueta="Variación contra">
          <SegmentedTabs<Contra>
            size="sm"
            value={contra}
            onChange={setContra}
            options={[
              { value: 'plan', label: 'Plan' },
              { value: 'fcst', label: FCST_CIERRE },
            ]}
          />
        </Control>
      )}
      {!esCerrado() && <span className="h-6 w-px bg-border-table" aria-hidden />}
      <Control etiqueta="Ordenar por">
        <SegmentedTabs<Orden>
          size="sm"
          value={orden}
          onChange={setOrden}
          options={[
            { value: 'monto', label: 'Mayor monto' },
            { value: 'pct', label: 'Mayor %' },
          ]}
        />
      </Control>
    </div>
  )
}

/** Rótulo y su control, lado a lado (Desvío contra · Ordenar por). */
function Control({ etiqueta, children }: { etiqueta: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      <div className="text-label whitespace-nowrap text-cs-gris-oscuro">{etiqueta}</div>
      {children}
    </div>
  )
}
