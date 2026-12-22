import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { Badge, Breadcrumb, Button, EmptyState, Icon, PageHeader, Select, Toast } from '@/shared/ui'
import { useToast } from '@/shared/lib/use-toast'
import { PmoFilterField } from '@/pages/proyectos/pmo/pmo-filters'
import { NOMBRE_PLANTILLA, useReportes } from './lib/reportes-data'
import { descargarCsv, PAISES, proyectosDelReporte, TODOS, UNIDADES, type FiltrosVista } from './lib/reporte-calculos'
import { useAccionesReportes } from './lib/use-acciones-reportes'
import { ReporteContenido } from './components/vista/reporte-contenido'

const LISTA = '/proyectos/reportes-a-medida'

/** Un reporte a medida armado en el portal con los proyectos de Gestión de Proyectos. */
export function ReporteVistaPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [reportes, setReportes] = useReportes()
  const { message, showToast } = useToast()
  const acciones = useAccionesReportes(reportes, setReportes, showToast)
  const r = reportes.find((x) => x.id === id)
  const [f, setF] = useState<FiltrosVista>({ pais: TODOS, unidad: r && UNIDADES.includes(r.area) ? r.area : TODOS })

  // Cuenta una vista por visita (no cuando lo abre su autor).
  const contado = useRef<string | null>(null)
  useEffect(() => {
    if (!id || contado.current === id) return
    contado.current = id
    setReportes((prev) => prev.map((x) => (x.id === id && !x.mio ? { ...x, vistas: x.vistas + 1 } : x)))
  }, [id, setReportes])

  if (!r) {
    return (
      <div className="flex h-full flex-col">
        <Breadcrumb modulo="/proyectos" items={[{ label: 'Gestión de Proyectos', to: '/proyectos' }, { label: 'Reportes a medida', to: LISTA }, { label: 'No encontrado' }]} />
        <EmptyState className="mt-10" icon="search" title="Este reporte ya no existe" text="Puede que su autor lo haya eliminado." />
        <div className="mt-4 flex justify-center">
          <Link to={LISTA} className="text-sm font-semibold text-primary hover:underline">Volver a Reportes a medida</Link>
        </div>
      </div>
    )
  }
  const lista = proyectosDelReporte(r.fuente, f)

  return (
    <div className="flex h-full flex-col">
      <Breadcrumb modulo="/proyectos" items={[{ label: 'Gestión de Proyectos', to: '/proyectos' }, { label: 'Reportes a medida', to: LISTA }, { label: r.titulo }]} />
      <PageHeader
        title={r.titulo}
        titleAddon={<Badge variant={r.estado === 'Publicado' ? 'success' : 'neutral'}>{r.estado}</Badge>}
        subtitle={r.objetivo || `${r.fuente} ${r.ejercicio}`}
        action={
          <>
            <Button variant="outline" onClick={() => navigate(LISTA)}>
              <Icon name="chevron_left" size={14} color="currentColor" /> Volver
            </Button>
            {r.mio && r.estado === 'Borrador' && (
              <Button variant="outline" onClick={() => acciones.publicar(r)}>
                <Icon name="send" size={14} color="currentColor" /> Publicar
              </Button>
            )}
            <Button onClick={() => descargarCsv(r.titulo, lista)}>
              <Icon name="download" size={14} color="currentColor" /> Exportar
            </Button>
          </>
        }
      />
      <main className="w-full max-w-[1600px] flex-1 space-y-5 px-8 pt-6 pb-10">
        <div className="flex flex-wrap items-end gap-4">
          <PmoFilterField label="País">
            <Select className="w-48" value={f.pais} onChange={(v) => setF({ ...f, pais: v })} options={[TODOS, ...PAISES]} aria-label="País" />
          </PmoFilterField>
          <PmoFilterField label="Unidad de negocio">
            <Select className="w-56" value={f.unidad} onChange={(v) => setF({ ...f, unidad: v })} options={[TODOS, ...UNIDADES]} aria-label="Unidad de negocio" />
          </PmoFilterField>
          <p className="ml-auto pb-2 text-xs text-muted-foreground">
            {r.fuente} {r.ejercicio} · {NOMBRE_PLANTILLA[r.plantilla]} · {r.mio ? 'Tú' : r.autor} · Actualizado {r.actualizado}
          </p>
        </div>
        <ReporteContenido reporte={r} lista={lista} />
      </main>
      <Toast message={message} />
    </div>
  )
}
