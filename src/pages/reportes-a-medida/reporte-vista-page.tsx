import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router'
import { Badge, Breadcrumb, EmptyState, PageHeader, Select, Toast } from '@/shared/ui'
import { useToast } from '@/shared/lib/use-toast'
import { PmoFilterField } from '@/pages/proyectos/pmo/pmo-filters'
import { useReportes, type Reporte } from './lib/reportes-data'
import { PAISES, proyectosDelReporte, TODOS, UNIDADES, type FiltrosVista } from './lib/reporte-calculos'
import { useAccionesReportes } from './lib/use-acciones-reportes'
import { useDialogosReporte } from './lib/use-dialogos-reporte'
import { useEdicionDiseno } from './lib/use-edicion-diseno'
import { AccionesVista } from './components/vista/acciones-vista'
import { ReporteDiseno } from './components/vista/reporte-diseno'

const LISTA = '/proyectos/reportes-a-medida'
const filtrosDe = (r?: Reporte): FiltrosVista => ({ pais: r?.pais && PAISES.includes(r.pais) ? r.pais : TODOS, unidad: r && UNIDADES.includes(r.area) ? r.area : TODOS })

/** Un reporte a medida: sus bloques sobre la grilla. Quien puede gestionarlo lo edita; el resto lo agrega a sus reportes personales. */
export function ReporteVistaPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const [reportes, setReportes] = useReportes()
  const { message, showToast } = useToast()
  const acciones = useAccionesReportes(reportes, setReportes, showToast)
  const dialogos = useDialogosReporte(acciones, () => navigate(LISTA))
  const edicion = useEdicionDiseno()
  const r = reportes.find((x) => x.id === id)
  const [f, setF] = useState<FiltrosVista>(() => filtrosDe(r))

  // Cuenta una vista por visita (no cuando lo abre su autor) y, al cambiar de reporte, vuelve a sus filtros.
  const contado = useRef<string | null>(null)
  useEffect(() => {
    if (!id || contado.current === id) return
    contado.current = id
    setReportes((prev) => prev.map((x) => (x.id === id && !x.mio ? { ...x, vistas: x.vistas + 1 } : x)))
  }, [id, setReportes])

  // ?editar=1 abre el reporte directo en edición (al crearlo con el agente y elegir editar). Una sola vez por reporte.
  const abiertoEnEdicion = useRef<string | null>(null)
  const { iniciar } = edicion
  useEffect(() => {
    if (params.get('editar') !== '1' || !r || abiertoEnEdicion.current === r.id) return
    abiertoEnEdicion.current = r.id
    iniciar(r.bloques ?? [])
    setF(filtrosDe(r))
    setParams({}, { replace: true })
  }, [params, r, iniciar, setParams])

  if (!r) return <ReporteNoEncontrado />
  const lista = proyectosDelReporte(r.fuente, f)

  return (
    <div className="flex h-full flex-col">
      <Breadcrumb modulo="/proyectos" items={[{ label: 'Gestión de Proyectos', to: '/proyectos' }, { label: 'Reportes a medida', to: LISTA }, { label: r.titulo }]} />
      <PageHeader
        title={r.titulo}
        titleAddon={<Badge variant={r.estado === 'Publicado' ? 'success' : 'neutral'}>{r.estado === 'Publicado' ? 'Público' : 'Personal'}</Badge>}
        subtitle={r.objetivo || `${r.fuente} ${r.ejercicio}`}
        action={
          <AccionesVista
            reporte={r}
            lista={lista}
            gestiona={dialogos.puedeGestionar(r)}
            editando={edicion.editando}
            onEditarDiseno={() => edicion.iniciar(r.bloques ?? [])}
            onAgregarAMios={() => navigate(`${LISTA}/${acciones.duplicar(r)}`)}
            onCompartir={dialogos.onCompartir}
            onEliminar={dialogos.onEliminar}
          />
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
            {r.fuente} {r.ejercicio} · {r.bloques?.length ?? 0} bloques · {r.mio ? 'Tú' : r.autor} · Actualizado {r.actualizado}
          </p>
        </div>
        <ReporteDiseno reporte={r} lista={lista} edicion={edicion} onGuardar={(b) => acciones.guardarDiseno(r.id, b)} onEditarDatos={() => dialogos.onEditar(r)} />
      </main>
      {dialogos.dialogos}
      <Toast message={message} />
    </div>
  )
}

function ReporteNoEncontrado() {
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
