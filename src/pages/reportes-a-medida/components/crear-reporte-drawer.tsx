import { useState, type ReactNode } from 'react'
import { Alert, Button, Drawer, OptionCards, Select, Switch, Textarea } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'
import { useRole } from '@/shared/context/use-role'
import { currentExercise, nextExercise } from '@/data/exercises'
import { AREAS, FUENTES, PLANTILLAS, type Fuente, type Plantilla, type Reporte } from '../lib/reportes-data'
import { SubirReporte } from './subir-reporte'
import type { Bloque } from '../lib/bloques'

export interface NuevoReporte {
  titulo: string
  objetivo: string
  area: string
  fuente: Fuente
  ejercicio: number
  plantilla: Plantilla
  publicar: boolean
  bloques?: Bloque[]
  pais?: string
}

const INICIAL: NuevoReporte = { titulo: '', objetivo: '', area: AREAS[0], fuente: 'Cartera Activa', ejercicio: currentExercise.year, plantilla: 'resumen', publicar: false }
const INPUT = 'h-[38px] w-full rounded-lg border border-border bg-white px-3 text-[12.5px] text-foreground outline-none hover:border-border-strong focus:border-primary placeholder:text-muted-foreground'

interface CrearReporteDrawerProps {
  open: boolean
  onClose: () => void
  onGuardar: (r: NuevoReporte) => void
  /** Si viene, el formulario edita este reporte en vez de crear uno. */
  editando?: Reporte | null
}

/** Subir el archivo de un reporte (descargado o compartido) o editar el nombre y los datos de uno. Crear desde cero
 * se hace con el agente. */
export function CrearReporteDrawer(props: CrearReporteDrawerProps) {
  if (!props.open) return null
  return <Formulario key={props.editando?.id ?? 'nuevo'} {...props} />
}

function Formulario({ onClose, onGuardar, editando }: CrearReporteDrawerProps) {
  const esCdg = useRole().role === 'cdg'
  const [f, setF] = useState<NuevoReporte>(editando ? desde(editando) : INICIAL)
  const [tocado, setTocado] = useState(false)
  const set = <K extends keyof NuevoReporte>(k: K, v: NuevoReporte[K]) => setF((p) => ({ ...p, [k]: v }))
  const error = tocado && !f.titulo.trim()
  const guardar = () => {
    if (!f.titulo.trim()) return setTocado(true)
    onGuardar({ ...f, titulo: f.titulo.trim(), objetivo: f.objetivo.trim(), publicar: esCdg && f.publicar })
  }

  return (
    <Drawer
      open
      onClose={onClose}
      wide
      eyebrow={editando ? `EDITAR · ${editando.id}` : 'SUBIR REPORTE'}
      title={editando ? 'Nombre y datos del reporte' : 'Subir un reporte'}
      subtitle={editando ? editando.titulo : 'Usa el archivo de un reporte descargado o compartido: se abre con el mismo diseño.'}
      footer={<><Button variant="outline" onClick={onClose}>Cancelar</Button><Button onClick={guardar} disabled={!editando && !f.bloques}>{editando ? 'Guardar cambios' : 'Guardar en mis reportes'}</Button></>}
    >
      <div className="space-y-5">
        {!editando && <SubirReporte onCargado={({ titulo, objetivo, area, fuente, ejercicio, plantilla, bloques, pais }) => setF((p) => ({ ...p, titulo, objetivo, area, fuente, ejercicio, plantilla, bloques, pais }))} />}
        <div className={cn('grid gap-4 sm:grid-cols-2', !editando && !f.bloques && 'hidden')}>
          <Campo label="Nombre del reporte" requerido htmlFor="rep-titulo" className="sm:col-span-2">
            <input id="rep-titulo" value={f.titulo} onChange={(e) => set('titulo', e.target.value)} onBlur={() => setTocado(true)} placeholder="Ej.: Proyectos en riesgo por país" aria-invalid={error} aria-describedby={error ? 'rep-titulo-error' : undefined} className={cn(INPUT, error && 'border-destructive')} />
            {error && <p id="rep-titulo-error" className="mt-1 text-xs text-destructive">Escribe un nombre para el reporte.</p>}
          </Campo>
          <Campo label="¿Qué pregunta responde?" htmlFor="rep-objetivo" className="sm:col-span-2">
            <Textarea id="rep-objetivo" value={f.objetivo} onChange={(e) => set('objetivo', e.target.value)} placeholder="Ej.: Qué proyectos van atrasados frente al avance esperado y por qué." />
          </Campo>
          <Campo label="Fuente de datos" requerido>
            <Select value={f.fuente} onChange={(v) => set('fuente', v as Fuente)} options={FUENTES} aria-label="Fuente de datos" />
          </Campo>
          <Campo label="Ejercicio" requerido>
            <Select value={String(f.ejercicio)} onChange={(v) => set('ejercicio', Number(v))} options={[String(nextExercise.year), String(currentExercise.year), String(currentExercise.year - 1)]} aria-label="Ejercicio" />
          </Campo>
          <Campo label="Área" className="sm:col-span-2">
            <Select value={f.area} onChange={(v) => set('area', v)} options={AREAS} aria-label="Área" />
          </Campo>
        </div>
        {editando && (
          <Campo label="Forma del reporte" requerido>
            <OptionCards variante="suave" value={f.plantilla} onChange={(v) => set('plantilla', v)} options={PLANTILLAS} aria-label="Forma del reporte" />
          </Campo>
        )}
        {esCdg && !editando && f.bloques && (
          <div className="flex items-center justify-between gap-4 rounded-xl border border-border p-4">
            <div>
              <div className="text-[13px] font-semibold text-foreground">Publicar en Reportes públicos</div>
              <div className="mt-0.5 text-xs text-muted-foreground">Si no, queda en tu espacio personal y solo lo ves tú.</div>
            </div>
            <Switch checked={f.publicar} onChange={(v) => set('publicar', v)} label="Publicar en Reportes públicos" />
          </div>
        )}
        {!editando && (
          <Alert variant="info" title="Dónde queda">
            {esCdg ? 'Se abre con el diseño del archivo apenas lo guardas.' : 'Queda en tu espacio personal y se abre con el diseño del archivo. Para que lo vean todos, pide a Control de Gestión que lo publique.'}
          </Alert>
        )}
      </div>
    </Drawer>
  )
}

function desde({ titulo, objetivo, area, fuente, ejercicio, plantilla, estado }: Reporte): NuevoReporte {
  return { titulo, objetivo, area, fuente, ejercicio, plantilla, publicar: estado === 'Publicado' }
}

function Campo({ label, requerido, htmlFor, className, children }: { label: string; requerido?: boolean; htmlFor?: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1.5 block text-[12px] font-semibold text-cs-gris-oscuro">
        {label}
        {requerido && <span className="text-destructive"> *</span>}
      </label>
      {children}
    </div>
  )
}
