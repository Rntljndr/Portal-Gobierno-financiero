import { useEffect, useRef, useState } from 'react'
import { Button, Icon } from '@/shared/ui'
import type { ProyectoReporte } from '../../lib/proyectos-datos'
import type { Reporte } from '../../lib/reportes-data'
import { descargarCsv } from '../../lib/reporte-calculos'
import { descargarReporte, nombreDelArchivo } from '../../lib/archivo-reporte'

/** "Descargar" del reporte: los datos que se ven (CSV, para Excel) o el archivo del reporte (para subirlo o compartirlo). */
export function DescargarReporte({ reporte: r, lista }: { reporte: Reporte; lista: ProyectoReporte[] }) {
  const [abierto, setAbierto] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!abierto) return
    const cerrar = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setAbierto(false)
    }
    document.addEventListener('mousedown', cerrar)
    return () => document.removeEventListener('mousedown', cerrar)
  }, [abierto])
  const opciones = [
    { titulo: 'Datos en Excel (CSV)', detalle: `${lista.length} proyectos, con los filtros que estás viendo.`, accion: () => descargarCsv(r.titulo, lista) },
    { titulo: 'Archivo del reporte', detalle: `${nombreDelArchivo(r)} · se sube en "Subir reporte" para ver el mismo diseño.`, accion: () => descargarReporte(r) },
  ]
  return (
    <div ref={ref} className="relative">
      <Button variant="outline" onClick={() => setAbierto((v) => !v)} aria-expanded={abierto} aria-haspopup="menu">
        <Icon name="download" size={14} color="currentColor" /> Descargar
        <Icon name={abierto ? 'chevron_up' : 'chevron_down'} size={14} color="currentColor" />
      </Button>
      {abierto && (
        <div role="menu" aria-label="Qué descargar" className="absolute top-full right-0 z-40 mt-2 w-80 rounded-xl border border-border-table bg-white p-2 shadow-m">
          {opciones.map((o) => (
            <button
              key={o.titulo}
              type="button"
              role="menuitem"
              onClick={() => {
                o.accion()
                setAbierto(false)
              }}
              className="flex w-full flex-col items-start rounded-lg p-2.5 text-left hover:bg-surface-hover"
            >
              <span className="text-[13px] font-semibold text-primary">{o.titulo}</span>
              <span className="text-xs text-muted-foreground">{o.detalle}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
