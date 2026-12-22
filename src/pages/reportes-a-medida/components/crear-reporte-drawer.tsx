import { useState, type ReactNode } from 'react'
import { Alert, Button, Drawer, OptionCards, Select, Switch, Textarea } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'
import { currentExercise, nextExercise } from '@/data/exercises'
import { AREAS, FUENTES, PLANTILLAS, type Fuente, type Plantilla } from '../lib/reportes-data'

export interface NuevoReporte {
  titulo: string
  objetivo: string
  area: string
  fuente: Fuente
  ejercicio: number
  plantilla: Plantilla
  publicar: boolean
}

const INICIAL: NuevoReporte = { titulo: '', objetivo: '', area: AREAS[0], fuente: 'Cartera Activa', ejercicio: currentExercise.year, plantilla: 'resumen', publicar: false }
const INPUT = 'h-[38px] w-full rounded-lg border border-border bg-white px-3 text-[12.5px] text-foreground outline-none hover:border-border-strong focus:border-primary placeholder:text-muted-foreground'

/** Formulario para crear un reporte propio: se arma en el portal con los datos de Gestión de Proyectos y queda en "Mis reportes". */
export function CrearReporteDrawer({ open, onClose, onCrear }: { open: boolean; onClose: () => void; onCrear: (r: NuevoReporte) => void }) {
  const [f, setF] = useState<NuevoReporte>(INICIAL)
  const [tocado, setTocado] = useState(false)
  const set = <K extends keyof NuevoReporte>(k: K, v: NuevoReporte[K]) => setF((p) => ({ ...p, [k]: v }))
  const error = tocado && !f.titulo.trim()
  const cerrar = () => {
    setF(INICIAL)
    setTocado(false)
    onClose()
  }
  const crear = () => {
    if (!f.titulo.trim()) return setTocado(true)
    onCrear({ ...f, titulo: f.titulo.trim(), objetivo: f.objetivo.trim() })
    setF(INICIAL)
    setTocado(false)
  }

  return (
    <Drawer
      open={open}
      onClose={cerrar}
      wide
      eyebrow="NUEVO REPORTE"
      title="Crear reporte"
      subtitle="Elige qué proyectos mirar y cómo mostrarlos."
      footer={<><Button variant="outline" onClick={cerrar}>Cancelar</Button><Button onClick={crear}>Crear reporte</Button></>}
    >
      <div className="space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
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
        <Campo label="Forma del reporte" requerido>
          <OptionCards variante="suave" value={f.plantilla} onChange={(v) => set('plantilla', v)} options={PLANTILLAS} aria-label="Forma del reporte" />
        </Campo>
        <div className="flex items-center justify-between gap-4 rounded-xl border border-border p-4">
          <div>
            <div className="text-[13px] font-semibold text-foreground">Publicar en la biblioteca del equipo</div>
            <div className="mt-0.5 text-xs text-muted-foreground">Si no, queda como borrador y solo lo ves tú.</div>
          </div>
          <Switch checked={f.publicar} onChange={(v) => set('publicar', v)} label="Publicar en la biblioteca del equipo" />
        </div>
        <Alert variant="info" title="Cómo se arma">
          El reporte se arma aquí mismo con los proyectos de Planificación, Cartera Activa e Implementados, y se abre apenas lo creas.
        </Alert>
      </div>
    </Drawer>
  )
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
