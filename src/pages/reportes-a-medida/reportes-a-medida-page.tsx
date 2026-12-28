import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router'
import { Breadcrumb, Button, Icon, PageHeader, Toast } from '@/shared/ui'
import { useToast } from '@/shared/lib/use-toast'
import { NOMBRE_PLANTILLA, SIN_FILTROS, useReportes, type FiltrosReportes, type Reporte } from './lib/reportes-data'
import { useAccionesReportes } from './lib/use-acciones-reportes'
import { useDialogosReporte } from './lib/use-dialogos-reporte'
import { ReportesFiltros } from './components/reportes-filtros'
import { ReportesLista, type Vista } from './components/reportes-lista'
import { CrearReporteDrawer } from './components/crear-reporte-drawer'
import { AgenteBanner } from './components/agente/agente-banner'
import { AgenteReporteDrawer } from './components/agente/agente-reporte-drawer'
import { currentExercise } from '@/data/exercises'

const LISTA = '/proyectos/reportes-a-medida'

/** Reportes a medida: los públicos (los controla Control de Gestión) y el espacio personal de cada usuario. */
export function ReportesAMedidaPage() {
  const navigate = useNavigate()
  const [reportes, setReportes] = useReportes()
  const [vista, setVista] = useState<Vista>('publicos')
  const [busqueda, setBusqueda] = useState('')
  const [filtros, setFiltros] = useState<FiltrosReportes>(SIN_FILTROS)
  const [filtrosAbiertos, setFiltrosAbiertos] = useState(false)
  const [creando, setCreando] = useState(false)
  const [agente, setAgente] = useState<string | null>(null)
  const { message, showToast } = useToast()
  const acciones = useAccionesReportes(reportes, setReportes, showToast)
  const { dialogos, esCdg, ...accionesCard } = useDialogosReporte(acciones)

  const publicos = reportes.filter((r) => r.estado === 'Publicado')
  const personales = reportes.filter((r) => r.mio && r.estado !== 'Publicado')
  const visibles = useMemo(() => filtrar(vista === 'publicos' ? publicos : personales, busqueda, filtros), [vista, publicos, personales, busqueda, filtros])

  return (
    <div className="flex h-full flex-col">
      <Breadcrumb modulo="/proyectos" items={[{ label: 'Gestión de Proyectos', to: '/proyectos' }, { label: 'Reportes a medida' }]} />
      <PageHeader
        title="Reportes a medida"
        subtitle="Usa los reportes públicos o crea los tuyos con el agente en tu espacio personal"
        action={
          <>
            <Button variant="outline" onClick={() => setCreando(true)}>
              <Icon name="upload" size={14} color="currentColor" /> Subir reporte
            </Button>
            <Button onClick={() => setAgente('')}>
              <Icon name="sparkles" size={14} color="currentColor" /> Crear reporte
            </Button>
          </>
        }
      />
      <main className="w-full max-w-[1600px] flex-1 space-y-5 px-8 pt-6 pb-10">
        <ReportesFiltros busqueda={busqueda} onBusqueda={setBusqueda} filtros={filtros} onFiltros={setFiltros} abierto={filtrosAbiertos} onAbierto={setFiltrosAbiertos} />
        <ReportesLista
          vista={vista}
          onVista={setVista}
          visibles={visibles}
          totalPublicos={publicos.length}
          totalPersonales={personales.length}
          esCdg={esCdg}
          encabezadoPersonal={<AgenteBanner onPedir={setAgente} />}
          onAbrir={(r: Reporte) => navigate(`${LISTA}/${r.id}`)}
          {...accionesCard}
        />
      </main>
      <CrearReporteDrawer
        open={creando}
        onClose={() => setCreando(false)}
        onGuardar={(n) => {
          const id = acciones.crear(n)
          setCreando(false)
          navigate(`${LISTA}/${id}`)
        }}
      />
      <AgenteReporteDrawer
        open={agente !== null}
        inicial={agente ?? ''}
        onClose={() => setAgente(null)}
        onCrear={(b, editar) => {
          const id = acciones.crear({ ...b, ejercicio: currentExercise.year, plantilla: 'resumen', publicar: false })
          setAgente(null)
          navigate(`${LISTA}/${id}${editar ? '?editar=1' : ''}`)
        }}
      />
      {dialogos}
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
