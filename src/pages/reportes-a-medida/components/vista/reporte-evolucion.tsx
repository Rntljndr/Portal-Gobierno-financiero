import { useState } from 'react'
import { Card, ChartBars, type TooltipState } from '@/shared/ui'
import { CHART_H, CHART_W, PAD_L, chartScale } from '@/shared/lib/chart-geometry'
import type { ProyectoReporte } from '../../lib/proyectos-datos'
import { evolucionMensual } from '../../lib/reporte-calculos'

/** Avance promedio real (barra llena) y esperado (barra clara) mes a mes, con el gráfico de barras del portal. */
export function ReporteEvolucion({ lista }: { lista: ProyectoReporte[] }) {
  const [tip, setTip] = useState<TooltipState | null>(null)
  const meses = evolucionMensual(lista)
  const scale = chartScale(meses)
  const m = tip ? meses[tip.mi] : null

  return (
    <Card className="min-w-0 p-5">
      <h3 className="font-semibold text-primary">Evolución del avance</h3>
      <p className="mt-1 text-xs text-muted-foreground">Avance promedio de los proyectos del reporte, por mes.</p>
      <div className="relative mt-3">
        <svg viewBox={`0 0 ${CHART_W} ${CHART_H}`} width="100%" className="block overflow-visible text-[11px]" role="img" aria-label="Avance real y esperado por mes">
          {scale.yTicks.map((v, i) => (
            <g key={i}>
              <line x1={PAD_L} y1={scale.yVal(v)} x2={PAD_L + scale.chartW} y2={scale.yVal(v)} stroke="var(--color-chart-track)" strokeWidth={v === 0 ? 1.5 : 1} />
              <text x={PAD_L - 6} y={scale.yVal(v) + 4} textAnchor="end" fill="var(--color-muted-foreground)" fontSize={9}>
                {v} %
              </text>
            </g>
          ))}
          <ChartBars months={meses} scale={scale} onHover={setTip} />
          {meses.map((x, i) => (
            <text key={x.mes} x={scale.monthCx(i)} y={CHART_H - 20} textAnchor="middle" fill="var(--color-muted-foreground)" fontSize={9}>
              {x.label}
            </text>
          ))}
        </svg>
        {m && tip && (
          <div className="pointer-events-none absolute top-0 z-10 rounded-lg bg-cs-negro px-3 py-2 text-[11px] text-white shadow-lg" style={{ left: `${(scale.monthCx(tip.mi) / CHART_W) * 100}%`, transform: tip.mi > 7 ? 'translateX(-100%)' : 'none' }}>
            <div className="mb-1 font-semibold">{m.label}</div>
            <div>Real: {m.plan} %</div>
            <div className="opacity-75">Esperado: {m.fBase} %</div>
          </div>
        )}
      </div>
      <div className="mt-2 flex gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-primary" /> Avance real</span>
        <span className="flex items-center gap-1.5"><span className="size-2.5 rounded-full bg-primary opacity-40" /> Avance esperado</span>
      </div>
    </Card>
  )
}
