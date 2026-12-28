import { useState } from 'react'
import { Button, Icon, Toast } from '@/shared/ui'
import { useRole } from '@/shared/context/use-role'
import { useMesCierre } from '@/shared/context/use-mes-cierre'
import { useToast } from '@/shared/lib/use-toast'
import { CierreAnioModal } from './cierre-anio-modal'

/** Botón rojo "Cierre de año" de Reales (solo Control de Gestión y mientras el año siga abierto). */
export function CierreAnioButton({ anio }: { anio: number }) {
  const { role } = useRole()
  const { cierreAnio, cerrarAnio } = useMesCierre()
  const [open, setOpen] = useState(false)
  const toast = useToast()

  if (role !== 'cdg' || cierreAnio?.anio === anio) return <Toast message={toast.message} />

  const confirmar = () => {
    cerrarAnio(anio)
    setOpen(false)
    toast.showToast(`Año ${anio} cerrado. El ejercicio ${anio + 1} pasó a Ejercicio en curso.`)
  }

  return (
    <>
      <Button size="sm" onClick={() => setOpen(true)} className="bg-destructive hover:bg-destructive/90">
        <Icon name="lock" size={12} color="currentColor" /> Cierre de año {anio}
      </Button>
      <CierreAnioModal open={open} anio={anio} onClose={() => setOpen(false)} onConfirm={confirmar} />
    </>
  )
}
