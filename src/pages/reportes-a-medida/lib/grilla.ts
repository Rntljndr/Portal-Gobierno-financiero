/** Grilla libre del reporte: 4 columnas y filas de 10 px. Cada bloque ocupa (x, y, w, h); se puede poner en cualquier
 * lugar; si choca con otro, el otro baja, y todo sube hasta no dejar huecos. Se mueve en todas las direcciones y se estira a lo ancho y a lo alto. */
export const COLS = 4
export const FILA = 10
export const GAP = 20

export interface Celda {
  id: string
  x: number
  y: number
  w: number
  h: number
}

const choca = (a: Celda, b: Celda) => a.id !== b.id && a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h
const ordenar = (l: Celda[]) => [...l].sort((a, b) => a.y - b.y || a.x - b.x)

/** Deja `fija` donde está y baja lo que choque con ella (y lo que a su vez choque), sin subir nada. */
export function resolver(celdas: Celda[], fija?: string): Celda[] {
  const puestas: Celda[] = []
  const primero = celdas.find((c) => c.id === fija)
  if (primero) puestas.push({ ...primero })
  for (const c of ordenar(celdas.filter((x) => x.id !== fija))) {
    const nueva = { ...c }
    for (let choque = puestas.find((p) => choca(p, nueva)); choque; choque = puestas.find((p) => choca(p, nueva))) nueva.y = choque.y + choque.h
    puestas.push(nueva)
  }
  return compactar(puestas)
}

/** Sube cada bloque hasta que toque a otro o el borde de arriba: así nunca quedan huecos al mover o achicar. */
export function compactar(celdas: Celda[]): Celda[] {
  const puestas: Celda[] = []
  for (const c of ordenar(celdas)) {
    const nueva = { ...c }
    while (nueva.y > 0 && !puestas.some((p) => choca(p, { ...nueva, y: nueva.y - 1 }))) nueva.y -= 1
    puestas.push(nueva)
  }
  return puestas
}

/** Acomoda en filas, en orden, los bloques que todavía no tienen lugar (recién creados por el agente o la IA). */
export function enFilas(celdas: Omit<Celda, 'x' | 'y'>[], desdeY = 0): Celda[] {
  const out: Celda[] = []
  let x = 0
  let y = desdeY
  let alto = 0
  for (const c of celdas) {
    if (x + c.w > COLS) {
      y += alto
      x = 0
      alto = 0
    }
    out.push({ ...c, x, y })
    x += c.w
    alto = Math.max(alto, c.h)
  }
  return out
}

export const fondo = (l: Celda[]) => l.reduce((m, c) => Math.max(m, c.y + c.h), 0)

/** Mover: pone el bloque en (x, y). Si cae sobre otro de la misma fila, se cambian de lugar (intercambio lateral). */
export function mover(celdas: Celda[], id: string, x: number, y: number): Celda[] {
  const yo = celdas.find((c) => c.id === id)
  if (!yo) return celdas
  const destino = { ...yo, x: Math.max(0, Math.min(COLS - yo.w, x)), y: Math.max(0, y) }
  const resto = celdas.map((c) => {
    if (c.id === id) return destino
    const mismaFila = c.y === yo.y && Math.abs(destino.y - yo.y) < c.h / 2
    return mismaFila && choca(destino, c) && yo.x + c.w <= COLS ? { ...c, x: yo.x } : c
  })
  return resolver(resto, id)
}

/** Estirar: cambia ancho y alto (mínimo 1 columna y 8 filas) y baja lo que quede debajo. */
export function estirar(celdas: Celda[], id: string, w: number, h: number): Celda[] {
  return resolver(
    celdas.map((c) => (c.id === id ? { ...c, w: Math.max(1, Math.min(COLS - c.x, w)), h: Math.max(8, h) } : c)),
    id,
  )
}
