import { useState } from 'react'
import { Icon } from '@/shared/ui'
import type { ForecastN4Linea } from '@/data/forecast-lineas'
import { ForecastJustificacionDrawer } from './forecast-justificacion-drawer'

const th = 'p-[9px_8px] text-left text-[10.5px] font-bold tracking-[0.04em] text-muted-foreground uppercase whitespace-nowrap border-b-2 border-border bg-[#F4F6FB]'
const td = 'p-[10px_8px] text-[12px] whitespace-nowrap text-cs-gris-oscuro'

/** Justificación y Editar al final de la tabla N4. La justificación del desvío y el envío a Control de Gestión
 * van a nivel N4 (Revisión Reportería, 30-oct): Control de Gestión los revisa aquí. */
export function ForecastN4AccionesHeaderCell() {
  return (
    <>
      <th className={th}>Justificación</th>
      <th className={th}>Editar</th>
    </>
  )
}

interface ForecastN4AccionesCellProps {
  n4: ForecastN4Linea
  /** Abre "Asignación de monto" (montos y justificación del N4) — ausente en solo lectura. */
  onEditar?: () => void
}

export function ForecastN4AccionesCell({ n4, onEditar }: ForecastN4AccionesCellProps) {
  const [verJustificacion, setVerJustificacion] = useState(false)
  const justificado = Object.values(n4.notas).some((n) => !!n.justificacion)
  return (
    <>
      <td className={td}>
        {justificado ? (
          <button type="button" onClick={() => setVerJustificacion(true)} className="font-semibold text-success underline-offset-2 hover:underline">
            Sí
          </button>
        ) : (
          <span className="text-muted-foreground">—</span>
        )}
        <ForecastJustificacionDrawer linea={verJustificacion ? { codigo: n4.n4Codigo, nombre: n4.n4Nombre, notas: n4.notas } : undefined} onClose={() => setVerJustificacion(false)} />
      </td>
      <td className={td}>
        {onEditar ? (
          <button type="button" onClick={onEditar} aria-label="Asignar montos y justificar" title="Asignar montos y justificar" className="text-primary hover:text-primary-hover">
            <Icon name="edit" size={14} color="currentColor" />
          </button>
        ) : (
          '—'
        )}
      </td>
    </>
  )
}
