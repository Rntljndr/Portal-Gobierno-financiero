import { buildInitialLineas } from './forecast-lineas'
import type { ForecastN4Linea } from './forecast-lineas'

export type ForecastEstado = 'Abierto' | 'Cerrado'
export type ForecastTipo = 'global' | 'parcial'

export const forecastMeses = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']
/** Índice (0-based) del primer mes proyectado; los meses anteriores ya tienen tasa real cerrada. */
export const FORECAST_MES_ACTUAL = 11

export const forecastPaisesMoneda = [
  { pais: 'Argentina', moneda: 'ARS' },
  { pais: 'Brasil', moneda: 'BRL' },
  { pais: 'Chile', moneda: 'CLP' },
  { pais: 'Colombia', moneda: 'COP' },
  { pais: 'Perú', moneda: 'PEN' },
  { pais: 'Uruguay', moneda: 'UYU' },
  { pais: 'EEUU', moneda: 'USD' },
]

export const forecastTasasHistoricas: Record<string, number[]> = {
  ARS: [1162, 1184, 1203, 1218, 1231, 1245, 1258, 1272, 1289, 1301, 1316],
  BRL: [5.12, 5.18, 5.22, 5.28, 5.31, 5.35, 5.38, 5.41, 5.39, 5.44, 5.47],
  CLP: [953, 961, 969, 948, 944, 951, 958, 962, 955, 949, 957],
  COP: [4120, 4155, 4180, 4210, 4240, 4265, 4290, 4305, 4322, 4338, 4351],
  PEN: [3.78, 3.8, 3.82, 3.81, 3.83, 3.85, 3.84, 3.86, 3.85, 3.87, 3.88],
  UYU: [39.2, 39.6, 40.1, 40.4, 40.8, 41.2, 41.5, 41.7, 42.0, 42.2, 42.5],
  USD: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
}

/** Tasas de cambio por defecto: meses históricos con su valor real, meses proyectados con el último valor histórico (proyección plana). */
function buildDefaultTasas(): Record<string, string[]> {
  const out: Record<string, string[]> = {}
  for (const { moneda } of forecastPaisesMoneda) {
    const hist = forecastTasasHistoricas[moneda] ?? []
    const last = hist[hist.length - 1] ?? 0
    out[moneda] = forecastMeses.map((_, i) => String(i < FORECAST_MES_ACTUAL ? (hist[i] ?? last) : last))
  }
  return out
}

export interface ForecastRound {
  id: string
  titulo: string
  descripcion: string
  tipo: ForecastTipo
  estado: ForecastEstado
  cerradoManual: boolean
  fechaInicio: string
  fechaTermino: string
  /** A3: hora (HH:mm) del inicio/cierre del periodo de edición — junto a fechaInicio/fechaTermino en
   * vez de fusionarlas en un datetime único, para no tocar las comparaciones de fecha (ordenamiento de
   * anteriores, validación de rango) que ya operan sobre 'YYYY-MM-DD' en el resto del módulo. */
  horaInicio: string
  horaTermino: string
  desvio: number
  pepsCount: number | null
  selPeps: string[]
  notificar: boolean
  tasasCambio: Record<string, string[]>
  lineas: ForecastN4Linea[]
}

export const forecastRoundsIniciales: ForecastRound[] = [
  {
    id: 'F1_2026',
    titulo: 'Forecast 1 — 2026',
    descripcion: '',
    tipo: 'global',
    estado: 'Cerrado',
    cerradoManual: false,
    fechaInicio: '2026-01-01',
    fechaTermino: '2026-03-31',
    horaInicio: '09:00',
    horaTermino: '18:00',
    desvio: 2.5,
    pepsCount: null,
    selPeps: [],
    notificar: false,
    tasasCambio: buildDefaultTasas(),
    lineas: buildInitialLineas([], FORECAST_MES_ACTUAL),
  },
  {
    id: 'F0_2026_NOV_V1',
    titulo: 'Forecast Noviembre — 2026 (v1)',
    descripcion: 'Primera versión del forecast de noviembre, revisada antes del cierre de mes.',
    tipo: 'global',
    estado: 'Cerrado',
    cerradoManual: true,
    fechaInicio: '2026-11-01',
    fechaTermino: '2026-11-30',
    horaInicio: '09:00',
    horaTermino: '18:00',
    desvio: 3.0,
    pepsCount: null,
    selPeps: [],
    notificar: false,
    tasasCambio: buildDefaultTasas(),
    lineas: buildInitialLineas([], FORECAST_MES_ACTUAL),
  },
  {
    id: 'F0_2026_NOV_V2',
    titulo: 'Forecast Noviembre — 2026 (v2)',
    descripcion: 'Segunda versión, con ajuste de tasas de cambio a mitad de mes.',
    tipo: 'global',
    estado: 'Cerrado',
    cerradoManual: true,
    fechaInicio: '2026-11-01',
    fechaTermino: '2026-11-30',
    horaInicio: '09:00',
    horaTermino: '18:00',
    desvio: 3.0,
    pepsCount: null,
    selPeps: [],
    notificar: false,
    tasasCambio: buildDefaultTasas(),
    lineas: buildInitialLineas([], FORECAST_MES_ACTUAL),
  },
  {
    id: 'F0_2026_NOV_V3',
    titulo: 'Forecast Noviembre — 2026 (v3)',
    descripcion: 'Versión final de noviembre, usada como base para abrir el Forecast 2.',
    tipo: 'global',
    estado: 'Cerrado',
    cerradoManual: false,
    fechaInicio: '2026-11-01',
    fechaTermino: '2026-11-30',
    horaInicio: '09:00',
    horaTermino: '18:00',
    desvio: 3.0,
    pepsCount: null,
    selPeps: [],
    notificar: false,
    tasasCambio: buildDefaultTasas(),
    lineas: buildInitialLineas([], FORECAST_MES_ACTUAL),
  },
  {
    id: 'F2_2026',
    titulo: 'Forecast 2 — 2026',
    descripcion: '',
    tipo: 'global',
    estado: 'Abierto',
    cerradoManual: false,
    fechaInicio: '2026-12-01',
    fechaTermino: '2026-12-31',
    horaInicio: '09:00',
    horaTermino: '18:00',
    desvio: 3.0,
    pepsCount: null,
    selPeps: [],
    notificar: true,
    tasasCambio: buildDefaultTasas(),
    lineas: buildInitialLineas([], FORECAST_MES_ACTUAL),
  },
]

export { buildDefaultTasas }

/** Año de un forecast (por su fecha de inicio). */
export const anioForecast = (r: ForecastRound) => Number(r.fechaInicio.slice(0, 4))

/** Forecasts de ejercicios cerrados (solo lectura), para "Ejercicios anteriores": tres por año. Mock con las mismas
 * líneas del ejercicio en curso y todos los meses ya cerrados. */
const ANTERIORES: { n: number; desde: string; hasta: string; desvio: number }[] = [
  { n: 1, desde: '01-01', hasta: '03-31', desvio: 2.1 },
  { n: 2, desde: '04-01', hasta: '06-30', desvio: 3.4 },
  { n: 3, desde: '09-01', hasta: '10-31', desvio: 1.8 },
]

export const forecastRoundsAnteriores: ForecastRound[] = [2025, 2024].flatMap((anio) =>
  ANTERIORES.map((f) => ({
    id: `F${f.n}_${anio}`,
    titulo: `Forecast ${f.n} — ${anio}`,
    descripcion: '',
    tipo: 'global' as const,
    estado: 'Cerrado' as const,
    cerradoManual: true,
    fechaInicio: `${anio}-${f.desde}`,
    fechaTermino: `${anio}-${f.hasta}`,
    horaInicio: '09:00',
    horaTermino: '18:00',
    desvio: f.desvio,
    pepsCount: null,
    selPeps: [],
    notificar: false,
    tasasCambio: buildDefaultTasas(),
    lineas: buildInitialLineas([], 12),
  })),
)
