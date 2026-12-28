import type { Dispatch, SetStateAction } from 'react'
import { conBloques, hoy, siguienteId, USUARIO_ACTUAL, type Reporte } from './reportes-data'
import { bloquesDe, type Bloque } from './bloques'
import type { NuevoReporte } from '../components/crear-reporte-drawer'

/** Crear, editar, duplicar, publicar, enviar y eliminar reportes. Cada acción avisa con un toast. */
export function useAccionesReportes(reportes: Reporte[], setReportes: Dispatch<SetStateAction<Reporte[]>>, avisar: (m: string) => void) {
  /** Devuelve el id del reporte creado, para abrirlo. */
  const crear = (n: NuevoReporte) => {
    const id = siguienteId(reportes)
    setReportes((prev) => [
      conBloques({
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
        bloques: n.bloques,
        pais: n.pais,
      }),
      ...prev,
    ])
    avisar(n.publicar ? 'Reporte creado y publicado en Reportes públicos' : 'Reporte guardado en tu espacio personal')
    return id
  }

  /** Copia el reporte (con todos sus bloques) al espacio personal. Devuelve el id de la copia, para abrirla. */
  const duplicar = (r: Reporte) => {
    const id = siguienteId(reportes)
    setReportes((prev) => [{ ...r, id, titulo: `${r.titulo} (copia)`, autor: USUARIO_ACTUAL, actualizado: hoy(), vistas: 0, estado: 'Borrador', mio: true, bloques: r.bloques?.map((b) => ({ ...b })) }, ...prev])
    avisar('Agregado a tus reportes personales: ahí lo puedes editar')
    return id
  }

  const guardarDiseno = (id: string, bloques: Bloque[]) => {
    setReportes((prev) => prev.map((x) => (x.id === id ? { ...x, bloques, actualizado: hoy() } : x)))
    avisar('Cambios guardados')
  }

  const editar = (id: string, n: NuevoReporte) => {
    setReportes((prev) => prev.map((x) => (x.id === id ? rehacerSiCambia(x, { ...x, titulo: n.titulo, objetivo: n.objetivo, area: n.area, fuente: n.fuente, ejercicio: n.ejercicio, plantilla: n.plantilla, actualizado: hoy() }) : x)))
    avisar('Cambios guardados')
  }

  /** Envía el archivo del reporte por correo y, si es Control de Gestión, lo publica o lo quita de públicos. Un solo aviso. */
  const compartir = (r: Reporte, correos: string[], publicado: boolean) => {
    const cambia = publicado !== (r.estado === 'Publicado')
    if (cambia) setReportes((prev) => prev.map((x) => (x.id === r.id ? { ...x, estado: publicado ? 'Publicado' : 'Borrador', actualizado: hoy() } : x)))
    const envio = correos.length === 0 ? '' : correos.length === 1 ? `Enviado a ${correos[0]}` : `Enviado a ${correos.length} personas`
    const publicacion = !cambia ? '' : publicado ? 'publicado en Reportes públicos' : r.mio ? 'quitado de públicos: volvió a tu espacio personal' : `quitado de públicos: volvió al espacio personal de ${r.autor}`
    avisar(envio && publicacion ? `${envio} y ${publicacion}` : envio || `Reporte ${publicacion}`)
  }

  const eliminar = (r: Reporte) => {
    setReportes((prev) => prev.filter((x) => x.id !== r.id))
    avisar('Reporte eliminado')
  }

  return { crear, editar, duplicar, guardarDiseno, compartir, eliminar }
}

/** Si cambió la forma o la fuente, el diseño se rehace con los bloques de la nueva forma. */
function rehacerSiCambia(antes: Reporte, despues: Reporte): Reporte {
  if (antes.plantilla === despues.plantilla && antes.fuente === despues.fuente) return despues
  return { ...despues, bloques: bloquesDe(despues.plantilla, despues.fuente) }
}
