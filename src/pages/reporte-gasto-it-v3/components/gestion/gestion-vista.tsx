import { useSearchParams } from 'react-router'
import { useReporte } from '../../lib/contexto'
import { GestionCards, type Sub } from './gestion-cards'
import { ForecastEdicion } from './forecast-edicion'
import { PreliminaresMes } from './preliminares-mes'

/** Seguimiento operativo: datos que aún no están cerrados, en moneda destino. Son dos reportes propios (forecast
 * en edición y preliminares del mes), elegidos desde el menú de reportes con `sub`. El forecast anterior es siempre el
 * último forecast cerrado: no se elige. */
export function GestionVista() {
  const { lineas, moneda } = useReporte()
  const [params] = useSearchParams()
  const sub: Sub = params.get('sub') === 'preliminares' ? 'preliminares' : 'forecast'

  return (
    <section className="flex flex-col gap-4">
      <GestionCards sub={sub} lineas={lineas} moneda={moneda} />
      {sub === 'forecast' ? <ForecastEdicion lineas={lineas} moneda={moneda} /> : <PreliminaresMes lineas={lineas} moneda={moneda} />}
    </section>
  )
}
