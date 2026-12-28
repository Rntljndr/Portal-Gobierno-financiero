import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import type { Bloque } from './bloques'
import { COLS, compactar, enFilas, estirar, FILA, fondo, GAP, mover, resolver, type Celda } from './grilla'

export type Modo = 'mover' | 'ancho' | 'alto' | 'ambos'

const ESTIMADO: Partial<Record<Bloque['tipo'], number>> = { kpis: 150, tabla: 420, conclusiones: 240 }
const filas = (px: number) => Math.ceil((px + GAP) / FILA)

/** Lugar de cada bloque: los que tienen lugar se respetan (lo que choca baja); los nuevos se acomodan en filas al final. */
function ubicar(bloques: Bloque[], alto: (b: Bloque) => number): Celda[] {
  const celda = (b: Bloque) => ({ id: b.id, w: b.ancho, h: alto(b) })
  const conLugar = resolver(bloques.filter((b) => b.x !== undefined && b.y !== undefined).map((b) => ({ ...celda(b), x: b.x as number, y: b.y as number })))
  return compactar([...conLugar, ...enFilas(bloques.filter((b) => b.x === undefined || b.y === undefined).map(celda), fondo(conLugar))])
}

/** Grilla del reporte: mide el contenido de cada bloque, calcula dónde va y maneja el arrastre y el estiramiento con el puntero. */
export function useGrilla(bloques: Bloque[], onCambiar?: (b: Bloque[]) => void) {
  const grilla = useRef<HTMLDivElement>(null)
  const [alturas, setAlturas] = useState<Record<string, number>>({})
  const [vista, setVista] = useState<{ id: string; modo: Modo; celdas: Celda[] } | null>(null)
  const observador = useRef<ResizeObserver | null>(null)

  useEffect(() => () => observador.current?.disconnect(), [])

  const medir = (id: string) => (el: HTMLDivElement | null) => {
    if (!el) return
    observador.current ??= new ResizeObserver((entradas) =>
      setAlturas((prev) => {
        let next = prev
        for (const e of entradas) {
          const k = (e.target as HTMLElement).dataset.bloque as string
          const h = Math.ceil((e.target as HTMLElement).offsetHeight) + 2
          if (prev[k] !== h) next = { ...next, [k]: h }
        }
        return next
      }),
    )
    el.dataset.bloque = id
    observador.current.observe(el)
    return () => observador.current?.unobserve(el)
  }

  const alto = (b: Bloque) => b.alto ?? filas(alturas[b.id] ?? ESTIMADO[b.tipo] ?? 320)
  const celdas = vista?.celdas ?? ubicar(bloques, alto)
  const porId = new Map(celdas.map((c) => [c.id, c]))

  /** Guarda el resultado: todos los bloques quedan con lugar; el alto solo se fija si se estiró hacia abajo. */
  const guardar = (resultado: Celda[], id: string, modo: Modo) => {
    const m = new Map(resultado.map((c) => [c.id, c]))
    onCambiar?.(bloques.map((b) => {
      const c = m.get(b.id) as Celda
      return { ...b, x: c.x, y: c.y, ancho: c.w as Bloque['ancho'], alto: b.id === id && (modo === 'alto' || modo === 'ambos') ? c.h : b.alto }
    }))
  }

  const calcular = (base: Celda[], id: string, modo: Modo, dCol: number, dFila: number) => {
    const o = base.find((c) => c.id === id) as Celda
    if (modo === 'mover') return mover(base, id, o.x + dCol, o.y + dFila)
    return estirar(base, id, o.w + (modo === 'alto' ? 0 : dCol), o.h + (modo === 'ancho' ? 0 : dFila))
  }

  const empezar = (id: string, modo: Modo) => (e: ReactPointerEvent) => {
    if (e.button !== 0) return
    e.preventDefault()
    const base = celdas
    const x0 = e.clientX
    const y0 = e.clientY
    const anchoCol = ((grilla.current?.clientWidth ?? 1200) - GAP * (COLS - 1)) / COLS + GAP
    let ultimo = base
    const mueve = (ev: PointerEvent) => {
      ultimo = calcular(base, id, modo, Math.round((ev.clientX - x0) / anchoCol), Math.round((ev.clientY - y0) / FILA))
      setVista({ id, modo, celdas: ultimo })
    }
    const suelta = () => {
      window.removeEventListener('pointermove', mueve)
      window.removeEventListener('pointerup', suelta)
      setVista(null)
      if (ultimo !== base) guardar(ultimo, id, modo)
    }
    setVista({ id, modo, celdas: base })
    window.addEventListener('pointermove', mueve)
    window.addEventListener('pointerup', suelta)
  }

  /** Con el teclado: flechas mueven (o estiran) de a una columna o 40 px. */
  const conTeclado = (id: string, modo: Modo, tecla: string) => {
    const paso: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -4], ArrowDown: [0, 4] }
    const d = paso[tecla]
    if (!d) return false
    guardar(calcular(celdas, id, modo, d[0], d[1]), id, modo)
    return true
  }

  /** Cambiar datos (forma o cantidad) sin mover nada: el bloque conserva su ancho y alto actuales, y todos los bloques
   * quedan anclados en su lugar. Si el contenido nuevo no cabe, se puede estirar. */
  const cambiarDatos = (id: string, cambios: Partial<Bloque>) =>
    onCambiar?.(bloques.map((b) => {
      const c = porId.get(b.id) as Celda
      const anclado = { ...b, x: c.x, y: c.y }
      return b.id === id ? { ...anclado, alto: b.alto ?? c.h, ...cambios } : anclado
    }))

  return { grilla, medir, porId, cambiarDatos, activo: vista?.id ?? null, modoActivo: vista?.modo ?? null, empezar, conTeclado }
}
