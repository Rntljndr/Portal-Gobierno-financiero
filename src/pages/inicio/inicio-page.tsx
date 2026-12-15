import type { ReactNode } from 'react'
import { Saludo } from './components/saludo'
import { ConfiguracionAnual } from './components/accesos-rapidos'
import { Tareas } from './components/tareas'
import { ProximosCierres } from './components/proximos-cierres'
import { PanelPlanificacion } from './components/panel-planificacion'
import { PanelEnCurso } from './components/panel-en-curso'
import { GestionModulos } from './components/gestion-modulos'
import { currentExercise, nextExercise } from '@/data/exercises'
import { useRole } from '@/shared/context/use-role'
import { Tag } from '@/shared/ui'
import { GERENCIA_USUARIO } from './lib/estado-ejercicios'
import { tareasPendientes } from './lib/tareas'

function Bloque({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between">
        <h2 className="text-xs font-bold tracking-wider text-muted-foreground uppercase">{titulo}</h2>
      </div>
      {children}
    </section>
  )
}

/** Inicio: saludo con lo importante del día → tareas priorizadas y próximos cierres → cómo van los dos ejercicios →
 * Forecast, Reales y Preliminares del ejercicio en curso con su estado → configuración anual (solo
 * Control de Gestión). Sin accesos repetidos: los ejercicios y reportes se abren desde sus paneles y el menú. */
export function InicioPage() {
  const tareas = tareasPendientes()
  const { role } = useRole()
  return (
    <div className="h-full overflow-y-auto">
      <Saludo nombre="Andrea" tareas={tareas} />
      <div className="mx-8 mb-8 flex flex-col gap-6">
        {/* Responsable: las cifras son de sus equipos; los próximos cierres son generales. */}
        {role !== 'cdg' && (
          <div className="-mb-2 flex items-center gap-2 text-xs text-muted-foreground">
            <Tag color="blue" size="sm">Tus equipos · {GERENCIA_USUARIO}</Tag>
            Las cifras de los ejercicios corresponden a los PEP de tus equipos; los cierres son para todos.
          </div>
        )}
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
          <div className="xl:col-span-2">
            <Tareas tareas={tareas} />
          </div>
          <ProximosCierres />
        </div>
        <Bloque titulo="Cómo van los ejercicios">
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            <PanelPlanificacion />
            <PanelEnCurso />
          </div>
        </Bloque>
        <Bloque titulo={`Gestión del ejercicio en curso ${currentExercise.year}`}>
          <GestionModulos />
        </Bloque>
        {/* Configuración anual: la mantiene Control de Gestión; el responsable de líneas no la necesita. */}
        {role === 'cdg' && (
          <Bloque titulo={`Accesos rápidos · Configuración anual ${nextExercise.year}`}>
            <ConfiguracionAnual />
          </Bloque>
        )}
      </div>
    </div>
  )
}
