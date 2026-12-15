import { useState } from 'react'
import { ReporteTabs } from '@/shared/ui'
import { ViewModeToggle } from '@/pages/mis-servicios/components/view-mode-toggle'
import { useReporte } from '../../lib/contexto'
import { PERIODOS } from '../../lib'
import { gruposNivel, useRutaResumen, type NivelResumen } from '../../lib/resumen'
import type { Forma } from '../../lib/formas'
import { Seccion } from '../base/seccion'
import { EvolutivoMensual } from '../base/evolutivo-mensual'
import { TarjetaAlcance } from './tarjeta-alcance'
import { TablaAlcance } from './tabla-alcance'
import { TopDesvios } from './top-desvios'
import { RutaResumen } from './ruta-resumen'
import { ZonaScroll } from '../base/zona-scroll'

interface Props {
  /** "Resumen negocio" / "Resumen gerencia". */
  nombre: string
  niveles: NivelResumen[]
  /** Rótulo de la raíz de la ruta ("Todos los países"). */
  raiz: string
  /** Punto de partida (p. ej. con un país elegido arriba, se parte en sus divisiones). */
  inicial?: { nivel: number; sel: string[] }
  flagDe?: (key: string) => string | undefined
  /** Mes a mes bajo la tabla (en Visión Negocio va en el detalle del gasto). */
  conEvolutivo: boolean
  /** Tabla con % de ingresos del real y del plan, y año anterior (Resumen negocio de Visión Tecnología). */
  tablaExtendida?: boolean
}

/** Resumen jerárquico: cómo vamos por cada nivel, con las filas o tarjetas seleccionables para bajar al siguiente
 * (País → sus divisiones → sus banderas; Gerencia padre → sus gerencias → sus equipos). El mes a mes y las
 * principales variaciones de abajo siguen a lo elegido. */
export function ResumenJerarquico({ nombre, niveles, raiz, inicial = { nivel: 0, sel: [] }, flagDe, conEvolutivo, tablaExtendida = false }: Props) {
  const { lineasAbajo, alcance, moneda, periodo, rubros } = useReporte()
  const per = PERIODOS.find((p) => p.value === periodo)!
  const ruta = useRutaResumen(niveles, inicial, lineasAbajo)
  // Abre en tarjetas; tarjetas y tabla comparten una zona fija de tres filas de tarjetas, con scroll propio.
  const [forma, setForma] = useState<Forma>('cards')
  const n = niveles[ruta.nivel]
  const ultimo = ruta.nivel === niveles.length - 1
  const marcada = ultimo && ruta.sel.length > ruta.nivel
  const grupos = gruposNivel(n, ruta.lineasNivel)
  const ambito = alcance.pais === 'todos' ? 'Todos los países' : alcance.pais
  const foco = ruta.sel.length ? ruta.sel[ruta.sel.length - 1] : ambito
  const activa = marcada ? ruta.sel[ruta.nivel] : undefined
  const siguiente = niveles[ruta.nivel + 1]
  const uno = `${n.femenino ? 'una' : 'un'} ${n.label.toLowerCase()}`
  const ayuda = siguiente ? `Elige ${uno} para ver sus ${siguiente.plural}.` : `Elige ${uno} para ver solo su mes a mes y sus variaciones.`
  const vista = <ViewModeToggle value={forma} onChange={setForma} />

  return (
    <Seccion
      titulo={`${nombre} · Cómo vamos por ${n.label}`}
      subtitulo={`${ambito} · ${per.label} (${per.detalle}) · ${grupos.length} ${grupos.length === 1 ? n.label.toLowerCase() : n.plural}`}
      acciones={niveles.length === 1 ? vista : undefined}
      defaultOpen
    >
      {niveles.length > 1 && (
        <ReporteTabs
          value={n.value}
          onChange={(v) => ruta.verNivel(niveles.findIndex((x) => x.value === v))}
          options={niveles.map(({ value, label }) => ({ value, label }))}
          extra={vista}
          className="-mx-6 mb-4"
        />
      )}
      <RutaResumen raiz={raiz} sel={ruta.sel} marcada={marcada} onVolver={(i) => ruta.volverA(i)} ayuda={ayuda} />
      <ZonaScroll key={`${n.value}-${forma}-${ruta.sel.join('>')}`} etiqueta={`${n.plural} (con scroll)`}>
        {forma === 'tabla' ? (
          <TablaAlcance
            columna={n.label}
            filas={grupos.map((g) => ({ key: g.key, flag: flagDe?.(g.key), lineas: g.lineas }))}
            onClick={(k) => ruta.elegir(k)}
            activa={activa}
            encabezadoFijo
            extendida={tablaExtendida}
          />
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {grupos.map((g) => (
              <TarjetaAlcance key={g.key} titulo={g.key} flag={flagDe?.(g.key)} lineas={g.lineas} onClick={() => ruta.elegir(g.key)} activa={activa === g.key} />
            ))}
          </div>
        )}
      </ZonaScroll>
      {conEvolutivo && (
        <div className="mt-6 border-t border-border-table pt-5">
          {/* Con Nómina elegida en el rubro, el headcount va a la derecha del mes a mes. */}
          <EvolutivoMensual titulo={`Mes a mes · ${foco}`} lineas={ruta.lineasFoco} moneda={moneda} conHeadcount={rubros.includes('nomina')} hcAlLado />
        </div>
      )}
      <TopDesvios lineas={ruta.lineasFoco} embebido={{ titulo: `Principales variaciones · ${foco}` }} />
    </Seccion>
  )
}
