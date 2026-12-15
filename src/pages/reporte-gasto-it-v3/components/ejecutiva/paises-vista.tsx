import { divisionDe, V3_DIVISIONES, V3_FLAG, V3_PAISES_AZ, type V3Pais } from '@/data/gasto-it-v3'
import { useReporte } from '../../lib/contexto'
import type { NivelResumen } from '../../lib/resumen'
import { ResumenJerarquico } from './resumen-jerarquico'

const ordenDiv = (k: string) => V3_DIVISIONES.indexOf(k as (typeof V3_DIVISIONES)[number])
const ordenPais = (k: string) => V3_PAISES_AZ.indexOf(k as V3Pais)

/** Resumen negocio: cómo vamos por país, división y bandera. Elegir un país muestra sus divisiones; una división,
 * sus banderas; una bandera queda marcada y el mes a mes y las variaciones pasan a mostrar solo esa. En Origen ML
 * no hay negocio: solo países. */
export function PaisesVista() {
  const { alcance, vistaMoneda } = useReporte()
  const origen = vistaMoneda === 'origen'
  const todos = alcance.pais === 'todos'
  const niveles: NivelResumen[] = [
    { value: 'pais', label: 'País', plural: 'países', clave: (l) => l.pais, ordenar: (gs) => gs.sort((a, b) => ordenPais(a.key) - ordenPais(b.key)) },
    ...(origen
      ? []
      : [
          {
            value: 'division',
            label: 'División',
            plural: 'divisiones',
            femenino: true,
            clave: (l) => divisionDe(l.negocio),
            ordenar: (gs) => gs.sort((a, b) => ordenDiv(a.key) - ordenDiv(b.key)),
          } satisfies NivelResumen,
          { value: 'bandera', label: 'Bandera', plural: 'banderas', femenino: true, clave: (l) => (todos ? `${l.negocio} ${l.pais}` : l.negocio) } satisfies NivelResumen,
        ]),
  ]
  return (
    <ResumenJerarquico
      nombre="Resumen negocio"
      niveles={niveles}
      raiz="Todos los países"
      // Con un país elegido arriba se parte en sus divisiones.
      inicial={todos || origen ? undefined : { nivel: 1, sel: [alcance.pais] }}
      flagDe={(k) => V3_FLAG[k as V3Pais]}
      // Igual en ambas visiones: mes a mes (con headcount al lado si se elige Nómina) y tabla con % de ingresos y año anterior.
      conEvolutivo
      tablaExtendida
    />
  )
}
