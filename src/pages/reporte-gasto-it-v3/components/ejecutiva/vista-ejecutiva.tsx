import { useState, type ReactNode } from 'react'
import { SeccionPlana } from '../../lib/seccion-plana'
import { useReporte } from '../../lib/contexto'
import { ROL_CONFIG } from '../../lib'
import { PeriodoCards } from './periodo-cards'
import { RubroTiles } from './rubro-tiles'
import { PaisesVista } from './paises-vista'
import { GerenciasVista } from './gerencias-vista'
import { VistaPanel } from './vista-panel'

type Pestana = 'negocio' | 'gerencia' | 'detalle'

/** Vista ejecutiva: período (mes / acumulado / proyectado) → rubro → panel con el resto del reporte: Resumen
 * negocio (país, división y bandera), Resumen gerencia (gerencia padre, gerencia y equipo; solo Tecnología) y
 * Detalle del gasto; cada resumen trae sus principales variaciones. Los filtros, el período y el rubro son comunes
 * a todas; las tarjetas solo agrupan. */
export function VistaEjecutiva({ detalle }: { detalle: ReactNode }) {
  const { rol, alcance, vistaMoneda } = useReporte()
  const [pestana, setPestana] = useState<Pestana>('negocio')
  const tecnologia = rol !== 'negocio'
  // Vistas del panel. Negocio: sin la vista por gerencia (no gestiona gerencias).
  // Las principales variaciones van dentro de cada resumen.
  const opciones: { value: Pestana; label: string }[] = [
    { value: 'negocio', label: 'Por negocio' },
    ...(tecnologia ? [{ value: 'gerencia' as const, label: 'Por gerencia' }] : []),
    { value: 'detalle', label: 'En detalle' },
  ]

  return (
    <section className="flex flex-col gap-4">
      <PeriodoCards />
      <RubroTiles defaultOpen={ROL_CONFIG[rol].abiertos.includes('rubros')} />
      {/* "Selecciona vista" con las vistas en chips; las secciones van sin recuadro propio (SeccionPlana). */}
      <VistaPanel value={pestana} onChange={setPestana} opciones={opciones}>
        <SeccionPlana.Provider value>
          {pestana === 'negocio' && <PaisesVista key={`${alcance.pais}-${vistaMoneda}`} />}
          {pestana === 'gerencia' && <GerenciasVista key={alcance.pais} />}
          {pestana === 'detalle' && detalle}
        </SeccionPlana.Provider>
      </VistaPanel>
    </section>
  )
}
