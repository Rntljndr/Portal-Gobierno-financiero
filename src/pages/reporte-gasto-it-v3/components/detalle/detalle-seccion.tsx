import { useState } from 'react'
import { Button, Icon, Tag } from '@/shared/ui'
import { useReporte } from '../../lib/contexto'
import {
  aplicarFiltros,
  construirPivot,
  DIM_LABEL,
  eliminarVista,
  guardarVista,
  listarVistas,
  metricasVisibles,
  PERIODOS,
  SIN_NEGOCIO,
  VISTAS_PREDEFINIDAS,
  type DetalleEstado,
  type DimId,
  type Filtros,
  type PivotNodo,
} from '../../lib'
import { Seccion } from '../base/seccion'
import { DescargaTabla } from './descarga-tabla'
import { ConfigDrawer } from './config-drawer'
import { PivotTabla } from './pivot-tabla'
import { BarraDetalle } from './barra-detalle'
import { VistasBar } from './vistas-bar'

/** "Configurar tabla" y "Guardar como vista" quedan ocultos por ahora (el código sigue disponible):
 * cambiar a `true` para volver a mostrarlos. */
const EDICION_VISTAS = false

/** Pestañas de negocio que no aplican en Origen ML (el gasto en origen no se abre por negocio). */
const SIN_ORIGEN = ['División', 'Negocio / Bandera']

interface DetalleSeccionProps {
  estado: DetalleEstado
  onChange: (e: DetalleEstado) => void
  defaultOpen: boolean
}

/** D. Detalle del gasto, como el del Reporte Tecnología: una pestaña por dimensión, tabla con apertura por
 * niveles en el período elegido arriba, filtros propios sobre la sección y evolutivo de la fila seleccionada. */
export function DetalleSeccion({ estado, onChange, defaultOpen }: DetalleSeccionProps) {
  const { lineasAbajo: lineas, moneda, periodo, vistaMoneda, rol, alcance } = useReporte()
  const [, refrescar] = useState(0)
  const [config, setConfig] = useState(false)
  const [selKey, setSelKey] = useState<string | null>(null)
  const filtradas = aplicarFiltros(lineas, estado.filtros)
  const origen = vistaMoneda === 'origen'
  const aperturas = origen ? estado.aperturas.filter((x) => x !== 'negocio' && x !== 'division') : estado.aperturas
  const nodos = construirPivot(filtradas, aperturas.length ? aperturas : ['pais'], periodo)
  const sel = selKey ? buscar(nodos, selKey) : null
  // Las mismas columnas en la tabla y en su descarga (sin HC si no hay nómina; sin forecast en años cerrados).
  const metricas = metricasVisibles(estado.metricas, filtradas)
  // En Origen no hay negocio: se llega solo hasta el país (de origen). En Negocio no van gerencia, equipo,
  // responsable ni rubro (ya se elige arriba).
  const fuera = [...(vistaMoneda === 'origen' ? SIN_ORIGEN : []), ...(rol === 'negocio' ? SIN_NEGOCIO : [])]
  const tabs = VISTAS_PREDEFINIDAS.filter((v) => !fuera.includes(v.nombre))
  const vistas = EDICION_VISTAS ? listarVistas() : tabs
  const base = vistas.find((v) => v.nombre === estado.vista)
  const modificada = !base || base.aperturas.join() !== estado.aperturas.join() || base.metricas.join() !== estado.metricas.join()
  const elegir = (nombre: string) => {
    const v = vistas.find((x) => x.nombre === nombre)
    // Cambiar de dimensión conserva las columnas elegidas en "Columnas".
    if (v) onChange({ ...estado, vista: v.nombre, aperturas: v.aperturas })
  }


  return (
    <div id="detalle" className="flex scroll-mt-4 flex-col gap-3">
      <Seccion titulo="Detalle del gasto" subtitulo={`${alcance.pais === 'todos' ? 'Todos los países' : alcance.pais} · ${PERIODOS.find((p) => p.value === periodo)!.label} · abre una fila para bajar de nivel hasta el servicio.`} defaultOpen={defaultOpen}>
        <div className="flex flex-col gap-4">
          {EDICION_VISTAS && (
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="outline" onClick={() => setConfig(true)}>
                <Icon name="config" size={16} color="currentColor" /> Configurar tabla
              </Button>
              <VistasBar
                vistas={vistas.filter((v) => !v.predefinida)}
                activa={modificada ? '' : estado.vista}
                modificada={modificada}
                onElegir={(v) => elegir(v.nombre)}
                onGuardar={(nombre) => {
                  guardarVista({ nombre, aperturas: estado.aperturas, metricas: estado.metricas })
                  onChange({ ...estado, vista: nombre })
                }}
                onEliminar={(nombre) => {
                  eliminarVista(nombre)
                  refrescar((n) => n + 1)
                }}
              />
            </div>
          )}
          <BarraDetalle
            tabs={tabs.map((v) => v.nombre)}
            activa={tabs.find((v) => v.aperturas.join() === estado.aperturas.join())?.nombre ?? ''}
            onTab={elegir}
            columnas={estado.metricas}
            onColumnas={(ids) => onChange({ ...estado, metricas: ids })}
            extra={<DescargaTabla nodos={nodos} metricas={metricas} lineas={filtradas} vista={estado.vista} aperturas={aperturas.length ? aperturas : ['pais']} />}
          />
          <FiltrosChips filtros={estado.filtros} onChange={(filtros) => onChange({ ...estado, filtros })} />
          <PivotTabla nodos={nodos} lineas={filtradas} metricas={metricas} moneda={moneda} periodo={periodo} seleccion={sel?.key ?? null} onSeleccion={(nodo) => setSelKey(nodo.key)} />
        </div>
        {EDICION_VISTAS && (
          <ConfigDrawer open={config} onClose={() => setConfig(false)} aperturas={estado.aperturas} metricas={estado.metricas} onChange={(aperturas, metricas) => onChange({ ...estado, aperturas, metricas })} />
        )}
      </Seccion>
    </div>
  )
}

function FiltrosChips({ filtros, onChange }: { filtros: Filtros; onChange: (f: Filtros) => void }) {
  const activos = (Object.entries(filtros) as [DimId, string[]][]).flatMap(([d, vs]) => (vs ?? []).map((v) => ({ d, v })))
  if (!activos.length) return null
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs">
      <span className="font-bold text-muted-foreground">Filtros activos</span>
      {activos.map(({ d, v }) => (
        <Tag key={`${d}-${v}`} color="blue" size="sm">
          {DIM_LABEL[d]}: <b className="font-bold">{v}</b>
          <button type="button" aria-label={`Quitar ${v}`} onClick={() => onChange({ ...filtros, [d]: filtros[d]!.filter((x) => x !== v) })}>
            <Icon name="x_close" size={11} color="currentColor" />
          </button>
        </Tag>
      ))}
    </div>
  )
}

function buscar(nodos: PivotNodo[], key: string): PivotNodo | null {
  for (const n of nodos) {
    if (n.key === key) return n
    const h = buscar(n.hijos, key)
    if (h) return h
  }
  return null
}

