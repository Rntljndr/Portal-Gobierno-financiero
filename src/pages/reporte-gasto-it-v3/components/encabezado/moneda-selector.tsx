import { SegmentedTabs } from '@/shared/ui'
import type { V3Pais } from '@/data/gasto-it-v3'
import { monedaLocalDisponible, VISTAS_MONEDA, type VistaMoneda } from '../../lib'

interface MonedaSelectorProps {
  value: VistaMoneda
  pais: V3Pais | 'todos'
  /** La Visión Negocio no usa Origen ML (solo Destino USD o Destino ML). */
  conOrigen: boolean
  /** Destino ML con todos los países (cada país en su moneda); no aplica donde se totaliza (Gestión del gasto). */
  localConTodos: boolean
  /** Las monedas locales quedan disponibles aunque no haya país: al elegirlas, la página elige uno. */
  paisAuto?: boolean
  /** Rótulo del selector (por defecto "Ver montos por"). */
  etiqueta?: string
  onChange: (v: VistaMoneda) => void
}

/** Mismo componente que el Reporte Negocio ("Ver montos por" + SegmentedTabs). Origen ML pide un país; Destino ML
 * con todos los países muestra cada país en su propia moneda, sin totalizar. */
export function MonedaSelector({ value, pais, conOrigen, localConTodos, paisAuto = false, etiqueta = 'Ver montos por', onChange }: MonedaSelectorProps) {
  const local = paisAuto || monedaLocalDisponible(pais)
  // Con "Todos los países", Destino ML muestra cada país en su moneda (sin totalizar); Origen ML pide un país.
  const opciones = VISTAS_MONEDA.filter((o) => conOrigen || o.value !== 'origen').map((o) => ({
    ...o,
    disabled: !local && (o.value === 'origen' || (o.value === 'destino' && !localConTodos)),
    title: !local && o.value !== 'usd' ? 'Elige un país para ver esta moneda local' : undefined,
  }))
  return (
    <div className="flex items-center gap-3">
      <div className="text-xs font-bold text-primary">{etiqueta}</div>
      <SegmentedTabs<VistaMoneda> value={value} onChange={onChange} options={opciones} />
    </div>
  )
}
