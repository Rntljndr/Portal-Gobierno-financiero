import type { Dispatch, SetStateAction } from 'react'
import { hoy, siguienteId, USUARIO_ACTUAL, type Reporte } from './reportes-data'
import type { NuevoReporte } from '../components/crear-reporte-drawer'

/** Crear, duplicar, publicar y eliminar reportes. Cada acción avisa con un toast. */
export function useAccionesReportes(reportes: Reporte[], setReportes: Dispatch<SetStateAction<Reporte[]>>, avisar: (m: string) => void) {
  /** Devuelve el id del reporte creado, para abrirlo. */
  const crear = (n: NuevoReporte) => {
    const id = siguienteId(reportes)
    setReportes((prev) => [
      {
        id,
        titulo: n.titulo,
        objetivo: n.objetivo,
        autor: USUARIO_ACTUAL,
        area: n.area,
        fuente: n.fuente,
        ejercicio: n.ejercicio,
        plantilla: n.plantilla,
        actualizado: hoy(),
        vistas: 0,
        estado: n.publicar ? 'Publicado' : 'Borrador',
        mio: true,
      },
      ...prev,
    ])
    avisar(n.publicar ? 'Reporte creado y publicado en la biblioteca' : 'Reporte creado como borrador en Mis reportes')
    return id
  }

  const duplicar = (r: Reporte) => {
    setReportes((prev) => [{ ...r, id: siguienteId(prev), titulo: `${r.titulo} (copia)`, autor: USUARIO_ACTUAL, actualizado: hoy(), vistas: 0, estado: 'Borrador', mio: true }, ...prev])
    avisar('Copia creada en Mis reportes')
  }

  const publicar = (r: Reporte) => {
    setReportes((prev) => prev.map((x) => (x.id === r.id ? { ...x, estado: 'Publicado', actualizado: hoy() } : x)))
    avisar('Reporte publicado en la biblioteca del equipo')
  }

  const eliminar = (r: Reporte) => {
    setReportes((prev) => prev.filter((x) => x.id !== r.id))
    avisar('Reporte eliminado')
  }

  return { crear, duplicar, publicar, eliminar }
}
