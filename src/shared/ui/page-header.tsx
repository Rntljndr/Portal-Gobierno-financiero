import type { ReactNode } from 'react'

interface PageHeaderProps {
  title: string
  subtitle?: ReactNode
  action?: ReactNode
}

export function PageHeader({ title, subtitle, action }: PageHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-5 p-[10px_32px_20px]">
      <div>
        <div data-marca="titulo" className="text-2xl leading-tight font-bold tracking-tight text-primary">{title}</div>
        {subtitle && <div className="mt-1 text-base text-muted-foreground">{subtitle}</div>}
      </div>
      {action && <div className="flex shrink-0 items-center gap-2.5">{action}</div>}
    </div>
  )
}
