import type { V3Linea } from '@/data/gasto-it-v3'
import { cn } from '@/shared/lib/utils'
import { claseDesvio, fmtMonto, fmtPct, pesoVenta, type Moneda, type Periodo } from '../../lib'

/** Variación en texto ("+USD 265 K · +1,3 %"), sin chip ni ícono: rojo o verde solo si supera el umbral; si no, en
 * el color de texto secundario. Peso regular salvo que se pida `destacada`. */
export function Variacion({ monto, pct, moneda, destacada = false, umbral, className }: { monto?: number; pct: number; moneda: Moneda; destacada?: boolean; umbral?: number; className?: string }) {
  return (
    <span className={cn('whitespace-nowrap tabular-nums', destacada ? 'font-valor' : 'font-label', claseDesvio(pct, umbral), className)}>
      {monto !== undefined && <>{fmtMonto(monto, moneda, true)} · </>}
      {fmtPct(pct, true)}
    </span>
  )
}

/** % del real sobre los ingresos (el del plan, en el tooltip). */
export function PesoIngresos({ lineas, periodo }: { lineas: V3Linea[]; periodo: Periodo }) {
  const v = pesoVenta(lineas, periodo)
  return (
    <span className="text-label whitespace-nowrap text-muted-foreground tabular-nums" title={`Plan: ${fmtPct(v.plan, false, 2)} de los ingresos`}>
      {fmtPct(v.real, false, 2)} de los ingresos
    </span>
  )
}
