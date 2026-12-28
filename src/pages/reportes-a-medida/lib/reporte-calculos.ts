import { formatCompact } from '@/shared/lib/format'
import { PROYECTOS, type ProyectoReporte } from './proyectos-datos'
import type { Fuente } from './reportes-data'

export interface FiltrosVista {
  pais: string
  unidad: string
}

export const TODOS = 'Todos'
export const PAISES = [...new Set(PROYECTOS.map((p) => p.pais))]
export const UNIDADES = [...new Set(PROYECTOS.map((p) => p.unidad))]
export const usd = (n: number) => `US$ ${formatCompact(n)}`

/** Proyectos que entran al reporte según su fuente y los filtros de la vista. Beneficios mira lo que ya se ejecuta o se implementó. */
export function proyectosDelReporte(fuente: Fuente, f: FiltrosVista): ProyectoReporte[] {
  return PROYECTOS.filter(
    (p) =>
      (fuente === 'Beneficios' ? p.etapa !== 'Planificación' : p.etapa === fuente) &&
      (f.pais === TODOS || p.pais === f.pais) &&
      (f.unidad === TODOS || p.unidad === f.unidad),
  )
}

/** Puntos de avance que le faltan al proyecto para estar donde debería (negativo = va adelantado). */
export const brecha = (p: ProyectoReporte) => p.esperado - p.avance

export function totales(lista: ProyectoReporte[]) {
  const suma = (k: 'aprobada' | 'gastado' | 'comprometido' | 'beneficios') => lista.reduce((t, p) => t + p[k], 0)
  const aprobada = suma('aprobada')
  const gastado = suma('gastado')
  const promedio = (k: 'avance' | 'esperado' | 'implementacion') => (lista.length ? Math.round(lista.reduce((t, p) => t + p[k], 0) / lista.length) : 0)
  return {
    proyectos: lista.length,
    aprobada,
    gastado,
    comprometido: suma('comprometido'),
    beneficios: suma('beneficios'),
    ejecucion: aprobada ? Math.round((gastado / aprobada) * 100) : 0,
    avance: promedio('avance'),
    esperado: promedio('esperado'),
    implementacion: promedio('implementacion'),
    alerta: lista.filter((p) => p.salud === 'En riesgo' || p.salud === 'Atrasado').length,
  }
}

const ORDEN_SALUD = ['Al día', 'Completado', 'En riesgo', 'Atrasado', 'Pendiente', 'Borrador', 'Rechazado']

export function porSalud(lista: ProyectoReporte[]) {
  return ORDEN_SALUD.map((salud) => ({ salud, cantidad: lista.filter((p) => p.salud === salud).length })).filter((s) => s.cantidad > 0)
}

const MESES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']

/** Avance promedio real y esperado mes a mes del año: cada proyecto avanza de forma pareja hasta su valor de hoy. */
export function evolucionMensual(lista: ProyectoReporte[]) {
  const t = totales(lista)
  return MESES.map((label, i) => {
    const f = (i + 1) / MESES.length
    return { mes: String(i + 1), label, plan: Math.round(t.avance * f), fBase: Math.round(t.esperado * f) }
  })
}

/** Descarga los proyectos del reporte como CSV (separador «;», como lo abre Excel en Chile). */
export function descargarCsv(nombre: string, lista: ProyectoReporte[]) {
  const columnas: [string, (p: ProyectoReporte) => string | number][] = [
    ['ID', (p) => p.id],
    ['Proyecto', (p) => p.nombre],
    ['Etapa', (p) => p.etapa],
    ['Salud', (p) => p.salud],
    ['País', (p) => p.pais],
    ['Unidad', (p) => p.unidad],
    ['Líder', (p) => p.lider],
    ['Inversión aprobada (US$)', (p) => p.aprobada],
    ['Gastado (US$)', (p) => p.gastado],
    ['Avance real (%)', (p) => p.avance],
    ['Avance esperado (%)', (p) => p.esperado],
    ['Beneficios esperados (US$)', (p) => p.beneficios],
  ]
  const filas = [columnas.map((c) => c[0]), ...lista.map((p) => columnas.map((c) => c[1](p)))]
  const csv = filas.map((f) => f.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(';')).join('\n')
  descargarArchivo(`${nombreArchivo(nombre)}.csv`, `\uFEFF${csv}`, 'text/csv;charset=utf-8')
}

/** Nombre de archivo sin tildes ni espacios. */
export function nombreArchivo(nombre: string) {
  return nombre.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').toLowerCase()
}

export function descargarArchivo(nombre: string, contenido: string, tipo: string) {
  const url = URL.createObjectURL(new Blob([contenido], { type: tipo }))
  const a = document.createElement('a')
  a.href = url
  a.download = nombre
  a.click()
  URL.revokeObjectURL(url)
}

/** Ficha del proyecto en su etapa (Implementados no tiene ficha propia). */
export function enlaceProyecto(p: ProyectoReporte) {
  if (p.etapa === 'Cartera Activa') return `/proyectos/cartera-activa/${p.id}`
  if (p.etapa === 'Planificación') return `/proyectos/planificacion/propuesta/${p.id}`
  return null
}
