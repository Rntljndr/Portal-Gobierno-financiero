import { anioForecast, forecastRoundsIniciales } from '@/data/forecast'
import { V3_EJERCICIO, V3_MES_EN_CURSO, V3_MESES_LARGOS, V3_ULTIMO_CIERRE } from '@/data/gasto-it-v3'

/** Conceptos homologados del forecast (revisión con Dahiana, dic 2026): el que se está editando es el "Forecast en
 * edición"; el cerrado con el que se compara, el "Forecast anterior" (al cerrarse la edición, esta pasa a ser el último
 * forecast). Contra un mes puntual se nombra el forecast de ese mes: "Forecast Octubre" es la última proyección de
 * octubre (cierre de octubre en Tecnología y Negocio; preliminares de noviembre contra el "Forecast Noviembre"). */
export const FCST_EDICION = 'Forecast en edición'
export const FCST_ANTERIOR = 'Forecast anterior'
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
export const fcstDelMes = (mes: number) => `Forecast ${capital(V3_MESES_LARGOS[mes])}`
/** Forecast del último mes cerrado (Visión Tecnología y Negocio, cumplimiento del forecast). */
export const FCST_CIERRE = fcstDelMes(V3_ULTIMO_CIERRE)
/** Forecast del mes en curso (Seguimiento de preliminares). */
export const FCST_MES_EN_CURSO = fcstDelMes(V3_MES_EN_CURSO)

/** Forecast anterior del Seguimiento del forecast: siempre el último forecast cerrado del ejercicio (sin selector). Su
 * serie es la vigente de cada línea: real cerrado + su proyección (`realForecast`). */
export const FCST_ANTERIOR_TITULO = forecastRoundsIniciales
  .filter((r) => r.estado === 'Cerrado' && anioForecast(r) === V3_EJERCICIO)
  .sort((a, b) => (a.fechaTermino < b.fechaTermino ? 1 : a.fechaTermino > b.fechaTermino ? -1 : b.titulo.localeCompare(a.titulo)))[0]?.titulo
