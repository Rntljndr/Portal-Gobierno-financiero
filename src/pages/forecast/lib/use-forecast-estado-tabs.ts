import { useState } from 'react'
import { useRole } from '@/shared/context/use-role'
import { ACCIONES_POR_TAB, estadoTabDe, type ForecastEstadoTab } from './forecast-envio'
import type { useForecastFilters } from './use-forecast-filters'

/** Pestañas por estado del N4 editable (Pendientes, Enviados, Aprobados), como en Presupuesto: filtran la tabla y
 * definen qué acciones hay. Aprobar y rechazar son de Control de Gestión. Sin pestañas en N7 ni en solo lectura. */
export function useEstadoTabs(tab: 'n4' | 'n7', readOnly: boolean, filtros: ReturnType<typeof useForecastFilters>) {
  const [estadoTab, setEstadoTab] = useState<ForecastEstadoTab>('pendientes')
  const { role } = useRole()
  if (tab !== 'n4' || readOnly) return null
  const conteo = { pendientes: 0, enviados: 0, aprobados: 0 }
  filtros.filteredN4.forEach((r) => conteo[estadoTabDe(r.envioEstado)]++)
  const acciones = ACCIONES_POR_TAB[estadoTab].filter((a) => a === 'enviar' || role === 'cdg')
  return {
    tab: estadoTab,
    onChange: setEstadoTab,
    conteo,
    acciones,
    filtros: { ...filtros, filteredN4: filtros.filteredN4.filter((r) => estadoTabDe(r.envioEstado) === estadoTab) },
  }
}
