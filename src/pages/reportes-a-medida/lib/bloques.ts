import type { Fuente, Plantilla } from './reportes-data'

/** Un reporte es una lista ordenada de bloques sobre una grilla de 4 columnas. Cada bloque tiene su forma (gráfico),
 * su ancho y cuántos datos muestra; así el usuario lo reordena, lo estira, lo cambia de forma o lo elimina. */
export type TipoBloque = 'kpis' | 'conclusiones' | 'salud' | 'avance' | 'evolucion' | 'pais' | 'unidad' | 'inversion' | 'beneficios' | 'tabla'
export type Forma = 'tarjetas' | 'texto' | 'progreso' | 'barras' | 'dona' | 'tabla' | 'lineas'
export type Ancho = 1 | 2 | 3 | 4

export interface Bloque {
  id: string
  tipo: TipoBloque
  forma: Forma
  ancho: Ancho
  /** Cuántos datos muestra (proyectos, filas o indicadores). null = todos. */
  limite: number | null
  /** Lugar en la grilla libre (columna 0-3 y fila de 10 px). Sin lugar, se acomoda en filas según el orden. */
  x?: number
  y?: number
  /** Alto en filas de 10 px. Sin alto (o null), el bloque toma el alto de su contenido. */
  alto?: number | null
}

/** Quita lugar y alto: el bloque vuelve a acomodarse solo (lo usan la IA y el agente al proponer un orden nuevo). */
export const sinLugar = ({ x: _x, y: _y, alto: _a, ...b }: Bloque): Bloque => b

interface DefBloque {
  label: string
  descripcion: string
  formas: Forma[]
  ancho: Ancho
  limites: number[] | null
  /** Necesita avance: no aplica a Planificación (propuestas sin ejecución). */
  conAvance?: boolean
}

export const CATALOGO: Record<TipoBloque, DefBloque> = {
  kpis: { label: 'Indicadores', descripcion: 'Proyectos, inversión, avance y beneficios.', formas: ['tarjetas'], ancho: 4, limites: [2, 3, 4] },
  conclusiones: { label: 'Conclusiones', descripcion: 'Lo más importante del reporte, en texto.', formas: ['texto'], ancho: 2, limites: [2, 3, 4] },
  salud: { label: 'Salud de los proyectos', descripcion: 'Cuántos están al día, en riesgo o atrasados.', formas: ['progreso', 'dona', 'barras'], ancho: 2, limites: null },
  avance: { label: 'Atraso por proyecto', descripcion: 'Avance real contra el esperado, primero los que más atrasan.', formas: ['progreso', 'barras', 'tabla'], ancho: 2, limites: [3, 5, 10], conAvance: true },
  evolucion: { label: 'Evolución del avance', descripcion: 'Avance real y esperado mes a mes.', formas: ['barras', 'lineas'], ancho: 2, limites: null, conAvance: true },
  pais: { label: 'Inversión por país', descripcion: 'Inversión aprobada y gastada de cada país.', formas: ['barras', 'dona', 'tabla'], ancho: 2, limites: [3, 5] },
  unidad: { label: 'Inversión por unidad', descripcion: 'Inversión aprobada y gastada de cada unidad de negocio.', formas: ['barras', 'dona', 'tabla'], ancho: 2, limites: [3, 5] },
  inversion: { label: 'Aprobado vs. gastado', descripcion: 'Inversión aprobada y gastada de cada proyecto.', formas: ['barras', 'tabla'], ancho: 2, limites: [3, 5, 10] },
  beneficios: { label: 'Beneficios esperados', descripcion: 'Proyectos con más beneficio esperado.', formas: ['barras', 'dona', 'tabla'], ancho: 2, limites: [3, 5, 10] },
  tabla: { label: 'Tabla de proyectos', descripcion: 'Todos los datos de cada proyecto.', formas: ['tabla'], ancho: 4, limites: [5, 10] },
}

export const NOMBRE_FORMA: Record<Forma, string> = { tarjetas: 'Tarjetas', texto: 'Texto', progreso: 'Barras de avance', barras: 'Barras', dona: 'Dona', tabla: 'Tabla', lineas: 'Líneas' }

export const TIPOS = Object.keys(CATALOGO) as TipoBloque[]

let contador = 0
export const nuevoId = () => `b${Date.now().toString(36)}${(contador++).toString(36)}`

export function nuevoBloque(tipo: TipoBloque, cambios: Partial<Bloque> = {}): Bloque {
  const d = CATALOGO[tipo]
  return { id: nuevoId(), tipo, forma: d.formas[0], ancho: d.ancho, limite: d.limites ? d.limites[d.limites.length - 1] : null, ...cambios }
}

export const admiteFuente = (tipo: TipoBloque, fuente: Fuente) => !(CATALOGO[tipo].conAvance && fuente === 'Planificación')

/** Bloques de cada forma de reporte. «completo» es el de los reportes públicos: la mayor cantidad de información. */
const POR_PLANTILLA: Record<Plantilla | 'completo', [TipoBloque, Partial<Bloque>?][]> = {
  resumen: [['kpis'], ['salud'], ['avance', { limite: 5 }], ['conclusiones', { ancho: 4 }], ['tabla']],
  evolucion: [['kpis'], ['evolucion', { ancho: 3 }], ['salud', { ancho: 1, forma: 'dona' }], ['avance'], ['conclusiones'], ['tabla']],
  ranking: [['kpis', { limite: 3 }], ['avance', { ancho: 3, limite: 10 }], ['salud', { ancho: 1, forma: 'dona' }], ['tabla']],
  detalle: [['kpis'], ['inversion', { ancho: 4, limite: 10 }], ['tabla']],
  completo: [
    ['kpis'],
    ['conclusiones', { ancho: 2 }],
    ['salud', { ancho: 1, forma: 'dona' }],
    ['evolucion', { ancho: 1 }],
    ['avance', { limite: 5 }],
    ['inversion', { limite: 5 }],
    ['pais', { ancho: 1, forma: 'dona' }],
    ['unidad', { ancho: 1 }],
    ['beneficios', { limite: 5 }],
    ['tabla'],
  ],
}

export function bloquesDe(plantilla: Plantilla | 'completo', fuente: Fuente): Bloque[] {
  const lista = POR_PLANTILLA[plantilla].filter(([t]) => admiteFuente(t, fuente)).map(([t, c]) => nuevoBloque(t, c))
  return completarFilas(lista)
}

/** Si un bloque queda solo en una fila que no llena, lo estira para que la fila no quede con un hueco. */
export function completarFilas(lista: Bloque[]): Bloque[] {
  const out: Bloque[] = []
  let fila: Bloque[] = []
  let usado = 0
  const cerrar = () => {
    if (fila.length && usado < 4) fila[fila.length - 1] = { ...fila[fila.length - 1], ancho: (fila[fila.length - 1].ancho + 4 - usado) as Ancho }
    out.push(...fila)
    fila = []
    usado = 0
  }
  for (const b of lista) {
    if (usado + b.ancho > 4) cerrar()
    fila.push(b)
    usado += b.ancho
  }
  cerrar()
  return out
}

/** Subtítulo de cada bloque: qué muestra y cuántos datos. */
export function detalleBloque(b: Bloque, total: number) {
  const d = CATALOGO[b.tipo]
  if (!d.limites || b.limite === null || b.tipo === 'kpis' || b.tipo === 'conclusiones') return d.descripcion
  return `${d.descripcion} ${b.limite < total ? `Top ${b.limite} de ${total}.` : ''}`.trim()
}
