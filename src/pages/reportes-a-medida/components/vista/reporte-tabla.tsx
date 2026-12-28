import { Link } from 'react-router'
import { Badge } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'
import { TD, TH } from '@/pages/proyectos/pmo/pmo-classes'
import type { ProyectoReporte } from '../../lib/proyectos-datos'
import { brecha, enlaceProyecto, usd } from '../../lib/reporte-calculos'

const BADGE: Record<string, 'success' | 'warning' | 'destructive' | 'neutral'> = { 'Al día': 'success', Completado: 'success', 'En riesgo': 'warning', Atrasado: 'destructive' }
const NUM = 'text-right tabular-nums whitespace-nowrap'

/** Tabla de los proyectos del reporte, con el estilo de las listas de Gestión de Proyectos (sin marco: va dentro de un bloque). */
export function ReporteTabla({ lista }: { lista: ProyectoReporte[] }) {
  return (
      <div className="-mx-5 -mb-5 overflow-x-auto border-t border-border">
        <table className="w-full border-separate border-spacing-0">
          <thead>
            <tr>
              <th className={cn(TH, 'sticky left-0 z-20 w-64 min-w-64 border-r')}>Proyecto</th>
              <th className={TH}>Salud</th>
              <th className={TH}>País</th>
              <th className={TH}>Unidad</th>
              <th className={cn(TH, 'text-right')}>Inversión aprobada</th>
              <th className={cn(TH, 'text-right')}>Gastado</th>
              <th className={cn(TH, 'text-right')}>Avance real</th>
              <th className={cn(TH, 'text-right')}>Esperado</th>
              <th className={cn(TH, 'text-right')}>Beneficios</th>
            </tr>
          </thead>
          <tbody>
            {lista.map((p) => {
              const to = enlaceProyecto(p)
              return (
                <tr key={p.id}>
                  <td className="sticky left-0 z-10 w-64 min-w-64 border-r border-b border-border bg-white px-5 py-4 align-middle">
                    {to ? (
                      <Link to={to} className="text-[12.5px] font-semibold text-primary hover:underline">{p.nombre}</Link>
                    ) : (
                      <span className="text-[12.5px] font-semibold text-foreground">{p.nombre}</span>
                    )}
                    <div className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{p.id} · {p.lider}</div>
                  </td>
                  <td className={TD}><Badge variant={BADGE[p.salud] ?? 'neutral'}>{p.salud}</Badge></td>
                  <td className={TD}>{p.pais}</td>
                  <td className={TD}>{p.unidad}</td>
                  <td className={cn(TD, NUM)}>{usd(p.aprobada)}</td>
                  <td className={cn(TD, NUM)}>{usd(p.gastado)}</td>
                  <td className={cn(TD, NUM, brecha(p) > 10 && 'font-semibold text-destructive')}>{p.avance} %</td>
                  <td className={cn(TD, NUM, 'text-muted-foreground')}>{p.esperado} %</td>
                  <td className={cn(TD, NUM)}>{usd(p.beneficios)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
  )
}
