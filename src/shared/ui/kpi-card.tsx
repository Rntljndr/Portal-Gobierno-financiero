import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/utils'

interface KpiCardProps {
  label: string
  value: string
  valueSize?: 'lg' | 'md'
  icon: ReactNode
  iconBg: string
  delta?: ReactNode
  /** Si se pasa, la tarjeta es un acceso (botón) a otra pantalla. */
  onClick?: () => void
}

export function KpiCard({ label, value, valueSize = 'lg', icon, iconBg, delta, onClick }: KpiCardProps) {
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag
      {...(onClick ? { type: 'button' as const, onClick } : {})}
      className={cn('rounded-xl border border-border-table bg-white p-[16px_18px_18px] text-left transition-all hover:-translate-y-px hover:shadow-[0_8px_24px_rgba(6,20,148,0.08)]', onClick && 'cursor-pointer hover:border-primary')}
    >
      <div className="mb-1.5 flex items-start justify-between">
        <div className="max-w-[70%] text-[10px] leading-snug font-bold tracking-[0.08em] text-muted-foreground uppercase">
          {label}
        </div>
        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg" style={{ background: iconBg }}>
          {icon}
        </div>
      </div>
      <div className={cn('my-1 font-extrabold tracking-tight text-foreground', valueSize === 'lg' ? 'text-[26px]' : 'text-[22px]')}>
        {value}
      </div>
      {delta && <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">{delta}</div>}
    </Tag>
  )
}
