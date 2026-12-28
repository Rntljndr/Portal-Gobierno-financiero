import type { ReactNode } from 'react'
import { Card, EmptyState } from '@/shared/ui'
import { PmoResultCount, PmoTabs } from '@/pages/proyectos/pmo/pmo-filters'
import type { Reporte } from '../lib/reportes-data'
import { ReporteCard, type AccionesCard } from './reporte-card'

export type Vista = 'publicos' | 'personales'

interface ReportesListaProps extends AccionesCard {
  vista: Vista
  onVista: (v: Vista) => void
  visibles: Reporte[]
  totalPublicos: number
  totalPersonales: number
  esCdg: boolean
  /** Se muestra arriba de la grilla en «Personales» (la entrada al agente). */
  encabezadoPersonal?: ReactNode
}

const ENCABEZADO: Record<Vista, { titulo: string; texto: (cdg: boolean) => string }> = {
  publicos: {
    titulo: 'Reportes públicos',
    texto: (cdg) => (cdg ? 'Los ven todos los usuarios. Tú los publicas, editas y eliminas.' : 'Los publica Control de Gestión para todos los usuarios.'),
  },
  personales: { titulo: 'Mi espacio personal', texto: () => 'Los reportes que vas creando. Solo tú los ves; puedes editarlos y eliminarlos.' },
}

/** Pestañas «Públicos» y «Personales» y la grilla de reportes. */
export function ReportesLista({ vista, onVista, visibles, totalPublicos, totalPersonales, esCdg, encabezadoPersonal, ...acciones }: ReportesListaProps) {
  const sinPropios = vista === 'personales' && totalPersonales === 0
  const e = ENCABEZADO[vista]
  return (
    <Card className="min-w-0 overflow-hidden p-0">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <div>
          <h2 className="text-lg font-bold text-primary">{e.titulo}</h2>
          <p className="mt-0.5 text-xs text-muted-foreground">{e.texto(esCdg)}</p>
        </div>
        <PmoResultCount count={visibles.length} />
      </div>
      <PmoTabs
        className="px-5"
        label="Reportes"
        value={vista}
        onChange={(v) => onVista(v as Vista)}
        options={[
          { value: 'publicos', label: 'Públicos', count: totalPublicos },
          { value: 'personales', label: 'Personales', count: totalPersonales },
        ]}
      />
      <div className="p-5">
        {vista === 'personales' && encabezadoPersonal}
        {visibles.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {visibles.map((r) => (
              <ReporteCard key={r.id} reporte={r} {...acciones} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={sinPropios ? 'chart' : 'search'}
            title={sinPropios ? 'Tu espacio personal está vacío' : 'No hay reportes con esos filtros'}
            text={sinPropios ? 'Pídeselo al agente, crea uno con «Crear reporte» o duplica un reporte público.' : 'Prueba con otra búsqueda o limpia los filtros.'}
          />
        )}
      </div>
    </Card>
  )
}
