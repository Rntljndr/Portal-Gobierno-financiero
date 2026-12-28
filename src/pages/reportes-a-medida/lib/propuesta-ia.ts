import type { Fuente } from './reportes-data'
import { admiteFuente, CATALOGO, completarFilas, nuevoBloque, sinLugar, type Ancho, type Bloque, type TipoBloque } from './bloques'

/** Propuesta de diagramación «con IA» (simulada con reglas, como lo haría el agente): ordena por lo que el usuario
 * quiere priorizar, elige el gráfico según el dato y acomoda los anchos. Cada variante es otra forma de armarlo. */
export interface Propuesta {
  bloques: Bloque[]
  motivos: string[]
  nombre: string
}

const TEMAS: { claves: RegExp; tipos: TipoBloque[]; motivo: string }[] = [
  { claves: /riesg|atras|brecha|alerta|demor/, tipos: ['avance', 'salud'], motivo: 'Subí el atraso y la salud: es lo que pediste mirar primero.' },
  { claves: /invers|gast|presupuest|cost|plata|monto/, tipos: ['inversion', 'pais', 'unidad'], motivo: 'Puse la inversión arriba: aprobado contra gastado, por proyecto, país y unidad.' },
  { claves: /benefic|retorno|valor/, tipos: ['beneficios'], motivo: 'Destaqué los beneficios esperados.' },
  { claves: /evoluc|tendenc|mes|histor|tiempo/, tipos: ['evolucion'], motivo: 'Di más espacio a la evolución mes a mes.' },
  { claves: /pa[ií]s/, tipos: ['pais'], motivo: 'Agregué la vista por país.' },
  { claves: /unidad|negocio/, tipos: ['unidad'], motivo: 'Agregué la vista por unidad de negocio.' },
]

/** Orden por defecto: de lo que pide acción a lo que da contexto. */
const ORDEN: TipoBloque[] = ['avance', 'salud', 'inversion', 'evolucion', 'pais', 'unidad', 'beneficios']
const PARTE_DE_UN_TODO: TipoBloque[] = ['salud', 'pais', 'unidad']

export const VARIANTES = ['Ordenado por prioridad', 'Un gráfico protagonista', 'Compacto para comité']

export function proponerDiseno(actuales: Bloque[], fuente: Fuente, instruccion: string, variante: number): Propuesta {
  const texto = instruccion.toLowerCase()
  const motivos: string[] = []
  const pedidos = TEMAS.filter((t) => t.claves.test(texto))
  pedidos.forEach((t) => motivos.push(t.motivo))
  const prioridad = [...new Set([...pedidos.flatMap((t) => t.tipos), ...ORDEN])].filter((t) => admiteFuente(t, fuente))

  // Se conservan los bloques que el usuario dejó (con su cantidad de datos) y se suman los que pidió.
  const existentes = new Map(actuales.map((b) => [b.tipo, b]))
  for (const t of pedidos.flatMap((p) => p.tipos)) if (!existentes.has(t) && admiteFuente(t, fuente)) existentes.set(t, nuevoBloque(t))
  const graficos = prioridad.filter((t) => existentes.has(t)).map((t) => existentes.get(t) as Bloque)

  const compacto = variante === 2 || /compact|corto|breve|comit/.test(texto)
  const kpis = existentes.get('kpis') ?? nuevoBloque('kpis')
  if (!existentes.has('kpis')) motivos.push('Agregué los indicadores arriba: dan el contexto en un vistazo.')
  const conclusiones = existentes.get('conclusiones') ?? nuevoBloque('conclusiones')
  if (!existentes.has('conclusiones')) motivos.push('Sumé conclusiones en texto para quien lee rápido.')

  const conForma = graficos.map((b, i) => ajustar(b, i, variante, compacto))
  const tabla = existentes.get('tabla')
  const quitarTabla = compacto || /sin tabla|quita.*tabla/.test(texto)
  if (tabla && quitarTabla) motivos.push('Saqué la tabla de proyectos para que quepa en una pantalla.')

  const bloques = completarFilas(
    [
    { ...kpis, ancho: 4 as Ancho, limite: compacto ? 3 : kpis.limite },
    ...(variante === 1 ? [conForma[0], { ...conclusiones, ancho: 1 as Ancho }, ...conForma.slice(1)] : [{ ...conclusiones, ancho: 2 as Ancho }, ...conForma]).filter((b): b is Bloque => !!b),
    ...(tabla && !quitarTabla ? [{ ...tabla, ancho: 4 as Ancho }] : []),
    ].map(sinLugar),
  )

  motivos.push(...motivosDeForma(variante, compacto))
  return { bloques, motivos: [...new Set(motivos)], nombre: compacto && variante !== 2 ? 'Compacto' : VARIANTES[variante] }
}

/** Forma y ancho de cada gráfico según el dato y la variante. */
function ajustar(b: Bloque, i: number, variante: number, compacto: boolean): Bloque {
  const parte = PARTE_DE_UN_TODO.includes(b.tipo) && CATALOGO[b.tipo].formas.includes('dona')
  const forma = parte ? 'dona' : b.tipo === 'avance' ? 'progreso' : b.tipo === 'evolucion' ? (variante === 1 && i === 0 ? 'barras' : 'lineas') : 'barras'
  const ancho: Ancho = variante === 1 && i === 0 ? 3 : parte && (variante === 2 || compacto) ? 1 : 2
  const limites = CATALOGO[b.tipo].limites
  const limite = compacto && limites ? limites[0] : b.limite
  return { ...b, forma, ancho, limite }
}

function motivosDeForma(variante: number, compacto: boolean): string[] {
  const m = ['Usé donas para las partes de un todo (salud, países, unidades) y barras para comparar proyectos.']
  if (variante === 1) m.push('El gráfico más importante ocupa tres columnas, con las conclusiones al lado.')
  if (compacto) m.push('Dejé solo los primeros datos de cada gráfico para que se lea en un minuto.')
  return m
}
