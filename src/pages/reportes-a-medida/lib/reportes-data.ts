import { useEffect, useState } from 'react'
import { bloquesDe, type Bloque } from './bloques'

export type Fuente = 'Cartera Activa' | 'Planificación' | 'Implementados' | 'Beneficios'
export type Plantilla = 'resumen' | 'evolucion' | 'ranking' | 'detalle'
export type EstadoReporte = 'Publicado' | 'Borrador'

export interface Reporte {
  id: string
  titulo: string
  objetivo: string
  autor: string
  area: string
  fuente: Fuente
  ejercicio: number
  plantilla: Plantilla
  actualizado: string
  vistas: number
  estado: EstadoReporte
  mio: boolean
  /** Cómo está armado: bloques en orden, con su forma, ancho y cantidad de datos. */
  bloques?: Bloque[]
  /** País con el que se abre (lo fija el agente cuando se pide un país). */
  pais?: string
}

export const USUARIO_ACTUAL = 'Renato Galecio'
export const FUENTES: Fuente[] = ['Cartera Activa', 'Planificación', 'Implementados', 'Beneficios']
export const AREAS = ['PMO Corporativa', 'Groceries', 'Digital Factory', 'Finanzas', 'Corporación']

export const PLANTILLAS: { value: Plantilla; label: string; descripcion: string }[] = [
  { value: 'resumen', label: 'Resumen ejecutivo', descripcion: 'Salud de la cartera, inversión y beneficios.' },
  { value: 'evolucion', label: 'Evolución', descripcion: 'Avance real contra el esperado, mes a mes.' },
  { value: 'ranking', label: 'Ranking', descripcion: 'Proyectos en riesgo, atrasados o con más desvío.' },
  { value: 'detalle', label: 'Detalle', descripcion: 'Tabla de proyectos con filtros y descarga.' },
]

export interface FiltrosReportes {
  fuente: string
  area: string
  plantilla: string
}

export const SIN_FILTROS: FiltrosReportes = { fuente: '', area: '', plantilla: '' }

export const NOMBRE_PLANTILLA = Object.fromEntries(PLANTILLAS.map((p) => [p.value, p.label])) as Record<Plantilla, string>

/** Reportes publicados por el equipo (datos de ejemplo). */
const BIBLIOTECA: Reporte[] = [
  { id: 'REP-014', titulo: 'Salud de la cartera activa', objetivo: 'Cuántos proyectos están al día, en riesgo o atrasados, por país y unidad.', autor: 'Paula Soto', area: 'PMO Corporativa', fuente: 'Cartera Activa', ejercicio: 2026, plantilla: 'resumen', actualizado: '19/12/2026', vistas: 184, estado: 'Publicado', mio: false },
  { id: 'REP-011', titulo: 'Avance real vs. esperado', objetivo: 'Comparar el avance real de cada proyecto con el esperado a la fecha y su evolución mensual.', autor: 'Martín López', area: 'Digital Factory', fuente: 'Cartera Activa', ejercicio: 2026, plantilla: 'evolucion', actualizado: '16/12/2026', vistas: 97, estado: 'Publicado', mio: false },
  { id: 'REP-009', titulo: 'Proyectos en riesgo y atrasados', objetivo: 'Ranking de los proyectos con mayor brecha de avance y sus próximos pasos.', autor: 'Camila Rojas', area: 'Groceries', fuente: 'Cartera Activa', ejercicio: 2026, plantilla: 'ranking', actualizado: '12/12/2026', vistas: 63, estado: 'Publicado', mio: false },
  { id: 'REP-007', titulo: 'Propuestas en planificación 2027', objetivo: 'Inversión solicitada y beneficios esperados de las propuestas para el comité.', autor: 'Ana Muñoz', area: 'PMO Corporativa', fuente: 'Planificación', ejercicio: 2027, plantilla: 'detalle', actualizado: '05/12/2026', vistas: 212, estado: 'Publicado', mio: false },
  { id: 'REP-005', titulo: 'Beneficios capturados por proyecto', objetivo: 'Beneficios esperados frente a los medidos después de implementar.', autor: 'Lucía Pérez', area: 'Finanzas', fuente: 'Beneficios', ejercicio: 2026, plantilla: 'evolucion', actualizado: '28/11/2026', vistas: 141, estado: 'Publicado', mio: false },
  { id: 'REP-003', titulo: 'Implementados del año', objetivo: 'Proyectos cerrados en el año, inversión final y cumplimiento de métricas.', autor: 'Javier Fuentes', area: 'Corporación', fuente: 'Implementados', ejercicio: 2026, plantilla: 'resumen', actualizado: '20/11/2026', vistas: 58, estado: 'Publicado', mio: false },
]

const PROPIOS: Reporte[] = [
  { id: 'REP-016', titulo: 'Inversión aprobada vs. gastada', objetivo: 'Ver cuánto se ha gastado y comprometido de la inversión aprobada por proyecto.', autor: USUARIO_ACTUAL, area: 'PMO Corporativa', fuente: 'Cartera Activa', ejercicio: 2026, plantilla: 'detalle', actualizado: '21/12/2026', vistas: 0, estado: 'Borrador', mio: true },
]

const CLAVE = 'reportes-a-medida:proyectos-v3'

/** Los públicos traen el reporte completo (la mayor cantidad de información); los propios, el de su forma. */
export const conBloques = (r: Reporte): Reporte => (r.bloques ? r : { ...r, bloques: bloquesDe(r.estado === 'Publicado' ? 'completo' : r.plantilla, r.fuente) })

/** Reportes guardados en el navegador, para que lo creado no se pierda al recargar. */
export function useReportes() {
  const [reportes, setReportes] = useState<Reporte[]>(() => {
    try {
      const guardado = localStorage.getItem(CLAVE)
      return (guardado ? (JSON.parse(guardado) as Reporte[]) : [...PROPIOS, ...BIBLIOTECA]).map(conBloques)
    } catch {
      return [...PROPIOS, ...BIBLIOTECA].map(conBloques)
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(reportes))
    } catch {
      /* sin almacenamiento: queda en memoria */
    }
  }, [reportes])
  return [reportes, setReportes] as const
}

export function hoy() {
  return new Date().toLocaleDateString('es-CL', { day: '2-digit', month: '2-digit', year: 'numeric' }).replaceAll('-', '/')
}

export function siguienteId(reportes: Reporte[]) {
  const max = Math.max(0, ...reportes.map((r) => Number(r.id.split('-')[1]) || 0))
  return `REP-${String(max + 1).padStart(3, '0')}`
}
