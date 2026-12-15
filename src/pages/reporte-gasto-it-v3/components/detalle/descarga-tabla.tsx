import { DescargaOpciones, type AlcanceDescarga } from '@/shared/ui'
import { V3_CORTE_CORTO, type V3Linea } from '@/data/gasto-it-v3'
import { useReporte } from '../../lib/contexto'
import { descargarCsv, tablaCsv, tablaCsvTodo, type Metrica, type PivotNodo } from '../../lib'

interface DescargaTablaProps {
  nodos: PivotNodo[]
  metricas: Metrica[]
  lineas: V3Linea[]
  vista: string
  /** Aperturas de la tabla (para rearmarla con todas las líneas en la descarga "Todo"). */
  aperturas: string[]
}

/** "Descargar" según filtros (la misma tabla que se está viendo: pestaña, columnas, período, filtros y moneda, con
 * todos sus niveles abiertos) o todo el ejercicio (todos los países, sin filtros), en CSV para Excel. */
export function DescargaTabla({ nodos, metricas, lineas, vista, aperturas }: DescargaTablaProps) {
  const { rol, moneda, periodo, vistaMoneda, lineasTodas } = useReporte()
  const vision = rol === 'negocio' ? 'negocio' : 'tecnologia'
  const descargar = (alcance: AlcanceDescarga) => {
    const base = `gasto-it-${vision}-${vista.toLowerCase().replace(/[^a-z0-9áéíóúñ]+/g, '-')}-${periodo}-${V3_CORTE_CORTO}`
    if (alcance === 'todo') descargarCsv(tablaCsvTodo(lineasTodas, aperturas, metricas, periodo, vistaMoneda), `${base}-todo.csv`)
    else descargarCsv(tablaCsv(nodos, metricas, lineas, periodo, moneda), `${base}.csv`)
  }
  return <DescargaOpciones onDescargar={descargar} disabled={!nodos.length} />
}
