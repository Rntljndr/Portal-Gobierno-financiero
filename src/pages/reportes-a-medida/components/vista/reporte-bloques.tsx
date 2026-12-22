import { Link } from 'react-router'
import { Card, ProgressBar } from '@/shared/ui'
import type { ProyectoReporte } from '../../lib/proyectos-datos'
import { brecha, enlaceProyecto, porSalud } from '../../lib/reporte-calculos'

const VARIANTE_SALUD: Record<string, 'info' | 'success' | 'warning' | 'error'> = { 'Al día': 'success', Completado: 'success', 'En riesgo': 'warning', Atrasado: 'error' }

/** Cuántos proyectos hay en cada estado de salud, como parte del total. */
export function ReporteSalud({ lista }: { lista: ProyectoReporte[] }) {
  return (
    <Card className="min-w-0 space-y-4 p-5">
      <h3 className="font-semibold text-primary">Salud de los proyectos</h3>
      {porSalud(lista).map((s) => (
        <ProgressBar key={s.salud} label={s.salud} value={(s.cantidad / lista.length) * 100} valueLabel={`${s.cantidad} de ${lista.length}`} variant={VARIANTE_SALUD[s.salud] ?? 'info'} />
      ))}
    </Card>
  )
}

/** Avance real de cada proyecto con una marca en el avance esperado. Ordenado por brecha: primero los que más atrasan. */
export function ReporteAvance({ lista, titulo, limite }: { lista: ProyectoReporte[]; titulo: string; limite?: number }) {
  const orden = [...lista].sort((a, b) => brecha(b) - brecha(a)).slice(0, limite)
  return (
    <Card className="min-w-0 space-y-4 p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-semibold text-primary">{titulo}</h3>
        <span className="text-xs text-muted-foreground">La marca negra es el avance esperado a la fecha</span>
      </div>
      {orden.map((p, i) => {
        const b = brecha(p)
        const to = enlaceProyecto(p)
        return (
          <div key={p.id}>
            <div className="mb-1 flex items-baseline justify-between gap-3 text-xs">
              {to ? (
                <Link to={to} className="min-w-0 truncate font-semibold text-primary hover:underline">
                  {i + 1}. {p.nombre}
                </Link>
              ) : (
                <span className="min-w-0 truncate font-semibold text-foreground">
                  {i + 1}. {p.nombre}
                </span>
              )}
              <span className={b > 10 ? 'shrink-0 font-semibold text-destructive' : b > 0 ? 'shrink-0 font-semibold text-warning' : 'shrink-0 text-success'}>
                {p.avance} % · {b > 0 ? `${b} pts atrasado` : 'al día'}
              </span>
            </div>
            <ProgressBar value={p.avance} marker={p.esperado} variant={b > 10 ? 'error' : b > 0 ? 'warning' : 'success'} />
          </div>
        )
      })}
    </Card>
  )
}
