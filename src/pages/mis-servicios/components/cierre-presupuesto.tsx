import { useState } from 'react'
import { Button, Icon, Modal, Tag } from '@/shared/ui'
import { nextExercise } from '@/data/exercises'

interface CierrePresupuestoProps {
  cerrado: boolean
  onCerrar: () => void
}

/** Cierre del presupuesto del ejercicio en planificación (Control de Gestión): un botón con confirmación. Cerrado,
 * queda la etiqueta y las líneas pasan a solo lectura. El cambio de año del ejercicio en curso ocurre aparte, al
 * cerrar los reales de diciembre. */
export function CierrePresupuesto({ cerrado, onCerrar }: CierrePresupuestoProps) {
  const [confirmar, setConfirmar] = useState(false)
  if (cerrado)
    return (
      <Tag color="green" size="sm">
        <Icon name="lock" size={11} color="currentColor" /> Plan {nextExercise.year} cerrado
      </Tag>
    )
  return (
    <>
      <Button variant="outline" size="sm" className="text-[#B42318]" onClick={() => setConfirmar(true)}>
        <Icon name="lock" size={14} color="currentColor" /> Cerrar plan
      </Button>
      <Modal
        open={confirmar}
        onClose={() => setConfirmar(false)}
        title={`¿Cerrar el plan ${nextExercise.year}?`}
        footer={
          <>
            <Button variant="outline" onClick={() => setConfirmar(false)}>
              Cancelar
            </Button>
            <Button
              variant="primary"
              className="bg-[#B42318] hover:bg-[#961d14]"
              onClick={() => {
                setConfirmar(false)
                onCerrar()
              }}
            >
              Cerrar plan
            </Button>
          </>
        }
      >
        <p className="text-[13px] leading-relaxed text-cs-gris-oscuro">
          Se cierra el período de edición: las líneas quedan en solo lectura y ya no se pueden enviar ni modificar. El Reporte de plan muestra el
          plan cerrado.
        </p>
      </Modal>
    </>
  )
}
