import { cn } from '@/shared/lib/utils'
import { desvioDe } from '../../lib/umbral'

/** Ancho mínimo visible (en % de la mitad de la barra) para que el color se vea aunque el monto sea chico. */
const MIN_VISIBLE = 6

/** Barra divergente delgada con el cero marcado al centro (8px, como ProgressBar/Theme): rojo hacia la derecha si va sobre plan, verde
 * hacia la izquierda si va bajo plan, siempre con un mínimo visible; sin barra solo si el desvío es 0. */
export function BarraDesvio({ monto, maxAbs, pct }: { monto: number; maxAbs: number; pct?: number }) {
  // Rojo o verde solo si el desvío supera el umbral; bajo él, gris (mismo criterio que la cifra de la fila).
  // Sin `pct` (reportes de Seguimiento) se mantiene la regla por signo.
  const d = pct === undefined ? (monto > 0 ? 'sobre' : monto < 0 ? 'bajo' : 'neutro') : desvioDe(pct)
  const w = monto === 0 ? 0 : Math.max((Math.abs(monto) / maxAbs) * 50, (MIN_VISIBLE / 100) * 50)
  const sobre = monto > 0
  return (
    <div className="relative h-2 rounded-full bg-chart-track" aria-hidden>
      {/* Cero: línea del mismo alto que la barra y, sobre ella, un triángulo que apunta al centro. */}
      <div className="absolute inset-y-0 left-1/2 z-10 w-0.5 -translate-x-1/2 bg-cs-gris-oscuro" />
      <div className="absolute -top-[6px] left-1/2 size-0 -translate-x-1/2 border-x-[4px] border-t-[5px] border-x-transparent border-t-cs-gris-oscuro" />
      {w > 0 && <div className={cn('absolute inset-y-0 rounded-full', d === 'sobre' ? 'bg-desvio-sobre' : d === 'bajo' ? 'bg-desvio-bajo' : 'bg-border-strong')} style={{ width: `${w}%`, left: sobre ? '50%' : `${50 - w}%` }} />}
    </div>
  )
}
