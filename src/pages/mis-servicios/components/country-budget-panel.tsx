import { useState } from 'react'
import { Icon } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'
import type { Pais } from '@/data/services'
import type { CountryCardData } from '../lib/budget-by-country'
import { CountryBudgetCard } from './country-budget-card'
import { ConversionDrawer } from './conversion-drawer'

export type Vista = 'origen' | 'destino' | 'usd'

const SUBTITULO: Record<Vista, string> = {
  origen: 'Montos según el país que paga o registra el servicio (origen)',
  destino: 'Gasto distribuido según los países impactados (destino)',
  usd: 'Gasto distribuido según los países impactados (destino), en USD',
}

interface CountryBudgetPanelProps {
  titulo: string
  /** Las tarjetas de país según la vista elegida (origen / destino). */
  rows: (vista: Vista) => CountryCardData[]
  /** Contenido al pie del panel, bajo las tarjetas de país (p. ej. accesos del ejercicio). */
  pie?: React.ReactNode
  /** Suma la vista "Destino USD" (las opciones pasan a Origen ML · Destino ML · Destino USD). */
  conUsd?: boolean
  /** Meses con tasa real en el drawer de conversión; sin valor, solo la tasa de presupuesto. */
  mesesReales?: number
}

/** Panel azul "por país" de las vistas de ejercicio: tarjetas por país con origen / destino. */
export function CountryBudgetPanel({ titulo, rows: rowsDe, pie, conUsd, mesesReales }: CountryBudgetPanelProps) {
  const [open, setOpen] = useState(true)
  const [vista, setVista] = useState<Vista>('origen')
  const [fx, setFx] = useState<Pais | null>(null)
  const rows = rowsDe(vista)
  const opciones: { v: Vista; label: string }[] = conUsd
    ? [{ v: 'origen', label: 'Origen ML' }, { v: 'destino', label: 'Destino ML' }, { v: 'usd', label: 'Destino USD' }]
    : [{ v: 'origen', label: 'Origen' }, { v: 'destino', label: 'Destino' }]

  return (
    <div className="mx-8 mb-7 rounded-[18px] bg-[linear-gradient(180deg,var(--panel-azul)_0%,var(--panel-azul-2)_100%)] p-5.5">
      <div className={cn('flex items-center gap-4', open && 'mb-4.5')}>
        <button type="button" onClick={() => setOpen((v) => !v)} className="min-w-0 flex-1 text-left">
          <div className="text-[17px] leading-tight font-extrabold tracking-tight text-white">
            {titulo}
          </div>
          <div className="mt-0.5 text-xs text-white/72">{SUBTITULO[vista]}</div>
        </button>

        <div className="flex shrink-0 items-center gap-2.5">
          <span className="text-[10px] font-bold tracking-[0.1em] whitespace-nowrap text-white/68 uppercase">
            Ver montos por
          </span>
          <div className="flex gap-0.5 rounded-[11px] border border-white/22 bg-white/13 p-[3px]">
            {opciones.map((o) => (
              <button
                key={o.v}
                type="button"
                onClick={() => setVista(o.v)}
                className={cn(
                  'rounded-lg px-4 py-1.5 text-[12.5px] font-bold whitespace-nowrap text-white/80 hover:text-white',
                  vista === o.v && 'bg-white text-primary shadow-[0_1px_3px_rgba(6,20,60,0.2)]',
                )}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Contraer' : 'Expandir'}
          className="flex size-[30px] shrink-0 items-center justify-center rounded-[9px] bg-white/14 hover:bg-white/24"
        >
          <Icon name={open ? 'chevron_left' : 'chevron_right'} size={15} color="#fff" />
        </button>
      </div>

      {open && (
        <div className="grid grid-cols-6 gap-2.5">
          {rows.map((c) => (
            <CountryBudgetCard key={c.pais} c={c} onViewFx={() => setFx(c.pais)} />
          ))}
        </div>
      )}
      {pie && <div className="mt-4">{pie}</div>}
      <ConversionDrawer pais={fx} onPais={setFx} onClose={() => setFx(null)} mesesReales={mesesReales} />
    </div>
  )
}
