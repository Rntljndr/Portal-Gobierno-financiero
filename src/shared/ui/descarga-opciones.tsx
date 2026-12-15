import { useEffect, useRef, useState } from 'react'
import { Button } from './button'
import { Icon } from './icon'

export type AlcanceDescarga = 'filtros' | 'todo'

const OPCIONES: { value: AlcanceDescarga; label: string; detalle: string }[] = [
  { value: 'filtros', label: 'Según filtros', detalle: 'Lo que estás viendo: país, moneda y filtros aplicados.' },
  { value: 'todo', label: 'Todo', detalle: 'Todos los países, sin filtros. En moneda local, cada país en su moneda.' },
]

/** "Descargar" de los reportes (handoff 19-nov): elige entre descargar según los filtros aplicados (marcada por
 * defecto, para no frenar la descarga) o todo el reporte. */
export function DescargaOpciones({ onDescargar, disabled = false, formato = 'CSV' }: { onDescargar: (alcance: AlcanceDescarga) => void; disabled?: boolean; formato?: 'CSV' | 'Excel' }) {
  const [abierto, setAbierto] = useState(false)
  const [alcance, setAlcance] = useState<AlcanceDescarga>('filtros')
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!abierto) return
    const cerrar = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setAbierto(false)
    document.addEventListener('mousedown', cerrar)
    return () => document.removeEventListener('mousedown', cerrar)
  }, [abierto])
  return (
    <div ref={ref} className="relative">
      <Button variant="outline" size="sm" onClick={() => setAbierto((v) => !v)} disabled={disabled} aria-expanded={abierto}>
        <Icon name="download" size={14} color="currentColor" />
        Descargar
        <Icon name={abierto ? 'chevron_up' : 'chevron_down'} size={14} color="currentColor" />
      </Button>
      {abierto && (
        <div className="absolute top-full right-0 z-30 mt-2 w-72 rounded-xl border border-border-table bg-white p-3 shadow-m" role="dialog" aria-label="Opciones de descarga">
          <div className="mb-2 text-xs font-bold text-foreground">¿Qué quieres descargar?</div>
          <div className="flex flex-col gap-1" role="radiogroup">
            {OPCIONES.map((o) => (
              <label key={o.value} className="flex cursor-pointer items-start gap-2 rounded-lg p-2 hover:bg-surface-hover">
                <input type="radio" name="alcance-descarga" checked={alcance === o.value} onChange={() => setAlcance(o.value)} className="mt-0.5 size-4 accent-primary" />
                <span className="flex flex-col">
                  <span className="text-xs font-medium text-foreground">{o.label}</span>
                  <span className="text-xxs text-muted-foreground">{o.detalle}</span>
                </span>
              </label>
            ))}
          </div>
          <Button
            size="sm"
            className="mt-2 w-full justify-center"
            onClick={() => {
              onDescargar(alcance)
              setAbierto(false)
            }}
          >
            Descargar {formato}
          </Button>
        </div>
      )}
    </div>
  )
}
