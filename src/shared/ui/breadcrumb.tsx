import { Fragment } from 'react'
import { Link } from 'react-router'
import { useMigas, type Miga } from '@/shared/lib/migas'

interface BreadcrumbProps {
  /** Ruta propia de la pantalla (la del menú). Si el usuario llegó desde otra pantalla, se antepone su camino. */
  items: Miga[]
  /** Ruta base de un módulo aislado: solo se antepone el camino previo si venía de ese mismo módulo. */
  modulo?: string
}

export function Breadcrumb({ items, modulo }: BreadcrumbProps) {
  const migas = useMigas(items, modulo)
  return (
    <div className="flex flex-wrap items-center gap-2 px-8 pt-4 text-xs text-muted-foreground">
      {migas.map((item, i) => {
        const ultima = i === migas.length - 1
        return (
          <Fragment key={`${i}-${item.label}`}>
            {i > 0 && <span className="text-text-disabled">›</span>}
            {item.to && !ultima ? (
              <Link to={item.to} className="transition-colors hover:text-primary hover:underline">
                {item.label}
              </Link>
            ) : (
              <span className={ultima ? 'font-medium text-foreground' : undefined}>{item.label}</span>
            )}
          </Fragment>
        )
      })}
    </div>
  )
}
