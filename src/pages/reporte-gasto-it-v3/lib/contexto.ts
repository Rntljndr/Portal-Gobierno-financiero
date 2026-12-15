import { createContext, useContext } from 'react'
import type { V3Linea } from '@/data/gasto-it-v3'
import type { Moneda, VistaMoneda } from './moneda'
import type { GrupoRubro, Periodo } from './medida'
import type { Alcance, Rol } from './perimetro'
import type { DimId } from './pivot'

export interface Ajustes {
  tolerancia: number
  /** Punto abierto: si los perfiles IT también ven "Peso sobre la venta". */
  pesoParaIT: boolean
  /** Punto abierto: orden del ranking por desvío en monto o en %. */
  rankingOrden: 'monto' | 'pct'
}

export interface ReporteCtx {
  rol: Rol
  alcance: Alcance
  alcanceLabel: string
  /** Líneas de la selección (visión + país) antes de los filtros: alimentan las opciones de los filtros. */
  lineasBase: V3Linea[]
  /** Todas las líneas del ejercicio (todos los países, sin filtros): la descarga "Todo". */
  lineasTodas: V3Linea[]
  /** Líneas de la selección (visión + país + filtros): alimentan las tarjetas de período y el resumen por rubro. */
  lineas: V3Linea[]
  /** Líneas de la selección acotadas además por el rubro elegido: todo lo que está bajo el resumen por rubro. */
  lineasAbajo: V3Linea[]
  /** Parámetro de lectura (Mes / Acumulado / Proyectado), elegido en las tarjetas superiores. */
  periodo: Periodo
  setPeriodo: (p: Periodo) => void
  /** Meses del primer período (drawer "Elegir período"); null = el último mes cerrado. */
  meses: number[] | null
  setMeses: (m: number[] | null) => void
  /** Rubros elegidos (se pueden combinar, p. ej. Servicios + Nómina); vacío = todos. */
  rubros: GrupoRubro[]
  setRubros: (g: GrupoRubro[]) => void
  /** Cambia el país seleccionado (desde la vista rápida por país). */
  setPais: (p: string) => void
  ajustes: Ajustes
  vistaMoneda: VistaMoneda
  /** Moneda en que se muestran todos los montos (USD, o la moneda local si hay un país seleccionado). */
  moneda: Moneda
  /** Todos los países en Destino ML: cada país en su moneda, sin totalizar. */
  regionLocal: boolean
  /** Las tarjetas de período avisan si están a la vista; si no, la barra fija muestra su versión compacta. */
  marcarPeriodoVisible: (v: boolean) => void
  /** Igual para las tarjetas de rubro: fuera de la vista, el rubro queda fijo en la barra. */
  marcarRubroVisible: (v: boolean) => void
  /** Navegación progresiva: lleva al detalle filtrado por `ruta`. */
  profundizar: (ruta: Partial<Record<DimId, string>>) => void
}

export const ReporteContext = createContext<ReporteCtx | null>(null)

export function useReporte(): ReporteCtx {
  const ctx = useContext(ReporteContext)
  if (!ctx) throw new Error('useReporte fuera de ReporteContext')
  return ctx
}
