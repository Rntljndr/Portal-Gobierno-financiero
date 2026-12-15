import type { ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { Badge, Icon, SegmentedTabs } from '@/shared/ui'
import { monthLabels } from '@/data/reales'
import { anioReales, mesesCerrados, realesCerrado, ultimoRealLabel } from '../lib/reales-anio'
import { useMesCierre } from '@/shared/context/use-mes-cierre'

interface RealesPageHeaderProps {
  tab: 'n4' | 'n7'
  onTabChange: (t: 'n4' | 'n7') => void
  /** Selector de año (Ejercicios anteriores). */
  selectorAnio?: ReactNode
}

export function RealesPageHeader({ tab, onTabChange, selectorAnio }: RealesPageHeaderProps) {
  const navigate = useNavigate()
  const { mesCerrado } = useMesCierre()
  const cerrado = realesCerrado()

  return (
    <div className="flex flex-wrap items-start justify-between gap-4 p-[10px_32px_18px]">
      <div>
        <div className="flex items-center gap-2.5">
          <span className="text-[26px] leading-tight font-bold tracking-tight text-primary">Reales</span>
          <Badge variant="primary">Ejercicio {anioReales()}{cerrado ? ' · cerrado' : ''}</Badge>
          {mesCerrado && !cerrado && (
            <Badge variant="success">
              <Icon name="check" size={10} color="currentColor" /> Agosto publicado
            </Badge>
          )}
        </div>
        <div className="mt-1.5 flex items-center gap-2 text-[13px] text-muted-foreground">
          <Icon name="check" size={13} color="#067647" />
          <span>
            Último real: <strong className="text-foreground">{ultimoRealLabel()}</strong>
          </span>
          <span className="text-border-strong">·</span>
          <span>Solo lectura · Meses cerrados: {monthLabels[0].slice(0, 3)} → {monthLabels[mesesCerrados() - 1].slice(0, 3)}</span>
        </div>
      </div>
      <div className="flex items-center gap-2.5">
        {selectorAnio}
        <span className="text-[10px] font-bold tracking-[0.1em] text-primary/70 uppercase">Ver</span>
        <SegmentedTabs
          value={tab}
          onChange={onTabChange}
          options={[
            { value: 'n4', label: 'Reales N4' },
            { value: 'n7', label: 'Reales N7' },
          ]}
        />
        {!cerrado && (
        <button
          type="button"
          onClick={() => navigate('/preliminares')}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-white px-3.5 py-1.5 text-[12.5px] font-bold text-primary hover:bg-[#F4F7FE]"
        >
          Ver preliminares
        </button>
        )}
      </div>
    </div>
  )
}
