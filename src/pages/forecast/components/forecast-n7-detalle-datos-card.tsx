import { useState } from 'react'
import { Icon } from '@/shared/ui'
import { DataField } from '@/pages/servicio-detalle/components/data-field'
import type { ForecastRound } from '@/data/forecast'
import type { ForecastN4Linea, ForecastN7Linea } from '@/data/forecast-lineas'
import type { ForecastIdentidadN7 } from '../lib/forecast-identidad'
import { calcLlavePlanPct } from '../lib/forecast-edit-calc'
import { formatFechaCorta } from '../lib/format-date'

interface ForecastN7DetalleDatosCardProps {
  round: ForecastRound
  n4: ForecastN4Linea
  n7: ForecastN7Linea
  identidad: ForecastIdentidadN7
}

/** Ficha de identidad del PEP N7 (F: "se deben ver como en Datos del servicio" — mismo acordeón que
 * DataAccordion/servicio-detalle, ForecastDatosCard: sin borde divisor entre header y body, header
 * clickeable con chevron, grids de 3 campos, DataField para label/valor. Colapsada por defecto (A9) —
 * el gráfico vive aparte, en su propia sección colapsable ("Gráficos", ver ForecastChartSection). */
export function ForecastN7DetalleDatosCard({ round, n4, n7, identidad }: ForecastN7DetalleDatosCardProps) {
  const [open, setOpen] = useState(false)
  const isManual = n7.tipoActualizacion === 'manual'

  return (
    <div className="mx-8 mb-5 rounded-xl border border-border bg-white">
      <button type="button" onClick={() => setOpen((v) => !v)} className="flex w-full items-center justify-between p-[16px_20px] text-left">
        <span className="text-[15px] font-bold text-primary">Datos del PEP N7</span>
        <Icon name={open ? 'chevron_up' : 'chevron_down'} size={16} color="var(--color-primary)" />
      </button>

      {open && (
        <div className="p-[0_20px_20px]">
          <div className="mb-5 grid grid-cols-3 gap-5">
            <DataField label="Pep" value={n7.n7Codigo} />
            <DataField label="País" value={identidad.pais} />
            <DataField label="Estado" value={identidad.estado} />
          </div>
          <div className="mb-5 grid grid-cols-3 gap-5">
            <DataField label="Área" value={identidad.gerencia} />
            <DataField label="Servicio" value={n4.n4Nombre} />
            <DataField label="Gerencia - Equipo" value={`${identidad.gerenciaPadre} - ${identidad.equipo}`} />
          </div>
          <div className="mb-5 grid grid-cols-3 gap-5">
            <DataField label="Bandera" value={identidad.bandera} />
            <DataField label="Cuenta Contable" value={identidad.cuentaContable} />
            <DataField label="Período" value={`${round.titulo} (${formatFechaCorta(round.fechaInicio)} al ${formatFechaCorta(round.fechaTermino)})`} />
          </div>
          <div className="grid grid-cols-3 gap-5">
            <DataField label="Llave de Distribución Plan" value={`${calcLlavePlanPct(n4.n4Codigo, n7.n7Codigo).toFixed(1)}%`} />
            <DataField label="Llave de Distribución Forecast" value={`${identidad.llaveDistribucionPct.toFixed(1)}%`} />
            <DataField label="Usuario Última Edición" value={isManual ? 'Renato Galecio' : '—'} />
          </div>
        </div>
      )}
    </div>
  )
}
