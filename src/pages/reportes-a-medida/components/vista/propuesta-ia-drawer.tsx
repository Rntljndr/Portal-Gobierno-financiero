import { useEffect, useState } from 'react'
import { Alert, Button, Drawer, Icon, Spinner, Textarea } from '@/shared/ui'
import type { Fuente } from '../../lib/reportes-data'
import type { Bloque } from '../../lib/bloques'
import { proponerDiseno, VARIANTES, type Propuesta } from '../../lib/propuesta-ia'
import { MiniEsquema } from './mini-esquema'

const SUGERENCIAS = ['Priorizar proyectos en riesgo', 'Enfocar en inversión y gasto', 'Compacto para el comité', 'Destacar beneficios']

interface PropuestaIaDrawerProps {
  open: boolean
  bloques: Bloque[]
  fuente: Fuente
  onClose: () => void
  onAplicar: (bloques: Bloque[]) => void
}

/** Pedir a la IA una propuesta de diagramación: se describe qué priorizar, se compara con el diseño actual y se aplica. */
export function PropuestaIaDrawer(props: PropuestaIaDrawerProps) {
  if (!props.open) return null
  return <Contenido {...props} />
}

function Contenido({ bloques, fuente, onClose, onAplicar }: PropuestaIaDrawerProps) {
  const [pedido, setPedido] = useState('')
  const [variante, setVariante] = useState(0)
  const [pensando, setPensando] = useState(false)
  const [propuesta, setPropuesta] = useState<Propuesta | null>(null)

  useEffect(() => {
    if (!pensando) return
    const t = setTimeout(() => {
      setPropuesta(proponerDiseno(bloques, fuente, pedido, variante))
      setPensando(false)
    }, 900)
    return () => clearTimeout(t)
  }, [pensando, bloques, fuente, pedido, variante])

  const generar = (v: number) => {
    setVariante(v)
    setPensando(true)
  }

  return (
    <Drawer
      open
      onClose={onClose}
      wide
      eyebrow="DISEÑO CON IA"
      title="Proponer diagramación"
      subtitle="Cuéntale a la IA qué quieres destacar y te propone cómo ordenar el reporte."
      footer={
        <>
          <Button variant="outline" onClick={onClose}>Descartar</Button>
          {propuesta && (
            <Button variant="outline" disabled={pensando} onClick={() => generar((variante + 1) % VARIANTES.length)}>
              <Icon name="restore" size={14} color="currentColor" /> Otra propuesta
            </Button>
          )}
          <Button disabled={!propuesta || pensando} onClick={() => propuesta && onAplicar(propuesta.bloques)}>
            <Icon name="check" size={14} color="currentColor" /> Aplicar propuesta
          </Button>
        </>
      }
    >
      <div className="space-y-5">
        <div>
          <label htmlFor="ia-pedido" className="mb-1.5 block text-[12px] font-semibold text-cs-gris-oscuro">¿Qué quieres priorizar? (opcional)</label>
          <Textarea id="ia-pedido" value={pedido} onChange={(e) => setPedido(e.target.value)} placeholder="Ej.: Quiero ver primero los proyectos atrasados y la inversión por país." />
          <div className="mt-2 flex flex-wrap gap-2">
            {SUGERENCIAS.map((s) => (
              <button key={s} type="button" onClick={() => setPedido(s)} className="rounded-full border border-info-line bg-white px-3 py-1 text-xs font-medium text-primary hover:bg-surface-hover">
                {s}
              </button>
            ))}
          </div>
          <Button className="mt-4" disabled={pensando} onClick={() => generar(0)}>
            <Icon name="sparkles" size={14} color="currentColor" /> {propuesta ? 'Volver a proponer' : 'Generar propuesta'}
          </Button>
        </div>
        {pensando && (
          <div className="flex items-center gap-3 rounded-xl border border-border p-5 text-sm text-muted-foreground">
            <Spinner /> Analizando los datos del reporte y el diseño actual…
          </div>
        )}
        {propuesta && !pensando && <Resultado actual={bloques} propuesta={propuesta} />}
      </div>
    </Drawer>
  )
}

function Resultado({ actual, propuesta }: { actual: Bloque[]; propuesta: Propuesta }) {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <div className="mb-1.5 text-xs font-semibold text-muted-foreground">Diseño actual</div>
          <MiniEsquema bloques={actual} />
        </div>
        <div>
          <div className="mb-1.5 text-xs font-semibold text-primary">Propuesta · {propuesta.nombre}</div>
          <MiniEsquema bloques={propuesta.bloques} className="border-primary/40 bg-info-surface" />
        </div>
      </div>
      <Alert variant="info" title="Por qué lo armé así">
        <ul className="mt-1 list-disc space-y-1 pl-4">
          {propuesta.motivos.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </Alert>
      <p className="text-xs text-muted-foreground">Al aplicarla puedes seguir ajustando a mano: arrastrar, estirar, cambiar la forma o eliminar bloques.</p>
    </div>
  )
}
