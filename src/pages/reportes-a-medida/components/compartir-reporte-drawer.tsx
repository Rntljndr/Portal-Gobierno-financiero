import { useState } from 'react'
import { Alert, Button, Drawer, Icon, IconBox, Switch, Textarea } from '@/shared/ui'
import { useRole } from '@/shared/context/use-role'
import { descargarReporte, nombreDelArchivo } from '../lib/archivo-reporte'
import type { Reporte } from '../lib/reportes-data'
import { CORREO, CorreosInput } from './correos-input'

interface CompartirProps {
  reporte: Reporte | null
  onClose: () => void
  onCompartir: (r: Reporte, correos: string[], publicado: boolean) => void
}

/** Compartir un reporte: todos pueden enviar su archivo por correo; Control de Gestión además lo publica para todos. */
export function CompartirReporteDrawer({ reporte, onClose, onCompartir }: CompartirProps) {
  if (!reporte) return null
  return <Contenido key={reporte.id} reporte={reporte} onClose={onClose} onCompartir={onCompartir} />
}

function Contenido({ reporte: r, onClose, onCompartir }: CompartirProps & { reporte: Reporte }) {
  const esCdg = useRole().role === 'cdg'
  const estabaPublicado = r.estado === 'Publicado'
  const [correos, setCorreos] = useState<string[]>([])
  const [pendiente, setPendiente] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [publicado, setPublicado] = useState(estabaPublicado)

  const pendienteValido = CORREO.test(pendiente.trim()) ? [pendiente.trim().toLowerCase()] : []
  const destinatarios = [...new Set([...correos, ...pendienteValido])]
  const cambiaPublicacion = esCdg && publicado !== estabaPublicado
  const listo = destinatarios.length > 0 || cambiaPublicacion
  const etiqueta =
    destinatarios.length > 0 ? (cambiaPublicacion ? (publicado ? 'Enviar y publicar' : 'Enviar y quitar de públicos') : 'Enviar reporte') : publicado ? 'Publicar reporte' : 'Quitar de públicos'

  return (
    <Drawer
      open
      onClose={onClose}
      eyebrow={`COMPARTIR · ${r.id}`}
      title={r.titulo}
      subtitle={esCdg ? 'Envíalo por correo o publícalo para todos los usuarios.' : 'Envía el reporte por correo a quien lo necesite.'}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>Cancelar</Button>
          <Button disabled={!listo} onClick={() => onCompartir(r, destinatarios, esCdg ? publicado : estabaPublicado)}>
            <Icon name="send" size={14} color="currentColor" /> {etiqueta}
          </Button>
        </>
      }
    >
      <div className="space-y-5">
        <section className="space-y-4 rounded-xl border border-border p-5">
          <div>
            <h3 className="font-semibold text-primary">Enviar por correo</h3>
            <p className="mt-1 text-xs text-muted-foreground">Le llega un archivo con el reporte. Para verlo, lo sube en «Crear reporte» → «Subir un reporte».</p>
          </div>
          <div>
            <label htmlFor="compartir-correo" className="mb-1.5 block text-[12px] font-semibold text-cs-gris-oscuro">Correos</label>
            <CorreosInput correos={correos} onChange={setCorreos} onPendiente={setPendiente} />
          </div>
          <div>
            <label htmlFor="compartir-mensaje" className="mb-1.5 block text-[12px] font-semibold text-cs-gris-oscuro">Mensaje (opcional)</label>
            <Textarea id="compartir-mensaje" value={mensaje} onChange={(e) => setMensaje(e.target.value)} placeholder="Ej.: Te comparto la vista que revisamos en el comité." />
          </div>
          <div className="flex items-center gap-3 rounded-lg bg-surface-elevated p-3">
            <IconBox icon="download" size="sm" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-[12.5px] font-semibold text-foreground">{nombreDelArchivo(r)}</div>
              <div className="text-[11px] text-muted-foreground">Archivo adjunto · guarda cómo está armado el reporte</div>
            </div>
            <Button size="sm" variant="ghost" onClick={() => descargarReporte(r)}>Descargar</Button>
          </div>
        </section>
        {esCdg && <Publicacion publicado={publicado} onPublicado={setPublicado} estabaPublicado={estabaPublicado} autor={r.mio ? null : r.autor} />}
      </div>
    </Drawer>
  )
}

function Publicacion({ publicado, onPublicado, estabaPublicado, autor }: { publicado: boolean; onPublicado: (v: boolean) => void; estabaPublicado: boolean; autor: string | null }) {
  return (
    <section className="space-y-4 rounded-xl border border-border p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-semibold text-primary">Publicar en Reportes públicos</h3>
          <p className="mt-1 text-xs text-muted-foreground">Solo Control de Gestión publica. Todos los usuarios lo verán; solo Control de Gestión podrá editarlo o eliminarlo.</p>
        </div>
        <Switch checked={publicado} onChange={onPublicado} label="Publicar en Reportes públicos" />
      </div>
      {publicado && !estabaPublicado && (
        <Alert variant="info" title="Se publicará al confirmar">
          Pasa de tu espacio personal a Reportes públicos{autor ? `, con ${autor} como autor` : ''}.
        </Alert>
      )}
      {!publicado && estabaPublicado && (
        <Alert variant="warning" title="Dejará de estar en Reportes públicos">
          {autor ? `Vuelve al espacio personal de ${autor}` : 'Vuelve a tu espacio personal'} y los demás usuarios ya no lo verán.
        </Alert>
      )}
    </section>
  )
}
