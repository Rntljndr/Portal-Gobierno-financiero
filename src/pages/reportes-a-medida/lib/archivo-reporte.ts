import { AREAS, FUENTES, PLANTILLAS, hoy, type Fuente, type Plantilla, type Reporte } from './reportes-data'
import { descargarArchivo, nombreArchivo } from './reporte-calculos'
import { CATALOGO, type Bloque } from './bloques'

/** Formato del archivo de un reporte: guarda cómo está armado, con su diseño de bloques (no los datos), para que otra persona lo suba en
 * «Crear reporte» y vea la misma vista con los datos que tiene permiso de ver. */
const FORMATO = 'reporte-a-medida'
export const EXTENSION = '.reporte.json'

export interface ArchivoReporte {
  titulo: string
  objetivo: string
  area: string
  fuente: Fuente
  ejercicio: number
  plantilla: Plantilla
  autor: string
  exportado: string
  bloques?: Bloque[]
  pais?: string
}

export const nombreDelArchivo = (r: Reporte) => `${nombreArchivo(r.titulo)}${EXTENSION}`

export function contenidoArchivo(r: Reporte) {
  const archivo: ArchivoReporte = { titulo: r.titulo, objetivo: r.objetivo, area: r.area, fuente: r.fuente, ejercicio: r.ejercicio, plantilla: r.plantilla, autor: r.autor, exportado: hoy(), bloques: r.bloques, pais: r.pais }
  return JSON.stringify({ formato: FORMATO, version: 1, reporte: archivo }, null, 2)
}

export function descargarReporte(r: Reporte) {
  descargarArchivo(nombreDelArchivo(r), contenidoArchivo(r), 'application/json')
}

/** Lee un archivo descargado del portal. Devuelve null si no es un reporte a medida válido. */
export function leerArchivoReporte(texto: string): ArchivoReporte | null {
  try {
    const json = JSON.parse(texto) as { formato?: string; reporte?: Partial<ArchivoReporte> }
    const r = json.reporte
    if (json.formato !== FORMATO || !r || typeof r.titulo !== 'string' || !r.titulo.trim()) return null
    if (!FUENTES.includes(r.fuente as Fuente) || !PLANTILLAS.some((p) => p.value === r.plantilla)) return null
    return {
      titulo: r.titulo.trim(),
      objetivo: typeof r.objetivo === 'string' ? r.objetivo : '',
      area: AREAS.includes(r.area ?? '') ? (r.area as string) : AREAS[0],
      fuente: r.fuente as Fuente,
      ejercicio: Number(r.ejercicio) || new Date().getFullYear(),
      plantilla: r.plantilla as Plantilla,
      autor: typeof r.autor === 'string' ? r.autor : 'Otro usuario',
      exportado: typeof r.exportado === 'string' ? r.exportado : '',
      bloques: Array.isArray(r.bloques) ? r.bloques.filter((b) => b && b.tipo in CATALOGO) : undefined,
      pais: typeof r.pais === 'string' ? r.pais : undefined,
    }
  } catch {
    return null
  }
}

/** Qué puede hacer el usuario con un reporte. Los públicos los controla Control de Gestión; los personales, su dueño. */
export function permisosReporte(r: Reporte, esCdg: boolean) {
  const publico = r.estado === 'Publicado'
  const gestiona = publico ? esCdg : r.mio
  return { editar: gestiona, eliminar: gestiona, publicar: esCdg }
}
