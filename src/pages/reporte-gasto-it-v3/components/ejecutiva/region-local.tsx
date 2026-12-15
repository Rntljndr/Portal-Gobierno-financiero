import { useState } from 'react'
import { ViewModeToggle } from '@/pages/mis-servicios/components/view-mode-toggle'
import { V3_FLAG, V3_PAISES_AZ } from '@/data/gasto-it-v3'
import { useReporte } from '../../lib/contexto'
import { monedaDePais, PERIODOS } from '../../lib'
import { Seccion } from '../base/seccion'
import { TarjetaAlcance } from './tarjeta-alcance'
import { TablaAlcance } from './tabla-alcance'
import type { Forma } from '../../lib/formas'

/** Destino ML con todos los países: cada país en su moneda local de destino, sin totalizar (no se suman monedas
 * distintas). Es el "termómetro" regional; para el detalle se elige un país. */
export function RegionLocal() {
  const { lineas, periodo, setPais } = useReporte()
  const per = PERIODOS.find((p) => p.value === periodo)!
  const paises = V3_PAISES_AZ.filter((p) => lineas.some((l) => l.pais === p))
  const [forma, setForma] = useState<Forma>('tabla')
  return (
    <Seccion
      titulo={forma === 'tabla' ? 'Cómo vamos por país · moneda local de destino' : `${per.label} por país · moneda local de destino`}
      subtitulo="Cada país en su moneda, sin total. Haz clic en un país para ver su detalle completo."
      acciones={<ViewModeToggle value={forma} onChange={setForma} />}
    >
      {forma === 'tabla' ? (
        <TablaAlcance columna="País" filas={paises.map((p) => ({ key: p, flag: V3_FLAG[p], lineas: lineas.filter((l) => l.pais === p), moneda: monedaDePais(p) }))} onClick={(p) => setPais(p)} />
      ) : (
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        {paises.map((p) => (
          <TarjetaAlcance key={p} titulo={p} flag={V3_FLAG[p]} lineas={lineas.filter((l) => l.pais === p)} moneda={monedaDePais(p)} onClick={() => setPais(p)} />
        ))}
      </div>
      )}
    </Seccion>
  )
}
