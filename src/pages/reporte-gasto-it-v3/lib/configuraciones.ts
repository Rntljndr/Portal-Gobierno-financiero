import { useState } from 'react'
import type { ConfiguracionGuardada } from '@/shared/ui'
import type { GrupoRubro, Periodo } from './medida'
import type { Alcance } from './perimetro'
import type { VistaMoneda } from './moneda'
import type { DetalleEstado } from './vistas'
import type { useReporteEstado } from './use-reporte-estado'

const KEY = 'gasto-it-v3-configuraciones'

/** Lo que guarda "Configuraciones": visión, país, moneda, período, rubros, filtros y pestaña del detalle. */
export interface ConfigReporte {
  alcance: Pick<Alcance, 'rol' | 'pais' | 'marca'>
  vistaMoneda: VistaMoneda
  periodo: Periodo
  rubros: GrupoRubro[]
  detalle: DetalleEstado
}

type Guardada = ConfiguracionGuardada<ConfigReporte>

function leer(): Guardada[] {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as Guardada[]) : []
  } catch {
    return []
  }
}

function escribir(cs: Guardada[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(cs))
  } catch {
    // Sin almacenamiento disponible: la configuración no persiste.
  }
}

/** Mismo comportamiento que "Configuraciones" del Reporte de plan: guardar con nombre la selección actual y
 * volver a cargarla después. */
export function useConfiguraciones(s: ReturnType<typeof useReporteEstado>) {
  const [savedConfigs, setSaved] = useState(leer)
  const actualizar = (cs: Guardada[]) => {
    setSaved(cs)
    escribir(cs)
  }
  const onSave = (name: string) => {
    const { rol, pais, marca } = s.alcance
    const data: ConfigReporte = { alcance: { rol, pais, marca }, vistaMoneda: s.vistaMoneda, periodo: s.periodo, rubros: s.rubros, detalle: s.detalle }
    actualizar([{ name, ts: new Date().toISOString(), data }, ...savedConfigs.filter((c) => c.name !== name)])
  }
  const onDelete = (name: string) => actualizar(savedConfigs.filter((c) => c.name !== name))
  const onLoad = (d: ConfigReporte) => {
    // Primero el alcance (cambiar de visión reinicia moneda, rubros y detalle); después, lo guardado.
    s.cambiarAlcance(d.alcance)
    s.setVistaMoneda(d.vistaMoneda)
    s.setPeriodo(d.periodo)
    s.setRubros(d.rubros)
    s.setDetalle(d.detalle)
  }
  return { savedConfigs, onSave, onDelete, onLoad }
}
