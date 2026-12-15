import { Link } from 'react-router'
import { Icon } from '@/shared/ui'
import { ELEMENTOS_ANUALES, type ElementItem } from '../lib/elementos-anuales'

export type { ElementItem }

const ITEMS: ElementItem[] = [
  ...ELEMENTOS_ANUALES,
  { to: '/reporte-plan', icon: 'chart', title: 'Reporte eje. en\nPlanificación', meta: '3 reportes' },
]

/** Accesos a los elementos del ejercicio. Por defecto, los de planificación (drivers, cecos, banderas,
 * gerencias y su reporte); el ejercicio en curso pasa los suyos. */
export function EditElementsTabs({ titulo = 'Editar elementos del ejercicio', items = ITEMS }: { titulo?: string; items?: ElementItem[] } = {}) {
  return (
    <>
      <div className="mx-8 mt-2.5 mb-2.5 text-[11px] font-bold tracking-[0.16em] text-[#5B6478] uppercase">{titulo}</div>
      <div className="mx-8 mb-[22px] flex gap-3.5 rounded-2xl border border-[#DCE4F0] bg-[linear-gradient(180deg,#F4F7FB_0%,#EAEFF7_100%)] p-5.5">
        {items.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="group relative flex min-w-0 flex-1 items-center gap-2.5 rounded-xl border border-[#D9E2EE] bg-white p-[16px_10px_16px_14px] text-left shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all hover:-translate-y-px hover:border-primary hover:shadow-[0_4px_12px_rgba(0,71,176,0.1)]"
          >
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#EAF4FF]">
              <Icon name={item.icon} size={16} color="var(--color-primary)" />
            </div>
            <div className="flex min-w-0 flex-col gap-0.5">
              {/* Títulos largos en máximo 2 líneas. */}
              <span className="line-clamp-2 text-[13px] leading-tight font-bold tracking-tight whitespace-pre-line text-[#0F1D40] group-hover:text-primary">
                {item.title}
              </span>
              <span className="truncate text-[11.5px] text-muted-foreground">{item.meta}</span>
            </div>
            <span className="ml-auto text-lg font-normal text-[#B7C0D1] group-hover:translate-x-0.5 group-hover:text-primary">
              ›
            </span>
          </Link>
        ))}
      </div>
    </>
  )
}
