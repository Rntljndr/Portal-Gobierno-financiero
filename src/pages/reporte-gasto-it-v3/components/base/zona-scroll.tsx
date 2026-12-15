import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { Icon } from '@/shared/ui'

/** Alto fijo: tres filas de tarjetas completas (146 px + 12 px de separación) y un asomo de la cuarta, donde va el
 * aviso "Más abajo" sin tapar la tercera. La tabla usa el mismo alto. */
export const ALTO_ZONA = 3 * 146 + 3 * 12 + 36

/** Zona de alto fijo con scroll propio. Si hay más contenido abajo, muestra un degradado y un botón con flecha
 * ("Más abajo") que baja dentro de la zona; desaparece al llegar al final. */
export function ZonaScroll({ children, etiqueta }: { children: ReactNode; etiqueta: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [hayMas, setHayMas] = useState(false)
  const medir = useCallback(() => {
    const el = ref.current
    if (el) setHayMas(el.scrollHeight - el.scrollTop - el.clientHeight > 4)
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(el)
    if (el.firstElementChild) ro.observe(el.firstElementChild)
    return () => ro.disconnect()
  }, [medir, children])

  return (
    <div className="relative">
      <div ref={ref} onScroll={medir} className="overflow-auto pr-1" style={{ maxHeight: ALTO_ZONA }} tabIndex={0} aria-label={etiqueta}>
        {children}
      </div>
      {hayMas && (
        <>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent" aria-hidden />
          <button
            type="button"
            onClick={() => ref.current?.scrollBy({ top: (ref.current?.clientHeight ?? 0) * 0.8, behavior: 'smooth' })}
            className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-info-line bg-white px-3 py-1 text-label font-medium text-primary shadow-m hover:bg-surface-hover"
          >
            <span className="animate-bounce" aria-hidden>
              <Icon name="chevron_down" size={14} />
            </span>
            Más abajo
          </button>
        </>
      )}
    </div>
  )
}
