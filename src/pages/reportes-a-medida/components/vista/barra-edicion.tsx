import { Button, Icon } from '@/shared/ui'

interface BarraEdicionProps {
  puedeDeshacer: boolean
  onDatos: () => void
  onAgregar: () => void
  onIa: () => void
  onDeshacer: () => void
  onCancelar: () => void
  onGuardar: () => void
}

/** Barra fija mientras se edita el diseño: cómo se edita y las acciones de agregar, pedir propuesta a la IA y guardar. */
export function BarraEdicion({ puedeDeshacer, onDatos, onAgregar, onIa, onDeshacer, onCancelar, onGuardar }: BarraEdicionProps) {
  return (
    <div className="sticky top-0 z-30 -mx-8 flex flex-wrap items-center gap-3 border-b border-info-line bg-info-surface px-8 py-3">
      <div className="min-w-0 flex-1">
        <div className="text-[13px] font-semibold text-primary">Editando el reporte</div>
        <div className="text-xs text-cs-gris-oscuro">Arrastra desde la manija ⠿ para mover en cualquier dirección · estira desde el borde derecho, el de abajo o la esquina · cambia forma y cantidad arriba de cada bloque</div>
      </div>
      <Button size="sm" variant="outline" onClick={onDatos}>
        <Icon name="edit" size={12} color="currentColor" /> Nombre y datos
      </Button>
      <Button size="sm" variant="outline" onClick={onAgregar}>
        <Icon name="plus" size={12} color="currentColor" /> Agregar datos
      </Button>
      <Button size="sm" variant="outline" onClick={onIa}>
        <Icon name="sparkles" size={12} color="currentColor" /> Proponer con IA
      </Button>
      <Button size="sm" variant="ghost" disabled={!puedeDeshacer} onClick={onDeshacer}>
        <Icon name="restore" size={12} color="currentColor" /> Deshacer
      </Button>
      <Button size="sm" variant="outline" onClick={onCancelar}>Cancelar</Button>
      <Button size="sm" onClick={onGuardar}>
        <Icon name="save" size={12} color="currentColor" /> Guardar cambios
      </Button>
    </div>
  )
}
