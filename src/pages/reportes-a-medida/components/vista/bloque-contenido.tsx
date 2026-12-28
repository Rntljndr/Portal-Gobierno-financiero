import { Icon } from '@/shared/ui'
import type { ProyectoReporte } from '../../lib/proyectos-datos'
import type { Fuente } from '../../lib/reportes-data'
import { CATALOGO, type Bloque } from '../../lib/bloques'
import { evolucionMensual, totales, usd } from '../../lib/reporte-calculos'
import { conclusiones, serieDe } from '../../lib/series'
import { Barras, Dona, Lineas, TablaSerie } from './graficos'
import { EvolucionBarras } from './reporte-evolucion'
import { ReporteKpis } from './reporte-kpis'
import { ReporteTabla } from './reporte-tabla'

const COLUMNA: Partial<Record<Bloque['tipo'], string>> = { avance: 'Avance', pais: 'Gastado de lo aprobado', unidad: 'Gastado de lo aprobado', inversion: 'Gastado de lo aprobado', beneficios: 'Beneficio esperado', salud: 'Proyectos' }

/** Lo que va dentro de un bloque según su tipo, su forma y la cantidad de datos. */
export function BloqueContenido({ bloque: b, lista, fuente }: { bloque: Bloque; lista: ProyectoReporte[]; fuente: Fuente }) {
  const forma = CATALOGO[b.tipo].formas.includes(b.forma) ? b.forma : CATALOGO[b.tipo].formas[0]
  if (b.tipo === 'kpis') return <ReporteKpis fuente={fuente} t={totales(lista)} limite={b.limite} />
  if (b.tipo === 'tabla') return <ReporteTabla lista={b.limite ? lista.slice(0, b.limite) : lista} />
  if (b.tipo === 'conclusiones') return <Conclusiones frases={conclusiones(lista, b.limite)} />
  if (b.tipo === 'evolucion') return forma === 'lineas' ? <Lineas meses={evolucionMensual(lista)} /> : <EvolucionBarras lista={lista} />

  const serie = serieDe(b.tipo, lista, b.limite)
  if (serie.puntos.length === 0) return <p className="text-xs text-muted-foreground">Sin datos con estos filtros.</p>
  if (forma === 'tabla') return <TablaSerie serie={serie} columna={COLUMNA[b.tipo] ?? 'Valor'} />
  if (forma === 'dona') {
    const total = b.tipo === 'salud' ? String(lista.length) : usd(serie.puntos.reduce((t, p) => t + p.valor, 0)).replace('US$ ', '$')
    return <Dona serie={b.tipo === 'pais' || b.tipo === 'unidad' ? { puntos: serie.puntos } : serie} total={total} />
  }
  return <Barras serie={serie} marcador={b.tipo === 'avance'} />
}

function Conclusiones({ frases }: { frases: string[] }) {
  return (
    <ul className="space-y-2.5">
      {frases.map((f) => (
        <li key={f} className="flex gap-2.5 text-[13px] leading-relaxed text-foreground">
          <span className="mt-0.5 shrink-0">
            <Icon name="sparkles" size={14} color="var(--color-primary)" />
          </span>
          {f}
        </li>
      ))}
    </ul>
  )
}
