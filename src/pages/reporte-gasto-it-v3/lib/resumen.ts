import { useState } from 'react'
import type { V3Linea } from '@/data/gasto-it-v3'
import { agrupar, type Grupo } from './calc'

/** Un nivel de un resumen jerárquico (País › División › Bandera, o Gerencia padre › Gerencia › Equipo). */
export interface NivelResumen {
  value: string
  label: string
  plural: string
  /** Para el artículo de la ayuda ("una división", "un equipo"). */
  femenino?: boolean
  clave: (l: V3Linea) => string
  /** Orden de los grupos; por defecto, de mayor a menor plan. */
  ordenar?: (gs: Grupo[]) => Grupo[]
}

export const gruposNivel = (n: NivelResumen, ls: V3Linea[]): Grupo[] => {
  const gs = agrupar(ls, n.clave)
  return n.ordenar ? n.ordenar(gs) : gs.sort((a, b) => b.t.plan - a.t.plan)
}

interface Ruta {
  /** Nivel que se está mirando (índice en `niveles`). */
  nivel: number
  /** Lo elegido en cada nivel, de arriba hacia abajo. Puede llegar hasta el último nivel (fila marcada). */
  sel: string[]
}

/** Navegación del resumen: elegir una fila baja al nivel siguiente con lo elegido (Gerencia padre → sus gerencias →
 * sus equipos). En el último nivel, elegir una fila la marca y el gráfico y las variaciones pasan a mostrar solo
 * esa; clic de nuevo, la desmarca. Las pestañas cambian de nivel conservando lo elegido arriba. */
export function useRutaResumen(niveles: NivelResumen[], inicial: Ruta, lineas: V3Linea[]) {
  const [ruta, setRuta] = useState<Ruta>(inicial)
  const { nivel, sel } = ruta
  const ultimo = niveles.length - 1
  const filtrar = (hasta: number) => lineas.filter((l) => sel.slice(0, hasta).every((k, i) => niveles[i].clave(l) === k))
  return {
    nivel,
    sel,
    /** Líneas del nivel que se ve (lo elegido arriba) y del foco (además, la fila marcada en el último nivel). */
    lineasNivel: filtrar(nivel),
    lineasFoco: filtrar(sel.length),
    verNivel: (j: number) => setRuta({ nivel: j, sel: sel.slice(0, j) }),
    elegir: (key: string) =>
      setRuta(
        nivel < ultimo
          ? { nivel: nivel + 1, sel: [...sel.slice(0, nivel), key] }
          : { nivel, sel: sel[nivel] === key ? sel.slice(0, nivel) : [...sel.slice(0, nivel), key] },
      ),
    /** Volver a mirar lo que hay dentro del elegido i (i = -1: desde arriba). */
    volverA: (i: number) => setRuta({ nivel: Math.min(i + 1, ultimo), sel: sel.slice(0, i + 1) }),
  }
}
