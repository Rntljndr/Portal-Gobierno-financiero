import { useSyncExternalStore } from 'react'

/** Año elegido en Ejercicios anteriores, compartido por sus pantallas (ejercicio, forecast y reales) y por el menú,
 * que lo muestra en el ítem. Vive durante la sesión; sin elegir, es null. */
const CLAVE = 'ejercicio-anterior'
const oyentes = new Set<() => void>()

function leer(): number | null {
  try {
    return Number(sessionStorage.getItem(CLAVE)) || null
  } catch {
    return null
  }
}

let actual = leer()

export function fijarAnioAnterior(anio: number) {
  if (anio === actual) return
  actual = anio
  try {
    sessionStorage.setItem(CLAVE, String(anio))
  } catch {
    // Sin almacenamiento: vale mientras dure la página.
  }
  oyentes.forEach((o) => o())
}

export const anioAnteriorGuardado = () => actual

export function useAnioAnteriorGuardado() {
  return useSyncExternalStore(
    (o) => {
      oyentes.add(o)
      return () => oyentes.delete(o)
    },
    () => actual,
  )
}
