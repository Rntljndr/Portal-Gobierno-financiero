import { useEffect } from 'react'
import { FilterButton } from '@/shared/ui'
import { V3_FLAG, V3_PAISES_AZ, type V3Pais } from '@/data/gasto-it-v3'
import { FILTROS_PRELIMINARES, PAIS_USUARIO } from '../../lib'
import { MonedaSelector } from '../encabezado/moneda-selector'
import { FiltrosCompacto } from '../encabezado/filtros-compacto'
import type { useReporteEstado } from '../../lib/use-reporte-estado'

/** Barra de Seguimiento de preliminares y del forecast (validación con usuarios, nov 2026): el país se elige en una fila propia y se
 * conserva al cambiar de moneda; la moneda solo cambia cómo se expresan los montos. "Todos" solo existe en Destino USD:
 * en Origen ML y Destino ML se ve un país (si venía "Todos", el del usuario). Debajo, filtros combinables
 * (organización, naturaleza del gasto y PEP) que se aplican a todo el reporte. */
export function BarraPreliminares({ s }: { s: ReturnType<typeof useReporteEstado> }) {
  const { alcance } = s
  const filtros = s.detalle.filtros
  const local = s.vistaMoneda !== 'usd'
  // También al entrar con un enlace en moneda local y "Todos".
  useEffect(() => {
    if (local && alcance.pais === 'todos') s.cambiarAlcance({ pais: PAIS_USUARIO })
  }, [local, alcance.pais, s])
  return (
    <div className="sticky top-0 z-20 -mx-8 border-b border-border-table bg-background/95 px-8 py-3 backdrop-blur">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {!local && (
            <FilterButton size="sm" active={alcance.pais === 'todos'} onClick={() => s.cambiarAlcance({ pais: 'todos' })} title="Todos los países, en USD">
              Todos
            </FilterButton>
          )}
          {V3_PAISES_AZ.map((p: V3Pais) => (
            <FilterButton key={p} size="sm" active={alcance.pais === p} onClick={() => s.cambiarAlcance({ pais: p })}>
              <span className="text-base leading-none">{V3_FLAG[p]}</span>
              {p}
            </FilterButton>
          ))}
        </div>
        <div className="flex flex-col items-end gap-0.5">
          <MonedaSelector value={s.vistaMoneda} pais={alcance.pais} conOrigen localConTodos={false} paisAuto etiqueta="Moneda de los montos" onChange={(v) => {
              if (v !== 'usd' && alcance.pais === 'todos') s.cambiarAlcance({ pais: PAIS_USUARIO })
              s.setVistaMoneda(v)
            }}
          />
          <span className="text-xxs text-muted-foreground">Cambia la moneda, no filtra países: el país elegido se mantiene.</span>
        </div>
      </div>
      <FiltrosCompacto filtros={filtros} onFiltros={(f) => s.setDetalle({ ...s.detalle, filtros: f })} dims={FILTROS_PRELIMINARES} />
    </div>
  )
}
