import type { VistaMoneda } from './moneda'
import type { Rol } from './perimetro'
import type { DetalleEstado } from './vistas'
import type { GrupoRubro, Periodo } from './medida'

/** Selección del reporte que se conserva al ir a otra sección y volver (por visión, durante la sesión): país,
 * período, rubro, moneda, filtros y vista del detalle. No es "guardar vista" (Configuraciones), que tiene nombre. */
export interface Memoria {
  pais?: string
  periodo: Periodo
  rubros: GrupoRubro[]
  vistaMoneda: VistaMoneda
  detalle: DetalleEstado
}

// v2: columnas del detalle y rubro de una opción (propuesta de carga cognitiva); evita restaurar el formato anterior.
const clave = (rol: Rol) => `reporte-ejercicio-curso:v2:${rol}`

export function leerMemoria(rol: Rol): Memoria | null {
  try {
    const v = sessionStorage.getItem(clave(rol))
    return v ? (JSON.parse(v) as Memoria) : null
  } catch {
    return null
  }
}

export function guardarMemoria(rol: Rol, m: Memoria) {
  try {
    sessionStorage.setItem(clave(rol), JSON.stringify(m))
  } catch {
    // Sin almacenamiento: la selección vale mientras se esté en la pantalla.
  }
}
