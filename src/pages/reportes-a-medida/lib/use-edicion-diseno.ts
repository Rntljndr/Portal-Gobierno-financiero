import { useState } from 'react'
import type { Bloque } from './bloques'

/** Estado de la edición del diseño: un borrador con historial para deshacer. Nada se guarda hasta «Guardar diseño». */
export function useEdicionDiseno() {
  const [borrador, setBorrador] = useState<Bloque[] | null>(null)
  const [historial, setHistorial] = useState<Bloque[][]>([])

  return {
    editando: borrador !== null,
    borrador,
    puedeDeshacer: historial.length > 0,
    iniciar: (bloques: Bloque[]) => {
      setBorrador(bloques.map((b) => ({ ...b })))
      setHistorial([])
    },
    cambiar: (nuevo: Bloque[]) => {
      if (borrador) setHistorial((h) => [...h.slice(-29), borrador])
      setBorrador(nuevo)
    },
    deshacer: () => {
      const previo = historial.at(-1)
      if (!previo) return
      setHistorial((h) => h.slice(0, -1))
      setBorrador(previo)
    },
    terminar: () => {
      setBorrador(null)
      setHistorial([])
    },
  }
}
