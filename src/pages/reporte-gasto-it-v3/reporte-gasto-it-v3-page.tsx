import { useState } from 'react'
import { fijarAnioAnterior, useAnioAnteriorGuardado } from '@/shared/lib/anio-anterior'
import { useSearchParams } from 'react-router'
import { Alert, Breadcrumb, ConfiguracionesButton, EmptyState, PageHeader } from '@/shared/ui'
import { BarraPreliminares } from './components/gestion/barra-preliminares'
import { V3_EJERCICIO, V3_MES_EN_CURSO, V3_MESES_LARGOS, v3LineasDe, type V3Pais } from '@/data/gasto-it-v3'
import { ReporteContext, type ReporteCtx } from './lib/contexto'
import { useReporteEstado } from './lib/use-reporte-estado'
import { alcanceLabel, aplicarFiltros, enGrupos, fijarCodigoEnMontos, fijarEjercicio, fijarMesesPeriodo, lineasDelAlcance, monedaDe, ROL_CONFIG, useConfiguraciones, type VistaMoneda } from './lib'
import { EjercicioSelector } from './components/encabezado/ejercicio-selector'
import { BarraSeleccion } from './components/encabezado/barra-seleccion'
import { FiltrosGlobales } from './components/encabezado/filtros-globales'
import { RegionLocal } from './components/ejecutiva/region-local'
import { MonedaSelector } from './components/encabezado/moneda-selector'
import { VistaEjecutiva } from './components/ejecutiva/vista-ejecutiva'
import { DetalleSeccion } from './components/detalle/detalle-seccion'
import { GestionVista } from './components/gestion/gestion-vista'
import { MIGAS } from '@/shared/lib/migas'

/** R. Ejercicio en curso — tres visiones: Tecnología, Negocio y Gestión del gasto (forecast en edición y
 * preliminares en destino), siempre del año en curso. R. Ejercicios anteriores (`anteriores`) usa la misma vista
 * con un selector de año cerrado: real del año contra su plan y el año anterior, sin proyección. */
export function ReporteGastoItV3Page({ anteriores = false }: { anteriores?: boolean }) {
  const s = useReporteEstado()
  const configs = useConfiguraciones(s)
  const [params] = useSearchParams()
  const [periodoVisible, setPeriodoVisible] = useState(true)
  const [rubroVisible, setRubroVisible] = useState(true)
  const [meses, setMeses] = useState<number[] | null>(null)
  // Ejercicios anteriores: el año elegido en esa sección (compartido con Forecast y Reales anteriores), o el último cerrado.
  const anioGuardado = useAnioAnteriorGuardado()
  const anio = anteriores ? (anioGuardado ?? V3_EJERCICIO - 1) : V3_EJERCICIO
  const cerrado = anio !== V3_EJERCICIO
  fijarEjercicio(anio) // Antes de dibujar: meses cerrados y períodos del año elegido.
  fijarMesesPeriodo(meses)
  const { alcance } = s
  // Seguimiento del forecast y de preliminares: la misma barra propia (país en toda moneda + filtros combinables).
  const prelim = alcance.rol === 'gestion'
  const lineasBase = lineasDelAlcance(alcance, v3LineasDe(anio))
  // Los filtros (gerencia, cuenta contable…) se aplican a todo el reporte.
  const lineas = aplicarFiltros(lineasBase, s.detalle.filtros)
  const regionLocal = fijarRegionLocal(alcance.pais, s.vistaMoneda)
  // Seguimiento operativo: forecast en edición y preliminares son reportes propios (vista=gestion&sub=…).
  const tituloSeguimiento = alcance.rol === 'gestion' ? (params.get('sub') === 'preliminares' ? 'Seguimiento de preliminares' : 'Seguimiento del forecast') : null
  // Visión Tecnología y Visión Negocio son dos reportes distintos: cada uno se abre desde el menú, con su propio título.
  const titulo = tituloSeguimiento ?? (alcance.rol === 'negocio' ? 'Visión Negocio' : 'Visión Tecnología')

  const ctx: ReporteCtx = {
    rol: alcance.rol,
    alcance,
    alcanceLabel: alcanceLabel(alcance),
    lineasBase,
    lineasTodas: v3LineasDe(anio),
    lineas,
    lineasAbajo: lineas.filter((l) => enGrupos(s.rubros, l)),
    // Un ejercicio cerrado no tiene proyectado: se lee el año completo.
    periodo: cerrado && s.periodo === 'proy' ? 'acum' : s.periodo,
    setPeriodo: s.setPeriodo,
    meses,
    setMeses,
    rubros: s.rubros,
    setRubros: s.setRubros,
    setPais: (p) => s.cambiarAlcance({ pais: p as V3Pais }),
    ajustes: s.ajustes,
    vistaMoneda: s.vistaMoneda,
    moneda: monedaDe(s.vistaMoneda, alcance.pais),
    regionLocal,
    marcarPeriodoVisible: setPeriodoVisible,
    marcarRubroVisible: setRubroVisible,
    profundizar: s.profundizar,
  }

  return (
    <ReporteContext.Provider value={ctx}>
      <div className="flex h-full flex-col overflow-y-auto">
        <Breadcrumb items={[...(anteriores ? MIGAS.reporteAnteriores : MIGAS.reporteEnCurso), { label: titulo }]} />
        <PageHeader
          title={tituloSeguimiento ? `${titulo} · ${V3_EJERCICIO}` : `${titulo} · ${cerrado ? `Ejercicio ${anio}` : `Ejercicio en curso ${V3_EJERCICIO}`}`}
          action={
            <div className="flex items-center gap-3">
              {anteriores && <EjercicioSelector value={anio} onChange={fijarAnioAnterior} />}
              <ConfiguracionesButton savedConfigs={configs.savedConfigs} onLoad={configs.onLoad} onSave={configs.onSave} onDelete={configs.onDelete} />
            </div>
          }
        />
        <div className="mx-8 mb-8 flex flex-col gap-6">
          {/* Los avisos van siempre bajo el título y antes de cualquier tarjeta. */}
          <Avisos rol={alcance.rol} regionLocal={regionLocal} anio={cerrado ? anio : null} sub={params.get('sub')} />
          {prelim ? (
            <BarraPreliminares s={s} />
          ) : (
            <>
              <BarraSeleccion
                compacto={alcance.rol !== 'gestion' && (regionLocal || !periodoVisible)}
                rubroFijo={alcance.rol !== 'gestion' && !regionLocal && !rubroVisible}
                filtros={s.detalle.filtros}
                onFiltros={(filtros) => s.setDetalle({ ...s.detalle, filtros })}
                moneda={<MonedaDeVision s={s} />}
              />
              <div className="-mt-3">
                <FiltrosGlobales filtros={s.detalle.filtros} onFiltros={(filtros) => s.setDetalle({ ...s.detalle, filtros })} />
              </div>
            </>
          )}
          <Contenido s={s} regionLocal={regionLocal} cerrado={cerrado} anio={anio} />
        </div>
      </div>
    </ReporteContext.Provider>
  )
}

/** Destino ML con todos los países: cada país en su moneda, y cada monto con su código. Con una sola moneda, el código
 * va una vez junto al selector y no en cada monto (se fija antes de dibujar). */
function fijarRegionLocal(pais: V3Pais | 'todos', vista: VistaMoneda) {
  const region = pais === 'todos' && vista === 'destino'
  fijarCodigoEnMontos(region)
  return region
}

/** "Ver montos por". En Tecnología y Negocio la moneda local pide un país: sin uno elegido, se parte por Argentina. */
function MonedaDeVision({ s }: { s: ReturnType<typeof useReporteEstado> }) {
  const { alcance } = s
  const vision = alcance.rol !== 'gestion'
  return (
    <MonedaSelector
      value={s.vistaMoneda}
      pais={alcance.pais}
      conOrigen={ROL_CONFIG[alcance.rol].conOrigen}
      localConTodos={false}
      paisAuto={vision}
      onChange={(v) => {
        if (v !== 'usd' && vision && alcance.pais === 'todos') s.cambiarAlcance({ pais: 'Argentina' })
        s.setVistaMoneda(v)
      }}
    />
  )
}

function Contenido({ s, regionLocal, cerrado, anio }: { s: ReturnType<typeof useReporteEstado>; regionLocal: boolean; cerrado: boolean; anio: number }) {
  const { alcance } = s
  // Cambiar la selección (o el año) remonta los bloques para aplicar lo que cada visión trae desplegado por defecto.
  const k = `${alcance.rol}|${alcance.pais}|${alcance.marca}|${anio}`
  if (alcance.rol === 'gestion') {
    if (cerrado)
      return (
        <EmptyState
          icon="calendar"
          title={`Ejercicio ${anio} cerrado`}
          text="La Gestión del gasto trabaja con el forecast en edición y los preliminares del año en curso. Para el año cerrado, usa la Visión Tecnología o Negocio."
        />
      )
    return <GestionVista key={`g-${k}`} />
  }
  if (regionLocal) return <RegionLocal />
  return <VistaEjecutiva key={`e-${k}`} detalle={<DetalleSeccion key={`d-${k}-${s.drill}`} estado={s.detalle} onChange={s.setDetalle} defaultOpen />} />
}

/** Avisos bajo el título y antes de cualquier tarjeta. */
/** Avisos bajo el título; el usuario puede cerrarlos con la X (quedan cerrados mientras siga en el reporte). */
function Avisos({ rol, regionLocal, anio, sub }: { rol: string; regionLocal: boolean; anio: number | null; sub: string | null }) {
  const [cerrados, setCerrados] = useState<string[]>([])
  const cerrar = (k: string) => () => setCerrados((c) => [...c, k])
  const ver = (k: string) => !cerrados.includes(k)
  const gestion = `gestion-${sub ?? 'forecast'}`
  return (
    <>
      {anio && ver('cerrado') && (
        <Alert title={`Ejercicio ${anio} cerrado`} onDismiss={cerrar('cerrado')}>
          Se muestra el real del año completo contra su plan y contra {anio - 1}, en solo lectura. Un ejercicio cerrado no tiene proyección ni último forecast.
        </Alert>
      )}
      {rol === 'gestion' && !anio && ver(gestion) && (
        <Alert title={sub === 'preliminares' ? `Preliminares de ${V3_MESES_LARGOS[V3_MES_EN_CURSO]} · datos antes del cierre` : 'Datos antes del cierre'} onDismiss={cerrar(gestion)}>
          {sub === 'preliminares'
            ? `Los preliminares no son real hasta el cierre del mes. Se ven desde el cierre de reales de ${V3_MESES_LARGOS[V3_MES_EN_CURSO - 1]} hasta que ${V3_MESES_LARGOS[V3_MES_EN_CURSO]} pasa a reales; después se refrescan y no se pueden volver a consultar aquí (el mes queda en Reales).`
            : 'El forecast en edición no llega a la reportería hasta su cierre. Aquí se compara con el plan y con el forecast anterior (el último forecast cerrado).'}
        </Alert>
      )}
      {regionLocal && rol !== 'gestion' && ver('region') && (
        <Alert title="Cada país en su moneda local de destino" onDismiss={cerrar('region')}>
          No se suman monedas distintas, por eso no hay totales ni resumen consolidado. Para ver el detalle completo, elige un país.
        </Alert>
      )}
    </>
  )
}
