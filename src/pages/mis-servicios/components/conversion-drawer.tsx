import { DimensionTabs, Drawer } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'
import { paisFlag, paisMoneda, paises, tasaCambioHyperion, tasaCambioReal, tasasCambio, type Pais } from '@/data/services'

const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']
const th = 'p-[10px_14px] text-left text-[10.5px] font-bold tracking-[0.05em] text-muted-foreground uppercase bg-surface-elevated'
const td = 'p-[10px_14px] text-[12.5px] border-b border-border tabular-nums'
const fmt = (n: number) => n.toLocaleString('es-CL', { minimumFractionDigits: n < 100 ? 2 : 0, maximumFractionDigits: n < 100 ? 2 : 0 })

interface ConversionDrawerProps {
  pais: Pais | null
  onPais: (p: Pais) => void
  onClose: () => void
  /** Meses con tasa real (ejercicio en curso: los cerrados; cerrado: 12). Sin valor: solo la tasa de presupuesto
   * (ejercicio en planificación). */
  mesesReales?: number
}

/** Tasas de cambio mensuales del país (moneda local por USD 1): la real primero y la de presupuesto. Se puede
 * cambiar de país dentro del drawer. */
export function ConversionDrawer({ pais, onPais, onClose, mesesReales }: ConversionDrawerProps) {
  const conReal = mesesReales !== undefined
  const p = pais ?? paises[0]
  const pres = tasasCambio[p] ?? Array(12).fill(1)
  const promedio = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / (xs.length || 1)
  const cerrados = mesesReales ?? 0
  // Meses sin tasa real: se completan con la tasa de Hyperion (otro color y leyenda al pie).
  const reales = pres.map((_, m) => (m < cerrados ? tasaCambioReal(p, m) : tasaCambioHyperion(p, m)))
  return (
    <Drawer
      open={pais !== null}
      onClose={onClose}
      eyebrow="Conversión"
      title={`Tasas de cambio · ${paisMoneda[p]} por USD 1`}
      subtitle={conReal ? 'Tasa real (Hyperion en los meses sin cierre) y tasa del plan del ejercicio' : 'Tasa del plan del ejercicio'}
    >
      <DimensionTabs
        value={p}
        onChange={onPais}
        options={paises.map((x) => ({ value: x, label: `${paisFlag[x]} ${paisMoneda[x]}` }))}
        className="-mx-[22px] -mt-5 mb-4"
      />
      <table className="w-full border-collapse overflow-hidden rounded-xl border border-border">
        <thead>
          <tr>
            <th className={th}>Mes</th>
            {conReal && <th className={cn(th, 'text-right')}>Real</th>}
            <th className={cn(th, 'text-right')}>Plan</th>
          </tr>
        </thead>
        <tbody>
          {pres.map((t, m) => (
            <tr key={m}>
              <td className={cn(td, 'font-semibold text-foreground')}>{MESES[m]}</td>
              {conReal && <td className={cn(td, 'text-right', m < cerrados ? 'font-bold text-foreground' : 'text-muted-foreground italic')}>{fmt(reales[m])}</td>}
              <td className={cn(td, 'text-right text-cs-gris-oscuro')}>{fmt(t)}</td>
            </tr>
          ))}
          <tr className="bg-surface-elevated font-bold">
            <td className={cn(td, 'text-foreground')}>Promedio</td>
            {conReal && <td className={cn(td, 'text-right text-foreground')}>{fmt(promedio(reales))}</td>}
            <td className={cn(td, 'text-right text-foreground')}>{fmt(promedio(pres))}</td>
          </tr>
        </tbody>
      </table>
      {conReal && cerrados < 12 && (
        <div className="mt-2.5 flex items-center gap-2 text-[11.5px] text-muted-foreground">
          <span className="inline-block size-2.5 rounded-sm bg-muted-foreground/40" />
          <span className="italic">Datos de Hyperion</span> · meses sin tasa real cerrada
        </div>
      )}
    </Drawer>
  )
}
