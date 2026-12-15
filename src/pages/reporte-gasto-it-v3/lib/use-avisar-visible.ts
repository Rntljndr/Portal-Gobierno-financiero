import { useEffect, useRef } from 'react'

/** Avisa si un bloque está a la vista o todavía más abajo, descontando la barra fija de arriba (`margenSuperior`, en px). Al salir de
 * la vista, la barra fija muestra su versión compacta; al desmontarse, se da por visible. */
export function useAvisarVisible<T extends HTMLElement>(avisar: (v: boolean) => void, margenSuperior: number) {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    // Solo cuenta como "pasado" si quedó arriba (bajo la barra fija), no si todavía está más abajo en la página.
    const io = new IntersectionObserver(([e]) => avisar(e.isIntersecting || e.boundingClientRect.top > margenSuperior), { rootMargin: `-${margenSuperior}px 0px 0px 0px` })
    io.observe(el)
    return () => {
      io.disconnect()
      avisar(true)
    }
  }, [avisar, margenSuperior])
  return ref
}
