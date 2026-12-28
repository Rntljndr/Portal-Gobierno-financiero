import type { ProyectoReporte } from './proyectos-datos'
import { brecha, porSalud, totales, usd } from './reporte-calculos'
import type { TipoBloque } from './bloques'

/** Una fila de datos para graficar: etiqueta, valor principal y, si hay, un segundo valor (gastado, esperado). */
export interface Punto {
  label: string
  valor: number
  valor2?: number
  /** Cómo se lee el valor en pantalla. */
  texto: string
  tono?: 'ok' | 'alerta' | 'error'
}

export interface Serie {
  puntos: Punto[]
  leyenda?: [string, string]
}

const tonoSalud = (s: string): Punto['tono'] => (s === 'Atrasado' ? 'error' : s === 'En riesgo' ? 'alerta' : 'ok')

function agrupar(lista: ProyectoReporte[], clave: 'pais' | 'unidad'): Punto[] {
  const grupos = new Map<string, { aprobada: number; gastado: number }>()
  for (const p of lista) {
    const g = grupos.get(p[clave]) ?? { aprobada: 0, gastado: 0 }
    grupos.set(p[clave], { aprobada: g.aprobada + p.aprobada, gastado: g.gastado + p.gastado })
  }
  return [...grupos].map(([label, g]) => ({ label, valor: g.aprobada, valor2: g.gastado, texto: `${usd(g.gastado)} de ${usd(g.aprobada)}` })).sort((a, b) => b.valor - a.valor)
}

/** Datos de cada tipo de bloque, ya ordenados y cortados según la cantidad pedida. */
export function serieDe(tipo: TipoBloque, lista: ProyectoReporte[], limite: number | null): Serie {
  const corta = (p: Punto[]) => (limite ? p.slice(0, limite) : p)
  switch (tipo) {
    case 'salud':
      return { puntos: porSalud(lista).map((s) => ({ label: s.salud, valor: s.cantidad, texto: `${s.cantidad} de ${lista.length}`, tono: tonoSalud(s.salud) })) }
    case 'avance':
      return {
        puntos: corta(
          [...lista]
            .sort((a, b) => brecha(b) - brecha(a))
            .map((p) => ({ label: p.nombre, valor: p.avance, valor2: p.esperado, texto: brecha(p) > 0 ? `${p.avance} % · ${brecha(p)} pts atrasado` : `${p.avance} % · al día`, tono: brecha(p) > 10 ? 'error' : brecha(p) > 0 ? 'alerta' : 'ok' })),
        ),
        leyenda: ['Avance real', 'Esperado a la fecha'],
      }
    case 'pais':
    case 'unidad':
      return { puntos: corta(agrupar(lista, tipo)), leyenda: ['Aprobado', 'Gastado'] }
    case 'inversion':
      return {
        puntos: corta([...lista].sort((a, b) => b.aprobada - a.aprobada).map((p) => ({ label: p.nombre, valor: p.aprobada, valor2: p.gastado, texto: `${usd(p.gastado)} de ${usd(p.aprobada)}` }))),
        leyenda: ['Aprobado', 'Gastado'],
      }
    case 'beneficios':
      return { puntos: corta([...lista].sort((a, b) => b.beneficios - a.beneficios).map((p) => ({ label: p.nombre, valor: p.beneficios, texto: usd(p.beneficios) }))) }
    default:
      return { puntos: [] }
  }
}

/** Conclusiones en texto, calculadas con los datos del reporte. */
export function conclusiones(lista: ProyectoReporte[], limite: number | null): string[] {
  const t = totales(lista)
  const peor = [...lista].sort((a, b) => brecha(b) - brecha(a))[0]
  const mayorBeneficio = [...lista].sort((a, b) => b.beneficios - a.beneficios)[0]
  const pais = agrupar(lista, 'pais')[0]
  const frases = [
    t.alerta > 0 ? `${t.alerta} de ${t.proyectos} proyectos están en riesgo o atrasados.` : `Los ${t.proyectos} proyectos van al día.`,
    peor && brecha(peor) > 0 ? `${peor.nombre} es el que más atrasa: ${brecha(peor)} puntos bajo lo esperado.` : 'Ningún proyecto va bajo el avance esperado.',
    `Se ha gastado el ${t.ejecucion} % de la inversión aprobada (${usd(t.gastado)} de ${usd(t.aprobada)}).`,
    pais ? `${pais.label} concentra la mayor inversión: ${usd(pais.valor)}.` : '',
    mayorBeneficio ? `${mayorBeneficio.nombre} aporta el mayor beneficio esperado: ${usd(mayorBeneficio.beneficios)}.` : '',
  ].filter(Boolean)
  return limite ? frases.slice(0, limite) : frases
}
