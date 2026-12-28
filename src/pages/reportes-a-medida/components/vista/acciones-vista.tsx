import { Button, Icon } from '@/shared/ui'
import type { ProyectoReporte } from '../../lib/proyectos-datos'
import type { Reporte } from '../../lib/reportes-data'
import { DescargarReporte } from './descargar-reporte'

interface AccionesVistaProps {
  reporte: Reporte
  lista: ProyectoReporte[]
  gestiona: boolean
  editando: boolean
  onEditarDiseno: () => void
  onAgregarAMios: () => void
  onCompartir: (r: Reporte) => void
  onEliminar: (r: Reporte) => void
}

/** Botones del encabezado. Reporte público: Descargar, Agregar a mis reportes personales y Compartir (Control de
 * Gestión además lo edita y lo elimina). Reporte personal: Descargar, Compartir, Editar y Eliminar. */
export function AccionesVista({ reporte: r, lista, gestiona, editando, onEditarDiseno, onAgregarAMios, onCompartir, onEliminar }: AccionesVistaProps) {
  const publico = r.estado === 'Publicado'
  const compartir = (
    <Button variant="outline" onClick={() => onCompartir(r)}>
      <Icon name="send" size={14} color="currentColor" /> Compartir
    </Button>
  )
  const gestion = gestiona && (
    <>
      <Button variant={publico ? 'outline' : 'primary'} onClick={onEditarDiseno} disabled={editando}>
        <Icon name="edit" size={14} color="currentColor" /> Editar
      </Button>
      <Button variant="outline" onClick={() => onEliminar(r)} disabled={editando} className="border-destructive-line text-destructive hover:bg-destructive-surface">
        <Icon name="trash" size={14} color="currentColor" /> Eliminar
      </Button>
    </>
  )
  return (
    <>
      <DescargarReporte reporte={r} lista={lista} />
      {publico ? (
        <>
          <Button onClick={onAgregarAMios}>
            <Icon name="plus" size={14} color="currentColor" /> Agregar a mis reportes personales
          </Button>
          {compartir}
        </>
      ) : (
        compartir
      )}
      {gestion}
    </>
  )
}
