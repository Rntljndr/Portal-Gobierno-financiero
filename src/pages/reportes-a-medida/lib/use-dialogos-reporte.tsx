import { useState } from 'react'
import { useRole } from '@/shared/context/use-role'
import type { Reporte } from './reportes-data'
import type { useAccionesReportes } from './use-acciones-reportes'
import { permisosReporte } from './archivo-reporte'
import { CompartirReporteDrawer } from '../components/compartir-reporte-drawer'
import { CrearReporteDrawer } from '../components/crear-reporte-drawer'
import { EliminarReporteModal } from '../components/eliminar-reporte-modal'

type Acciones = ReturnType<typeof useAccionesReportes>

/** Compartir, editar y eliminar un reporte: el estado de los tres diálogos y sus elementos, para la lista y la vista. */
export function useDialogosReporte(acciones: Acciones, alEliminar?: (r: Reporte) => void) {
  const esCdg = useRole().role === 'cdg'
  const [compartiendo, setCompartiendo] = useState<Reporte | null>(null)
  const [editando, setEditando] = useState<Reporte | null>(null)
  const [eliminando, setEliminando] = useState<Reporte | null>(null)

  const dialogos = (
    <>
      <CompartirReporteDrawer
        reporte={compartiendo}
        onClose={() => setCompartiendo(null)}
        onCompartir={(r, correos, publicado) => {
          acciones.compartir(r, correos, publicado)
          setCompartiendo(null)
        }}
      />
      <CrearReporteDrawer
        open={!!editando}
        editando={editando}
        onClose={() => setEditando(null)}
        onGuardar={(n) => {
          if (editando) acciones.editar(editando.id, n)
          setEditando(null)
        }}
      />
      <EliminarReporteModal
        reporte={eliminando}
        onClose={() => setEliminando(null)}
        onConfirm={(r) => {
          acciones.eliminar(r)
          setEliminando(null)
          alEliminar?.(r)
        }}
      />
    </>
  )

  return {
    esCdg,
    puedeGestionar: (r: Reporte) => permisosReporte(r, esCdg).editar,
    onCompartir: setCompartiendo,
    onEditar: setEditando,
    onEliminar: setEliminando,
    dialogos,
  }
}
