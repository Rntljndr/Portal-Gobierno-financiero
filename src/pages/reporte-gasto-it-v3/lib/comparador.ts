import type { DimId } from './pivot'
import { V3_MES_EN_CURSO, V3_MESES_CERRADOS, V3_MESES_LARGOS, v3Gestion, type V3Linea } from '@/data/gasto-it-v3'

/** Herramienta de trabajo de la Gestión del gasto: compara los conceptos del ejercicio en el período que elija
 * el usuario (un mes, el acumulado o el año), como la tabla "Detalle - Plan en curso" de Power BI. */
export type PeriodoComp = 'mes' | 'acum' | 'anio'
export type Concepto = 'plan' | 'ultimo' | 'proyectado' | 'preliminar'

export interface SelComp {
  periodo: PeriodoComp
  /** Índice del mes (0–11) cuando el período es un mes; el mes en curso admite preliminares. */
  mes: number
}

const sum = (xs: number[]) => xs.reduce((s, v) => s + v, 0)

/** Meses que suma la selección. */
export function ventanaComp(sel: SelComp): [number, number] {
  if (sel.periodo === 'mes') return [sel.mes, sel.mes + 1]
  if (sel.periodo === 'acum') return [0, V3_MESES_CERRADOS]
  return [0, 12]
}

/** El preliminar solo existe para el mes en curso (se actualiza desde SAP hasta el cierre). */
export const preliminarDisponible = (sel: SelComp) => sel.periodo === 'mes' && sel.mes === V3_MES_EN_CURSO

/** Rótulo del concepto "proyectado" según la ventana: si es todo cerrado, es real. */
export function rotuloProyectado(sel: SelComp): string {
  const [, b] = ventanaComp(sel)
  if (b <= V3_MESES_CERRADOS) return 'Real'
  if (sel.periodo === 'mes') return 'Forecast en edición'
  return 'Proyectado (real + forecast)'
}

export const ROTULOS: Record<Concepto, string> = { plan: 'Plan', ultimo: 'Último forecast', proyectado: 'Proyectado', preliminar: 'Preliminar' }

export function valor(lineas: V3Linea[], c: Concepto, sel: SelComp): number {
  const [a, b] = ventanaComp(sel)
  if (c === 'plan') return sum(lineas.map((l) => sum(l.plan.slice(a, b))))
  if (c === 'ultimo') return sum(lineas.map((l) => sum(v3Gestion[l.id].forecastAnterior.slice(a, b))))
  if (c === 'preliminar') return preliminarDisponible(sel) ? sum(lineas.map((l) => v3Gestion[l.id].preliminar)) : 0
  return sum(lineas.map((l) => sum(l.realForecast.slice(a, b))))
}

/** Concepto base contra el que se calculan las diferencias: el preliminar si está activo, si no el proyectado. */
export const conceptoBase = (activos: Concepto[]): Concepto => (activos.includes('preliminar') ? 'preliminar' : 'proyectado')

export const mesesComp = Array.from({ length: V3_MES_EN_CURSO + 1 }, (_, i) => ({
  value: i,
  label: V3_MESES_LARGOS[i].charAt(0).toUpperCase() + V3_MESES_LARGOS[i].slice(1, 3),
  enCurso: i === V3_MES_EN_CURSO,
}))

export const MES_DEFAULT = V3_MESES_CERRADOS - 1

export const DIMS_COMP: { value: DimId; label: string }[] = [
  { value: 'pais', label: 'País' },
  { value: 'division', label: 'División' },
  { value: 'negocio', label: 'Negocio' },
  { value: 'gerencia', label: 'Gerencia' },
  { value: 'equipo', label: 'Equipo' },
  { value: 'rubro', label: 'Rubro' },
  { value: 'cuentaContable', label: 'Cuenta contable' },
]

export const rotulo = (c: Concepto, sel: SelComp) => (c === 'proyectado' ? rotuloProyectado(sel) : ROTULOS[c])

