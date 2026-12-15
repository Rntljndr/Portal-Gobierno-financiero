import { gerenciaPadreDe, V3_GERENCIAS_PADRE } from '@/data/gasto-it-v3'
import type { NivelResumen } from '../../lib/resumen'
import { ResumenJerarquico } from './resumen-jerarquico'

const ordenPadre = (k: string) => V3_GERENCIAS_PADRE.indexOf(k as (typeof V3_GERENCIAS_PADRE)[number])

const NIVELES: NivelResumen[] = [
  {
    value: 'gerenciaPadre',
    label: 'Gerencia padre',
    plural: 'gerencias padre',
    femenino: true,
    clave: (l) => gerenciaPadreDe(l.gerencia),
    ordenar: (gs) => gs.sort((a, b) => ordenPadre(a.key) - ordenPadre(b.key)),
  },
  { value: 'gerencia', label: 'Gerencia', plural: 'gerencias', femenino: true, clave: (l) => l.gerencia },
  { value: 'equipo', label: 'Equipo', plural: 'equipos', clave: (l) => l.equipo },
]

/** Resumen gerencia (Visión Tecnología): cómo vamos por gerencia padre, gerencia y equipo. Elegir una gerencia padre
 * muestra sus gerencias; una gerencia, sus equipos; un equipo queda marcado y el mes a mes y las variaciones pasan
 * a mostrar solo ese. Igual que el Resumen negocio (país, división y bandera). */
export function GerenciasVista() {
  return <ResumenJerarquico nombre="Resumen gerencia" niveles={NIVELES} raiz="Todas las gerencias padre" conEvolutivo />
}
