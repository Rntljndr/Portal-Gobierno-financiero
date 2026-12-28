import { nextExercise } from '@/data/exercises'
import { useMesCierre } from '@/shared/context/use-mes-cierre'
import { useForecastStoreEnCurso } from '@/pages/forecast/lib/use-forecast-store-en-curso'

export interface RequisitoCierre {
  id: string
  ok: boolean
  titulo: string
  detalle: string
  /** Dónde resolverlo cuando falta. */
  accion?: { label: string; to: string }
}

/** Requisitos para cerrar el año: diciembre con cierre contable, el ejercicio siguiente creado y ninguna ronda de
 * forecast del año abierta. El botón del modal se habilita solo cuando se cumplen los tres. */
export function useRequisitosCierreAnio(anio: number) {
  const { cierres } = useMesCierre()
  const { rounds } = useForecastStoreEnCurso()
  const diciembre = cierres.find((c) => c.mes === `Diciembre ${anio}`)
  const rondaAbierta = rounds.find((r) => r.estado === 'Abierto')
  const siguienteCreado = nextExercise.year === anio + 1

  const requisitos: RequisitoCierre[] = [
    diciembre
      ? { id: 'diciembre', ok: true, titulo: `Diciembre ${anio} cerrado`, detalle: `Cierre contable hecho el ${diciembre.fecha} por ${diciembre.usuario}` }
      : {
          id: 'diciembre',
          ok: false,
          titulo: `Diciembre ${anio} sin cierre contable`,
          detalle: 'Haz el cierre contable de los meses pendientes en Preliminares',
          accion: { label: 'Ir a Preliminares', to: '/preliminares' },
        },
    siguienteCreado
      ? { id: 'siguiente', ok: true, titulo: `Ejercicio ${anio + 1} creado, en planificación`, detalle: 'Pasará a Ejercicio en curso' }
      : { id: 'siguiente', ok: false, titulo: `Falta crear el ejercicio ${anio + 1}`, detalle: 'Créalo en Ejercicios antes de cerrar el año' },
    rondaAbierta
      ? {
          id: 'forecast',
          ok: false,
          titulo: `Hay una ronda de forecast ${anio} abierta`,
          detalle: `${rondaAbierta.titulo}: ciérrala antes de cerrar el año`,
          accion: { label: 'Ir a Forecast', to: '/forecast' },
        }
      : { id: 'forecast', ok: true, titulo: `Sin rondas de forecast ${anio} abiertas`, detalle: 'Todas las rondas del año están cerradas' },
  ]

  return { requisitos, listo: requisitos.every((r) => r.ok) }
}
