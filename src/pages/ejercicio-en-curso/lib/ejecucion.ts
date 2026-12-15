import { convertMoneda, getDestinos, paisLabel, paisMoneda, paises, type Pais, type Servicio } from '@/data/services'
import { REALES_LAST_CLOSED, realesRows } from '@/data/reales'
import { formatCompact } from '@/shared/lib/format'
import type { CardMetric, CardTone, CountryCardData } from '@/pages/mis-servicios/lib/budget-by-country'
import { currentExercise } from '@/data/exercises'
import { forecastRoundsIniciales } from '@/data/forecast'

/** Año que muestra la pantalla: el en curso o uno cerrado (se elige con el selector de año). La página lo fija
 * antes de dibujar. */
export const EJECUCION = { anio: currentExercise.year }

export const anioCerrado = () => EJECUCION.anio !== currentExercise.year

export function fijarAnioEjecucion(anio: number) {
  EJECUCION.anio = anio
}

/** Rótulos de las cifras según el año. En curso: dos comparaciones (real acum. vs plan acum. y proyectado anual
 * vs plan anual). Cerrado: solo real anual vs plan anual. */
export const rotulos = () =>
  anioCerrado()
    ? { real: 'Real anual', planAcum: '', forecast: 'Real anual', plan: 'Plan anual' }
    : { real: 'Real acum.', planAcum: 'Plan acum.', forecast: 'Proyectado anual', plan: 'Plan anual' }

/** Ejecución de una línea (moneda local). DATO DE EJEMPLO derivado del servicio: el proyectado anual 2026 es su
 * "Forecast base" (la base de la planificación 2027); plan, plan acumulado y real acumulado se siembran por línea.
 * Desvío = real / plan − 1 (acumulado: real vs plan acumulado; anual: proyectado vs plan anual). */
export interface Ejecucion {
  plan: number
  planAcum: number
  real: number
  /** Proyectado anual (real + forecast); en un año cerrado, el real anual. */
  forecast: number
  desvAcum: number
  desvAcumPct: number
  desv: number
  desvPct: number
  /** Si la línea ya actualizó el forecast en edición (Forecast 2 — 2026). */
  forecastActualizado: boolean
}

function semilla(id: string) {
  let h = 2166136261
  for (const c of id) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  return ((h >>> 0) % 10000) / 10000
}

const pct = (real: number, plan: number) => (plan ? (real / plan - 1) * 100 : 0)

function armar(plan: number, planAcum: number, real: number, forecast: number, forecastActualizado: boolean): Ejecucion {
  return { plan, planAcum, real, forecast, desvAcum: real - planAcum, desvAcumPct: pct(real, planAcum), desv: forecast - plan, desvPct: pct(forecast, plan), forecastActualizado }
}

export function ejecucionDe(s: Servicio): Ejecucion {
  if (anioCerrado()) return ejecucionCerrada(s, EJECUCION.anio)
  const r = semilla(s.id)
  const forecast = s.forecastBase
  const plan = forecast / (0.94 + r * 0.14)
  const planAcum = plan * (REALES_LAST_CLOSED / 12) * (0.96 + semilla(`${s.id}a`) * 0.08)
  const real = forecast * (REALES_LAST_CLOSED / 12) * (0.97 + semilla(`${s.id}r`) * 0.06)
  return armar(plan, planAcum, real, forecast, semilla(`${s.id}f`) > 0.35)
}

/** Ejercicio cerrado. DATO DE EJEMPLO: el real es el año completo (cada año anterior ~6 % menor) y el plan se
 * siembra por línea y año; no hay forecast en edición. */
function ejecucionCerrada(s: Servicio, anio: number): Ejecucion {
  const k = currentExercise.year - anio
  const real = s.forecastBase * Math.pow(0.94, k) * (0.95 + semilla(`${s.id}${anio}`) * 0.1)
  const plan = real / (0.95 + semilla(`${s.id}p${anio}`) * 0.1)
  return armar(plan, plan, real, real, true)
}

export type EstadoLinea = 'todos' | 'sobre' | 'pendiente' | 'enPlan'

export const ESTADOS_LINEA: { key: EstadoLinea; label: string }[] = [
  { key: 'todos', label: 'Todas' },
  { key: 'sobre', label: 'Sobre plan' },
  { key: 'pendiente', label: 'Forecast pendiente' },
  { key: 'enPlan', label: 'En o bajo plan' },
]

export const cumple = (s: Servicio, e: EstadoLinea) => {
  const x = ejecucionDe(s)
  if (e === 'sobre') return x.desv > 0
  if (e === 'pendiente') return !anioCerrado() && !x.forecastActualizado
  if (e === 'enPlan') return x.desv <= 0
  return true
}

const firmado = (n: number) => `${n > 0 ? '+' : n < 0 ? '−' : ''}${formatCompact(Math.abs(n))}`
const firmadoPct = (n: number) => `${n > 0 ? '+' : n < 0 ? '−' : ''}${Math.abs(n).toFixed(1)}%`
const tono = (n: number): CardTone => (n > 0 ? 'up' : n < 0 ? 'down' : 'muted')

/** Filas de una comparación: real, plan y su desvío ($ y %, en una sola línea). */
function comparacion(rReal: string, real: number, rPlan: string, plan: number): CardMetric[] {
  const desv = real - plan
  return [
    { label: rReal, value: formatCompact(real), tone: 'hl' },
    { label: rPlan, value: formatCompact(plan) },
    { label: 'Variación', value: `${firmado(desv)} · ${firmadoPct(pct(real, plan))}`, tone: tono(desv) },
  ]
}

interface Montos {
  plan: number
  planAcum: number
  real: number
  forecast: number
}

/** Tarjeta de país: en curso, dos bloques separados (acumulado y anual); cerrado, solo real anual vs plan anual. */
function tarjeta(pais: Pais, m: Montos, empty: boolean, moneda = paisMoneda[pais]): CountryCardData {
  const r = rotulos()
  const metricas: CardMetric[] = anioCerrado()
    ? comparacion(r.real, m.real, r.plan, m.plan)
    : [...comparacion(r.real, m.real, r.planAcum, m.planAcum), 'sep', ...comparacion(r.forecast, m.forecast, r.plan, m.plan)]
  return { pais, label: paisLabel[pais] ?? pais.toUpperCase(), moneda, empty, metricas }
}

const CLAVES = ['plan', 'planAcum', 'real', 'forecast'] as const

export function ejecucionPorOrigen(services: Servicio[]): CountryCardData[] {
  return paises.map((p) => {
    const xs = services.filter((s) => s.pais === p).map(ejecucionDe)
    const m = Object.fromEntries(CLAVES.map((k) => [k, xs.reduce((a, x) => a + x[k], 0)])) as unknown as Montos
    return tarjeta(p, m, xs.length === 0)
  })
}

/** Destino en moneda local del país impactado (ML) o en USD. */
export function ejecucionPorDestino(services: Servicio[], usd = false): CountryCardData[] {
  return paises.map((d) => {
    const m: Montos = { plan: 0, planAcum: 0, real: 0, forecast: 0 }
    let hit = false
    for (const s of services) {
      const x = ejecucionDe(s)
      for (const dest of getDestinos(s).filter((g) => g.pais === d)) {
        hit = true
        for (const k of CLAVES) m[k] += convertMoneda(x[k] * (dest.pct / 100), s.pais, usd ? 'Estados Unidos' : d)
      }
    }
    return tarjeta(d, m, !hit, usd ? 'USD' : undefined)
  })
}

/** Pantalla de edición del forecast abierto para el servicio: su N4 (PEP-2027-002 → N4-2027-002). Si el forecast
 * no tiene esa línea, abre la edición del forecast completo. */
export function rutaEditarForecast(s: Servicio): string {
  if (anioCerrado()) return `/ejercicios/anteriores/forecast?anio=${EJECUCION.anio}`
  const round = forecastVigente
  if (!round) return '/forecast'
  const n4 = s.pep.replace(/^PEP-/, 'N4-')
  return round.lineas.some((l) => l.n4Codigo === n4) ? `/forecast/${round.id}/editar/${n4}` : `/forecast/${round.id}/editar`
}

/** Detalle del N4 en Reales (con el año si es un ejercicio cerrado); si Reales no tiene ese N4, el listado. */
export function rutaVerReales(s: Servicio): string {
  const n4 = s.pep.replace(/^PEP-/, 'N4-')
  const anio = anioCerrado() ? `?anio=${EJECUCION.anio}` : ''
  return realesRows.some((r) => r.codigo === n4) ? `/reales/${encodeURIComponent(n4)}${anio}` : `/reales${anio}`
}

/** Forecast del ejercicio en curso (el último en edición). */
export const forecastVigente = forecastRoundsIniciales.find((r) => r.estado === 'Abierto')

/** El forecast está abierto hasta su fecha y hora de término; después queda cerrado (solo consulta). */
export const forecastAbierto = () =>
  !!forecastVigente && Date.now() < new Date(`${forecastVigente.fechaTermino}T${forecastVigente.horaTermino}:00`).getTime()

/** Forecast editable (abierto y el año está en curso) o solo de consulta. */
export const forecastEditable = () => !anioCerrado() && forecastAbierto()
