import { useNavigate } from 'react-router'
import { Icon } from '@/shared/ui'
import type { Servicio } from '@/data/services'
import { forecastEditable, rutaEditarForecast, rutaVerReales } from '../lib/ejecucion'

const boton = 'flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-bold whitespace-nowrap text-primary hover:bg-primary/8'

/** Acciones de una línea: su N4 en Reales y en Forecast (editar si hay un forecast abierto, ver si no). */
export function AccionesLinea({ s }: { s: Servicio }) {
  const navigate = useNavigate()
  const editable = forecastEditable()
  return (
    <>
      <button type="button" onClick={() => navigate(rutaVerReales(s))} title="Ver el detalle del N4 en Reales" className={boton}>
        <Icon name="eye" size={13} color="currentColor" /> Ver reales
      </button>
      <button type="button" onClick={() => navigate(rutaEditarForecast(s))} title={editable ? 'Editar el forecast del N4' : 'Ver el forecast del N4'} className={boton}>
        <Icon name={editable ? 'edit' : 'eye'} size={13} color="currentColor" /> {editable ? 'Editar forecast' : 'Ver forecast'}
      </button>
    </>
  )
}
