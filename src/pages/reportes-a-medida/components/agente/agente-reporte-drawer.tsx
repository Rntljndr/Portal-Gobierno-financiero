import { useEffect, useRef, useState } from 'react'
import { Button, Drawer, Icon } from '@/shared/ui'
import { ajustarBorrador, crearBorrador, SUGERENCIAS_AGENTE, type Borrador } from '../../lib/agente-reportes'
import { AgenteMensajes, type Mensaje } from './agente-mensajes'

const AJUSTES = ['Agrega beneficios', 'Quita la tabla', 'Salud en dona', 'Más compacto']
const BIENVENIDA: Mensaje = { de: 'agente', texto: 'Hola. Cuéntame qué quieres ver y armo el reporte con los proyectos de Gestión de Proyectos. Queda en tu espacio personal y después lo puedes editar.' }

interface AgenteReporteDrawerProps {
  open: boolean
  /** Pedido con el que se abre (desde la barra del espacio personal). */
  inicial: string
  onClose: () => void
  onCrear: (b: Borrador, editar: boolean) => void
}

/** El agente arma el reporte conversando: entiende el pedido, muestra la vista previa y acepta ajustes antes de crearlo. */
export function AgenteReporteDrawer(props: AgenteReporteDrawerProps) {
  if (!props.open) return null
  return <Conversacion {...props} />
}

function Conversacion({ inicial, onClose, onCrear }: AgenteReporteDrawerProps) {
  const [mensajes, setMensajes] = useState<Mensaje[]>(() => (inicial.trim() ? [BIENVENIDA, { de: 'usuario', texto: inicial.trim() }] : [BIENVENIDA]))
  const [borrador, setBorrador] = useState<Borrador | null>(null)
  const actual = useRef<Borrador | null>(null)
  actual.current = borrador
  const [pendiente, setPendiente] = useState<string | null>(inicial.trim() || null)
  const [paso, setPaso] = useState(0)
  const [texto, setTexto] = useState('')

  // Simula el trabajo del agente: tres pasos visibles y la respuesta con la vista previa.
  useEffect(() => {
    if (!pendiente) return
    const t1 = setTimeout(() => setPaso(1), 450)
    const t2 = setTimeout(() => setPaso(2), 900)
    const t3 = setTimeout(() => {
      const r = actual.current ? ajustarBorrador(actual.current, pendiente) : crearBorrador(pendiente)
      setBorrador(r.borrador)
      setMensajes((m) => [...m, { de: 'agente', texto: r.mensaje, cambios: r.cambios, borrador: r.cambios.length ? r.borrador : undefined }])
      setPendiente(null)
    }, 1350)
    return () => {
      ;[t1, t2, t3].forEach(clearTimeout)
    }
  }, [pendiente])

  const enviar = (t: string) => {
    if (!t.trim() || pendiente) return
    setMensajes((m) => [...m, { de: 'usuario', texto: t.trim() }])
    setPaso(0)
    setPendiente(t.trim())
    setTexto('')
  }

  return (
    <Drawer
      open
      half
      onClose={onClose}
      headerVariant="dark"
      eyebrow="AGENTE DE REPORTES"
      title="Crear reporte con el agente"
      subtitle="Se guarda en tu espacio personal."
      footer={
        <div className="w-full space-y-3">
          <div className="flex flex-wrap gap-2">
            {(borrador ? AJUSTES : SUGERENCIAS_AGENTE).map((s) => (
              <button key={s} type="button" disabled={!!pendiente} onClick={() => enviar(s)} className="rounded-full border border-info-line bg-white px-3 py-1 text-xs font-medium text-primary hover:bg-surface-hover disabled:opacity-50">
                {s}
              </button>
            ))}
          </div>
          <form className="flex gap-2" onSubmit={(e) => (e.preventDefault(), enviar(texto))}>
            <input value={texto} onChange={(e) => setTexto(e.target.value)} placeholder={borrador ? 'Pide un ajuste: «solo Perú», «top 3», «agrega evolución»…' : 'Describe el reporte que necesitas…'} aria-label="Mensaje para el agente" className="h-[41px] min-w-0 flex-1 rounded-lg border border-border bg-white px-3 text-[13px] outline-none hover:border-border-strong focus:border-primary placeholder:text-muted-foreground" />
            <Button type="submit" disabled={!texto.trim() || !!pendiente} aria-label="Enviar">
              <Icon name="send" size={14} color="currentColor" />
            </Button>
          </form>
          <div className="flex justify-end gap-2.5 border-t border-border pt-3">
            <Button variant="outline" onClick={onClose}>Cancelar</Button>
            <Button variant="outline" disabled={!borrador || !!pendiente} onClick={() => borrador && onCrear(borrador, true)}>
              <Icon name="dashboard" size={14} color="currentColor" /> Crear y editar diseño
            </Button>
            <Button disabled={!borrador || !!pendiente} onClick={() => borrador && onCrear(borrador, false)}>
              <Icon name="check" size={14} color="currentColor" /> Crear en mi espacio
            </Button>
          </div>
        </div>
      }
    >
      <AgenteMensajes mensajes={mensajes} pensando={!!pendiente} paso={paso} />
    </Drawer>
  )
}
