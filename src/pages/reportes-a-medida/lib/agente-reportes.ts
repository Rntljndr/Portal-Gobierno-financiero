import type { Fuente } from './reportes-data'
import { AREAS } from './reportes-data'
import { admiteFuente, CATALOGO, completarFilas, nuevoBloque, type Bloque, type Forma, type TipoBloque } from './bloques'
import { proponerDiseno } from './propuesta-ia'

/** Agente que arma reportes a partir de lo que el usuario escribe (simulado con reglas sobre los datos del prototipo).
 * Entiende la fuente, el país, la unidad, los temas y la cantidad; y luego ajustes como «agrega», «quita» o «solo Chile». */
export interface Borrador {
  titulo: string
  objetivo: string
  fuente: Fuente
  area: string
  pais?: string
  bloques: Bloque[]
}

export interface Respuesta {
  borrador: Borrador
  mensaje: string
  cambios: string[]
}

export const SUGERENCIAS_AGENTE = ['Proyectos atrasados de Chile, top 5', 'Inversión aprobada vs. gastada por país', 'Beneficios esperados de los implementados', 'Resumen de la cartera para el comité']

const PAISES: [RegExp, string][] = [[/chile/, 'Chile'], [/argentin/, 'Argentina'], [/per[uú]/, 'Perú'], [/brasil/, 'Brasil'], [/colombi/, 'Colombia']]
const UNIDADES: [RegExp, string][] = [[/grocer|supermerc/, 'Groceries'], [/digital/, 'Digital Factory'], [/finanz/, 'Finanzas'], [/corporaci/, 'Corporación']]
const TEMAS: [RegExp, TipoBloque[], string][] = [
  [/riesg|atras|brecha|demor|alerta/, ['avance', 'salud'], 'el atraso y la salud de los proyectos'],
  [/invers|gast|presupuest|cost|monto/, ['inversion', 'pais'], 'la inversión aprobada contra la gastada'],
  [/benefic|retorno/, ['beneficios'], 'los beneficios esperados'],
  [/evoluc|tendenc|mes a mes|mensual|histor/, ['evolucion'], 'la evolución mes a mes'],
  [/por pa[ií]s|pa[ií]ses/, ['pais'], 'la comparación entre países'],
  [/por unidad|unidades/, ['unidad'], 'la comparación entre unidades'],
  [/salud|estado/, ['salud'], 'la salud de la cartera'],
  [/tabla|detalle|lista|listado/, ['tabla'], 'el detalle proyecto a proyecto'],
]
const FORMAS: [RegExp, Forma][] = [[/dona|torta|pie/, 'dona'], [/barra/, 'barras'], [/tabla/, 'tabla'], [/l[ií]nea/, 'lineas']]

const fuenteDe = (t: string): Fuente | null => (/planific|propuesta|2027/.test(t) ? 'Planificación' : /implementad|cerrad|terminad/.test(t) ? 'Implementados' : /cartera|activ|en curso|ejecuci/.test(t) ? 'Cartera Activa' : null)
const buscar = (t: string, l: [RegExp, string][]) => l.find(([r]) => r.test(t))?.[1]
const top = (t: string) => Number(/(?:top|primeros|los)\s*(\d+)|(\d+)\s*proyectos/.exec(t)?.slice(1).find(Boolean)) || null

/** Primer pedido: arma el reporte desde cero. */
export function crearBorrador(texto: string): Respuesta {
  const t = texto.toLowerCase()
  const fuente = fuenteDe(t) ?? (/benefic/.test(t) ? 'Beneficios' : 'Cartera Activa')
  const pais = buscar(t, PAISES)
  const unidad = buscar(t, UNIDADES)
  const temas = TEMAS.filter(([r]) => r.test(t))
  const tipos = (temas.length ? temas.flatMap(([, ts]) => ts) : ['salud', 'avance', 'inversion'] as TipoBloque[]).filter((x) => admiteFuente(x, fuente))
  const limite = top(t)
  const base = [...new Set<TipoBloque>(['kpis', 'conclusiones', ...tipos, ...(/sin tabla/.test(t) ? [] : ['tabla' as TipoBloque])])].map((x) => nuevoBloque(x, limite && CATALOGO[x].limites && x !== 'kpis' && x !== 'conclusiones' ? { limite } : {}))
  const { bloques } = proponerDiseno(base, fuente, texto, 0)
  const foco = temas.length ? temas.map(([, , d]) => d).join(', ') : 'una vista general de la cartera'
  const lugar = [pais, unidad].filter(Boolean).join(' · ')
  const borrador: Borrador = { titulo: tituloDe(temas.map(([, ts]) => ts[0]), fuente, lugar), objetivo: texto.trim(), fuente, area: unidad && AREAS.includes(unidad) ? unidad : AREAS[0], pais, bloques: completarFilas(bloques) }
  const cambios = [`Fuente: ${fuente}${lugar ? ` · ${lugar}` : ''}`, `Foco: ${foco}`, `${bloques.length} bloques${limite ? ` · top ${limite} en los rankings` : ''}`]
  return { borrador, mensaje: `Armé «${borrador.titulo}». Puse arriba los indicadores y las conclusiones, y después ${foco}. ¿Quieres ajustar algo? Puedes decirme «agrega beneficios», «quita la tabla», «solo Chile» o «salud en dona».`, cambios }
}

/** Pedidos siguientes: ajusta el borrador que ya existe. */
export function ajustarBorrador(b: Borrador, texto: string): Respuesta {
  const t = texto.toLowerCase()
  const cambios: string[] = []
  let bloques = [...b.bloques]
  let pais = b.pais
  const temas = TEMAS.filter(([r]) => r.test(t)).flatMap(([, ts]) => ts)
  const quita = /quita|saca|elimina|sin |borra/.test(t)
  if (quita && temas.length) {
    bloques = bloques.filter((x) => !temas.includes(x.tipo))
    cambios.push(`Quité: ${temas.map((x) => CATALOGO[x].label).join(', ')}`)
  } else if (temas.length) {
    const forma = FORMAS.find(([r]) => r.test(t))?.[1]
    for (const tipo of new Set(temas)) {
      const i = bloques.findIndex((x) => x.tipo === tipo)
      if (i >= 0 && forma && CATALOGO[tipo].formas.includes(forma)) {
        bloques[i] = { ...bloques[i], forma }
        cambios.push(`${CATALOGO[tipo].label} ahora en ${forma}`)
      } else if (i < 0 && admiteFuente(tipo, b.fuente)) {
        bloques.splice(Math.max(1, bloques.length - (bloques.at(-1)?.tipo === 'tabla' ? 1 : 0)), 0, nuevoBloque(tipo))
        cambios.push(`Agregué: ${CATALOGO[tipo].label}`)
      }
    }
  }
  const nuevoPais = buscar(t, PAISES)
  if (nuevoPais || /todos los pa[ií]ses/.test(t)) {
    pais = nuevoPais
    cambios.push(nuevoPais ? `Solo ${nuevoPais}` : 'Todos los países')
  }
  const limite = top(t)
  if (limite) {
    bloques = bloques.map((x) => (CATALOGO[x.tipo].limites && x.tipo !== 'kpis' && x.tipo !== 'conclusiones' ? { ...x, limite } : x))
    cambios.push(`Top ${limite} en cada ranking`)
  }
  if (/compact|corto|breve|ordena|reorganiza|mejor/.test(t)) {
    bloques = proponerDiseno(bloques, b.fuente, texto, /compact|corto|breve/.test(t) ? 2 : 0).bloques
    cambios.push('Reorganicé el diseño')
  }
  if (!cambios.length) return { borrador: b, mensaje: 'No identifiqué un cambio. Prueba con «agrega inversión», «quita la tabla», «solo Perú», «top 5» o «más compacto».', cambios }
  const borrador = { ...b, pais, bloques: completarFilas(bloques), titulo: pais !== b.pais ? retitular(b.titulo, pais) : b.titulo }
  return { borrador, mensaje: 'Listo, actualicé el reporte. ¿Algo más o lo creo en tu espacio?', cambios }
}

function tituloDe(tipos: TipoBloque[], fuente: Fuente, lugar: string) {
  const tema = tipos.includes('avance') ? 'Proyectos en riesgo y atrasados' : tipos.includes('inversion') ? 'Inversión aprobada vs. gastada' : tipos.includes('beneficios') ? 'Beneficios esperados' : tipos.includes('evolucion') ? 'Evolución del avance' : `Resumen de ${fuente}`
  return lugar ? `${tema} · ${lugar}` : tema
}

const retitular = (titulo: string, pais?: string) => `${titulo.split(' · ')[0]}${pais ? ` · ${pais}` : ''}`
