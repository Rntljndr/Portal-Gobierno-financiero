import { Drawer } from '@/shared/ui'
import { monthKeys, monthLabels } from '@/data/reporteria'
import type { ForecastMesNota } from '@/data/forecast-lineas'

interface ForecastJustificacionDrawerProps {
  /** Servicio N4 cuya justificación se muestra (código, nombre y notas por mes). */
  linea: { codigo: string; nombre: string; notas: Record<string, ForecastMesNota> } | undefined
  onClose: () => void
}

/** "Justificación de Desvío": se abre desde el "Sí" de la columna Justificación del N4 — detalla, mes a mes, la
 * justificación y el comentario ingresados al asignar montos (el texto del motivo no se muestra en la tabla). */
export function ForecastJustificacionDrawer({ linea, onClose }: ForecastJustificacionDrawerProps) {
  const entradas = linea
    ? monthKeys.map((k, i) => ({ mes: monthLabels[i], nota: linea.notas[k] })).filter((e): e is { mes: string; nota: ForecastMesNota } => !!e.nota?.justificacion)
    : []

  return (
    <Drawer open={!!linea} onClose={onClose} title="Justificación de Variación" subtitle={linea ? `${linea.codigo} · ${linea.nombre}` : undefined}>
      <div className="flex flex-col gap-4">
        {entradas.map(({ mes, nota }) => (
          <div key={mes} className="border-b border-border pb-4 last:border-b-0 last:pb-0">
            <div className="text-[12px] font-bold text-foreground">{mes}</div>
            <div className="mt-1 text-[12.5px] text-cs-gris-oscuro">{nota.justificacion}</div>
            {nota.comentario && <div className="mt-1.5 rounded-md bg-[#F8F9FD] p-[8px_10px] text-[12px] text-cs-gris-oscuro italic">"{nota.comentario}"</div>}
          </div>
        ))}
      </div>
    </Drawer>
  )
}
