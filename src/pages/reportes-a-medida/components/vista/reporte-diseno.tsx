import { useState } from 'react'
import type { ProyectoReporte } from '../../lib/proyectos-datos'
import type { Reporte } from '../../lib/reportes-data'
import { nuevoBloque, type Bloque } from '../../lib/bloques'
import type { useEdicionDiseno } from '../../lib/use-edicion-diseno'
import { AgregarBloqueDrawer } from './agregar-bloque-drawer'
import { BarraEdicion } from './barra-edicion'
import { LienzoReporte } from './lienzo-reporte'
import { PropuestaIaDrawer } from './propuesta-ia-drawer'

interface ReporteDisenoProps {
  reporte: Reporte
  lista: ProyectoReporte[]
  edicion: ReturnType<typeof useEdicionDiseno>
  onGuardar: (bloques: Bloque[]) => void
  /** Abre el formulario del nombre, la pregunta y la fuente del reporte. */
  onEditarDatos: () => void
}

/** El reporte armado con sus bloques. En edición suma la barra, el catálogo para agregar datos y la propuesta con IA. */
export function ReporteDiseno({ reporte, lista, edicion, onGuardar, onEditarDatos }: ReporteDisenoProps) {
  const [agregando, setAgregando] = useState(false)
  const [conIa, setConIa] = useState(false)
  const bloques = edicion.borrador ?? reporte.bloques ?? []

  return (
    <>
      {edicion.editando && (
        <BarraEdicion
          puedeDeshacer={edicion.puedeDeshacer}
          onDatos={onEditarDatos}
          onAgregar={() => setAgregando(true)}
          onIa={() => setConIa(true)}
          onDeshacer={edicion.deshacer}
          onCancelar={edicion.terminar}
          onGuardar={() => {
            onGuardar(bloques)
            edicion.terminar()
          }}
        />
      )}
      <LienzoReporte bloques={bloques} lista={lista} fuente={reporte.fuente} onCambiar={edicion.editando ? edicion.cambiar : undefined} />
      <AgregarBloqueDrawer
        open={agregando}
        bloques={bloques}
        fuente={reporte.fuente}
        onClose={() => setAgregando(false)}
        onAgregar={(t) => {
          edicion.cambiar([...bloques, nuevoBloque(t)])
          setAgregando(false)
        }}
      />
      <PropuestaIaDrawer
        open={conIa}
        bloques={bloques}
        fuente={reporte.fuente}
        onClose={() => setConIa(false)}
        onAplicar={(nuevos) => {
          edicion.cambiar(nuevos)
          setConIa(false)
        }}
      />
    </>
  )
}
