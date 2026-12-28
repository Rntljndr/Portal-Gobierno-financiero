import { Button, Drawer, Icon, Tag } from '@/shared/ui'
import type { Fuente } from '../../lib/reportes-data'
import { admiteFuente, CATALOGO, NOMBRE_FORMA, TIPOS, type Bloque, type TipoBloque } from '../../lib/bloques'

/** Catálogo de bloques para sumar al reporte. Marca los que ya están; igual se pueden repetir (p. ej. dos rankings). */
export function AgregarBloqueDrawer({ open, bloques, fuente, onClose, onAgregar }: { open: boolean; bloques: Bloque[]; fuente: Fuente; onClose: () => void; onAgregar: (t: TipoBloque) => void }) {
  if (!open) return null
  const presentes = new Set(bloques.map((b) => b.tipo))
  return (
    <Drawer open onClose={onClose} eyebrow="DISEÑO" title="Agregar datos al reporte" subtitle="Elige qué mostrar. Después lo mueves, lo estiras o cambias su forma." footer={<Button variant="outline" onClick={onClose}>Cerrar</Button>}>
      <ul className="space-y-3">
        {TIPOS.filter((t) => admiteFuente(t, fuente)).map((t) => {
          const d = CATALOGO[t]
          return (
            <li key={t} className="flex items-start gap-4 rounded-xl border border-border p-4">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[13px] font-semibold text-primary">{d.label}</span>
                  {presentes.has(t) && <Tag size="sm" color="gray">Ya está</Tag>}
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{d.descripcion}</p>
                <p className="mt-1 text-[11px] text-muted-foreground">Formas: {d.formas.map((f) => NOMBRE_FORMA[f]).join(', ')}</p>
              </div>
              <Button size="sm" variant="outline" onClick={() => onAgregar(t)}>
                <Icon name="plus" size={12} color="currentColor" /> Agregar
              </Button>
            </li>
          )
        })}
      </ul>
    </Drawer>
  )
}
