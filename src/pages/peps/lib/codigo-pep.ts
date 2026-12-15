import { codigosPepLiberados, type PepN4Row } from '@/data/peps'

/** Código del PEP N4: 4 dígitos. Siempre se propone uno autogenerado (el siguiente correlativo), que se puede
 * reemplazar a mano. Estados: nuevo autogenerado (el propuesto), nuevo manual (escrito y nunca usado), reutilizado
 * (de un PEP dado de baja: queda libre) y utilizado (de un PEP vigente: no se puede crear). */
export type EstadoCodigo = 'autogenerado' | 'manual' | 'reutilizado' | 'utilizado'

export const LARGO_CODIGO = 4

export const ESTADO_CODIGO: Record<EstadoCodigo, { label: string; color: 'blue' | 'green' | 'yellow' | 'red' }> = {
  autogenerado: { label: 'Nuevo autogenerado', color: 'blue' },
  manual: { label: 'Nuevo manual', color: 'green' },
  reutilizado: { label: 'Reutilizado', color: 'yellow' },
  utilizado: { label: 'Utilizado', color: 'red' },
}

/** Solo dígitos, hasta 4. */
export const limpiarCodigo = (v: string) => v.replace(/\D/g, '').slice(0, LARGO_CODIGO)

/** Siguiente correlativo: el mayor código numérico (vigentes y dados de baja) + 1, con ceros a la izquierda. */
export function codigoAutogenerado(peps: PepN4Row[]): string {
  const usados = [...peps.map((p) => p.cod), ...codigosPepLiberados.map((c) => c.cod)].filter((c) => /^\d+$/.test(c)).map(Number)
  return String(Math.max(0, ...usados) + 1).padStart(LARGO_CODIGO, '0')
}

/** Estado de un código completo (4 dígitos), con el PEP que lo tiene o lo tuvo; `null` mientras está incompleto. */
export function estadoCodigo(cod: string, autogenerado: string, peps: PepN4Row[]): { estado: EstadoCodigo; pep?: string } | null {
  if (cod.length !== LARGO_CODIGO) return null
  const vigente = peps.find((p) => p.cod === cod)
  if (vigente) return { estado: 'utilizado', pep: vigente.pep }
  const liberado = codigosPepLiberados.find((c) => c.cod === cod)
  if (liberado) return { estado: 'reutilizado', pep: liberado.pep }
  return { estado: cod === autogenerado ? 'autogenerado' : 'manual' }
}
