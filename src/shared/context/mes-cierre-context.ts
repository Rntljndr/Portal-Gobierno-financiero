import { createContext } from 'react'

/** Cierre contable registrado: mes ("Diciembre 2026"), fecha legible y quién lo hizo. */
export interface CierreRegistrado {
  mes: string
  fecha: string
  usuario: string
}

/** Cierre de año ejecutado desde Reales. */
export interface CierreAnio {
  anio: number
  fecha: string
  usuario: string
}

export interface MesCierreStore {
  /** Hay al menos un cierre contable hecho. */
  mesCerrado: boolean
  /** Cierres contables hechos, en orden; el último es el mes publicado más reciente. */
  cierres: CierreRegistrado[]
  /** Mes abierto en Preliminares (índice de PRELIM_MESES). Igual a su largo cuando diciembre ya tiene cierre contable. */
  mesIndex: number
  cerrarMes: (mes: string) => void
  /** Cierre de año hecho, o null mientras el ejercicio sigue en curso. */
  cierreAnio: CierreAnio | null
  cerrarAnio: (anio: number) => void
}

export const MesCierreContext = createContext<MesCierreStore | null>(null)
