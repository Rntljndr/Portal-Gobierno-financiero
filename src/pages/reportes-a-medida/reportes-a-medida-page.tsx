import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import { Breadcrumb, Button, Icon, PageHeader, Toast } from '@/shared/ui'
import { useToast } from '@/shared/lib/use-toast'
import { NOMBRE_PLANTILLA, SIN_FILTROS, useReportes, type FiltrosReportes, type Reporte } from './lib/reportes-data'
import { useAccionesReportes } from './lib/use-acciones-reportes'
import { ReportesFiltros } from './components/reportes-filtros'
import { ReportesLista, type Vista } from './components/reportes-lista'
import { CrearReporteDrawer } from './components/crear-reporte-drawer'
import { ReporteDetalleDrawer } from './components/reporte-detalle-drawer'

/** Reportes a medida: la biblioteca de reportes publicados por el equipo y los reportes propios. */
export function ReportesAMedidaPage() {
  const navigate = useNavigate()
  const [reportes, setReportes] = useReportes()
  const [vista, setVista] = useState<Vista>('biblioteca')
  const [busqueda, setBusqueda] = useState('')
  const [filtros, setFiltros] = useState<FiltrosReportes>(SIN_FILTROS)
  const [filtrosAbiertos, setFiltrosAbiertos] = useState(false)
  const [creando, setCreando] = useState(false)
  const [abierto, setAbierto] = useState<Reporte | null>(null)
  const { message, showToast } = useToast()
  const acciones = useAccionesReportes(reportes, setReportes, showToast)

  const biblioteca = reportes.filter((r) => r.estado === 'Publicado')
  const mios = reportes.filter((r) => r.mio)
  const visibles = useMemo(() => filtrar(vista === 'biblioteca' ? biblioteca : mios, busqueda, filtros), [vista, biblioteca, mios, busqueda, filtros])
  const cerrarCon = (fn: (r: Reporte) => void) => (r: Reporte) => {
    fn(r)
    setAbierto(null)
  }

  return (
    <div className="flex h-full flex-col">
      <Breadcrumb modulo="/proyectos" items={[{ label: 'Gestión de Proyectos', to: '/proyectos' }, { label: 'Reportes a medida' }]} />
      <PageHeader
        title="Reportes a medida"
        subtitle="Crea tus propios reportes de proyectos o usa los que publicó el equipo"
        action={
          <Button onClick={() => setCreando(true)}>
            <Icon name="plus" size={14} color="currentColor" /> Crear reporte
          </Button>
        }
      />
      <main className="w-full max-w-[1600px] flex-1 space-y-5 px-8 pt-6 pb-10">
        <ReportesFiltros busqueda={busqueda} onBusqueda={setBusqueda} filtros={filtros} onFiltros={setFiltros} abierto={filtrosAbiertos} onAbierto={setFiltrosAbiertos} />
        <ReportesLista vista={vista} onVista={setVista} visibles={visibles} totalBiblioteca={biblioteca.length} totalMios={mios.length} onAbrir={setAbierto} onPublicar={acciones.publicar} />
      </main>
      <CrearReporteDrawer
        open={creando}
        onClose={() => setCreando(false)}
        onCrear={(n) => {
          const id = acciones.crear(n)
          setCreando(false)
          navigate(`/proyectos/reportes-a-medida/${id}`)
        }}
      />
      <ReporteDetalleDrawer
        reporte={abierto}
        onClose={() => setAbierto(null)}
        onAbrir={(r) => navigate(`/proyectos/reportes-a-medida/${r.id}`)}
        onDuplicar={cerrarCon((r) => {
          acciones.duplicar(r)
          setVista('mios')
        })}
        onPublicar={cerrarCon(acciones.publicar)}
        onEliminar={cerrarCon(acciones.eliminar)}
      />
      <Toast message={message} />
    </div>
  )
}

function filtrar(lista: Reporte[], busqueda: string, f: FiltrosReportes) {
  const q = busqueda.trim().toLowerCase()
  return lista.filter(
    (r) =>
      (!q || [r.titulo, r.objetivo, r.autor, r.area, r.fuente, NOMBRE_PLANTILLA[r.plantilla]].some((t) => t.toLowerCase().includes(q))) &&
      (!f.fuente || r.fuente === f.fuente) &&
      (!f.area || r.area === f.area) &&
      (!f.plantilla || r.plantilla === f.plantilla),
  )
}
