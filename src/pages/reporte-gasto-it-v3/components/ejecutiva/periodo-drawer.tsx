import { useState } from 'react'
import { Button, Drawer } from '@/shared/ui'
import { cn } from '@/shared/lib/utils'
import { V3_MESES, V3_MESES_LARGOS } from '@/data/gasto-it-v3'
import { EJERCICIO, mesesPeriodo, rotuloMeses } from '../../lib'
import { Check } from '../base/check'

interface Props {
  open: boolean
  onClose: () => void
  /** Meses aplicados hoy; null = el último mes cerrado. */
  meses: number[] | null
  onAplicar: (m: number[] | null) => void
}

const TRIMESTRES = [0, 1, 2, 3].map((q) => ({ q, meses: [q * 3, q * 3 + 1, q * 3 + 2] }))

/** Elegir el período del primer KPI: trimestres Q1–Q4 completos o meses sueltos, siempre hasta el último mes con
 * real cerrado (los meses sin cierre se ven pero no se eligen). Se aplica al confirmar. */
export function PeriodoDrawer({ open, onClose, meses, onAplicar }: Props) {
  const [sel, setSel] = useState<number[]>(() => mesesPeriodo())
  const cerrados = EJERCICIO.cerrados
  const corte = V3_MESES_LARGOS[cerrados - 1]
  const ordenar = (xs: number[]) => [...new Set(xs)].sort((a, b) => a - b)
  const alternar = (m: number) => setSel((s) => (s.includes(m) ? s.filter((x) => x !== m) : ordenar([...s, m])))
  const alternarQ = (ms: number[]) => {
    const disponibles = ms.filter((m) => m < cerrados)
    const todos = disponibles.every((m) => sel.includes(m))
    setSel((s) => (todos ? s.filter((x) => !disponibles.includes(x)) : ordenar([...s, ...disponibles])))
  }
  const ultimo = [cerrados - 1]

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title="Elegir período"
      subtitle={`Meses con real cerrado hasta ${corte} ${EJERCICIO.anio}. Elige un trimestre completo o los meses que quieras.`}
      footer={
        <div className="flex w-full items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => setSel(ultimo)}>
            Último mes cerrado
          </Button>
          <div className="ml-auto flex gap-2">
            <Button variant="outline" size="sm" onClick={onClose}>
              Cancelar
            </Button>
            <Button
              size="sm"
              disabled={!sel.length}
              onClick={() => {
                onAplicar(sel.length === 1 && sel[0] === cerrados - 1 ? null : sel)
                onClose()
              }}
            >
              Aplicar
            </Button>
          </div>
        </div>
      }
    >
      <div className="flex flex-col gap-3">
        <div className="rounded-lg bg-info-surface px-3 py-2 text-label text-foreground">
          {sel.length ? <>Se verá: <b className="font-medium">{rotuloMeses(sel, EJERCICIO.anio)}</b></> : 'Elige al menos un mes.'}
          {meses && <span className="text-muted-foreground"> · aplicado hoy: {rotuloMeses(meses, EJERCICIO.anio)}</span>}
        </div>
        {TRIMESTRES.map(({ q, meses: ms }) => (
          <Trimestre key={q} q={q} meses={ms} sel={sel} cerrados={cerrados} onQ={() => alternarQ(ms)} onMes={alternar} />
        ))}
      </div>
    </Drawer>
  )
}

interface TrimestreProps {
  q: number
  meses: number[]
  sel: number[]
  cerrados: number
  onQ: () => void
  onMes: (m: number) => void
}

/** Un trimestre: casilla para elegirlo completo y sus tres meses (los sin real cerrado, deshabilitados). */
function Trimestre({ q, meses: ms, sel, cerrados, onQ, onMes }: TrimestreProps) {
  const disponibles = ms.filter((m) => m < cerrados)
  const completo = disponibles.length > 0 && disponibles.every((m) => sel.includes(m))
  return (
    <div className={cn('rounded-xl border border-border-table p-3', !disponibles.length && 'bg-surface-subtle')}>
      <button type="button" role="checkbox" aria-checked={completo} disabled={!disponibles.length} onClick={onQ} className="mb-2 flex items-center gap-2 disabled:cursor-not-allowed">
        <Check activo={completo} />
        <span className="text-sm font-medium text-foreground">Q{q + 1}</span>
        <span className="text-label text-muted-foreground">
          {V3_MESES[ms[0]]}–{V3_MESES[ms[2]]}
          {!disponibles.length && ' · sin real cerrado'}
        </span>
      </button>
      <div className="grid grid-cols-3 gap-2">
        {ms.map((m) => {
          const ok = m < cerrados
          const activo = sel.includes(m)
          return (
            <button
              key={m}
              type="button"
              role="checkbox"
              aria-checked={activo}
              disabled={!ok}
              onClick={() => onMes(m)}
              title={ok ? undefined : 'Sin real cerrado'}
              className={cn(
                'flex items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-sm transition-colors',
                !ok ? 'cursor-not-allowed border-border-table text-text-disabled' : activo ? 'border-primary bg-white text-primary ring-1 ring-primary' : 'border-border-table bg-white text-foreground hover:border-border-strong',
              )}
            >
              {ok && <Check activo={activo} />}
              {V3_MESES_LARGOS[m].charAt(0).toUpperCase() + V3_MESES_LARGOS[m].slice(1)}
            </button>
          )
        })}
      </div>
    </div>
  )
}
