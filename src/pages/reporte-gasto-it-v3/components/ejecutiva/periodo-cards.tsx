import { useState } from 'react'
import { Icon } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'
import { useReporte } from '../../lib/contexto'
import { esCerrado, fmtMonto, medir, PERIODOS, type Moneda, type Periodo, FCST_CIERRE } from '../../lib'
import type { V3Linea } from '@/data/gasto-it-v3'
import { PesoIngresos } from '../base/variacion'
import { TarjetaVariaciones, type FilaVariacion } from '../base/tarjeta-variaciones'
import { PeriodoDrawer } from './periodo-drawer'

const AYUDA =
  'Cada tarjeta muestra su período completo: no hace falta elegirla para leerla. Elegir una recalcula el resto del reporte (países, variaciones y detalle) con ese período. Var. = real contra el plan, el forecast del último mes cerrado (su última proyección) o el año anterior. Rojo o verde solo si la variación supera ±2 %.'

/** Real del mes, real acumulado y proyectado anual, cada uno con su real y sus tres variaciones a la vista: se leen
 * los tres períodos sin hacer clic. Elegir una tarjeta solo define con qué período se recalcula lo de abajo. */
export function PeriodoCards() {
  const { periodo, setPeriodo, lineasAbajo: lineas, moneda, meses, setMeses } = useReporte()
  const [elegir, setElegir] = useState(false)
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <span className="text-label text-cs-gris-oscuro">Elige el período con que se lee el resto del reporte</span>
        <span className="text-muted-foreground" title={AYUDA} aria-label={AYUDA}>
          <Icon name="info" size={14} color="currentColor" />
        </span>
      </div>
      <div className={cn('grid grid-cols-1 gap-3', PERIODOS.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2')} role="radiogroup" aria-label="Resumen del período">
        {PERIODOS.map((p) => (
          <TarjetaPeriodo
            key={p.value}
            p={p}
            activa={periodo === p.value}
            onClick={() => setPeriodo(p.value as Periodo)}
            lineas={lineas}
            moneda={moneda}
            onElegirPeriodo={p.value === 'mes' ? () => setElegir(true) : undefined}
          />
        ))}
      </div>
      {/* Se monta al abrir: parte de los meses aplicados en ese momento. */}
      {elegir && <PeriodoDrawer open onClose={() => setElegir(false)} meses={meses} onAplicar={setMeses} />}
    </div>
  )
}

interface TarjetaPeriodoProps {
  p: (typeof PERIODOS)[number]
  activa: boolean
  onClick: () => void
  lineas: V3Linea[]
  moneda: Moneda
  /** Solo el primer período: abre el drawer de meses (el botón aparece con la tarjeta elegida). */
  onElegirPeriodo?: () => void
}

/** Tarjeta de un período: monto real (único valor en negrita), % de los ingresos y las tres variaciones en texto,
 * con la base de comparación en el tooltip de cada fila. La activa lleva borde de acento y su radio marcado. */
function TarjetaPeriodo({ p, activa, onClick, lineas, moneda, onElegirPeriodo }: TarjetaPeriodoProps) {
  const m = medir(lineas, p.value as Periodo)
  const filas: FilaVariacion[] = [
    { label: 'Var. vs plan', base: `Plan ${fmtMonto(m.plan, moneda)}`, monto: m.desv, pct: m.desvPct },
    ...(esCerrado() ? [] : [{ label: `Var. vs ${FCST_CIERRE}`, base: `${FCST_CIERRE} ${fmtMonto(m.ufc, moneda)}`, monto: m.desvFc, pct: m.desvFcPct }]),
    { label: 'Var. vs año anterior', base: `Año anterior ${fmtMonto(m.ant, moneda)}`, monto: m.varAnt, pct: m.varPct },
  ]
  return (
    <div className="relative min-w-0">
      <TarjetaVariaciones
        titulo={p.label}
        detalle={p.detalle}
        valor={m.valor}
        moneda={moneda}
        extra={<PesoIngresos lineas={lineas} periodo={p.value as Periodo} />}
        filas={filas}
        activa={activa}
        onClick={onClick}
      />
      {activa && onElegirPeriodo && (
        <button
          type="button"
          onClick={onElegirPeriodo}
          className="absolute top-2 right-3 flex items-center gap-1.5 rounded-lg border border-info-line bg-white px-2 py-1 text-label font-medium text-primary hover:bg-surface-hover"
        >
          <Icon name="calendar" size={13} />
          Elegir período
        </button>
      )}
    </div>
  )
}
