import { V3_MES_EN_CURSO, V3_MESES_LARGOS, type V3Linea } from '@/data/gasto-it-v3'
import { compararPreliminar } from './gestion'
import { FCST_MES_EN_CURSO } from './forecast-comparado'
import { fmtMonto, fmtPct } from './format'
import type { DimId } from './pivot'
import type { Moneda } from './moneda'
import type { TooltipDatos } from '@/shared/ui/hover-tooltip'
import { tonoDe } from '@/shared/lib/use-hover-tooltip'

export const MES_PRELIM = V3_MESES_LARGOS[V3_MES_EN_CURSO]

/** Pestaña de la tabla de preliminares: agrupa por `nivel` y cada fila se abre, uno tras otro, en los `niveles`. */
export interface DimPrelim {
  value: string
  label: string
  nivel: DimId
  niveles: DimId[]
}

/** Mismas dimensiones que los otros reportes. Aperturas: país origen y país destino → gerencia → servicio;
 * división → bandera → servicio; gerencia padre → gerencia → equipo → servicio → PEP N7; rubro → cuenta contable →
 * servicio; servicio → PEP N7 (uno por negocio y país, con su ID de servicio). */
export const DIMS_PRELIM: DimPrelim[] = [
  { value: 'paisOrigen', label: 'País origen', nivel: 'paisOrigen', niveles: ['gerencia', 'servicio'] },
  { value: 'pais', label: 'País destino', nivel: 'pais', niveles: ['gerencia', 'servicio'] },
  { value: 'divisionBandera', label: 'División · Bandera', nivel: 'division', niveles: ['negocio', 'servicio'] },
  { value: 'gerenciaPadre', label: 'Gerencia padre', nivel: 'gerenciaPadre', niveles: ['gerencia', 'equipo', 'servicio', 'pepN7'] },
  { value: 'gerencia', label: 'Gerencia', nivel: 'gerencia', niveles: ['equipo', 'servicio', 'pepN7'] },
  { value: 'equipo', label: 'Equipo', nivel: 'equipo', niveles: ['servicio', 'pepN7'] },
  { value: 'rubroCuenta', label: 'Rubro · Cuenta contable', nivel: 'rubro', niveles: ['cuentaContable', 'servicio'] },
  { value: 'servicio', label: 'Servicio', nivel: 'servicio', niveles: ['pepN7'] },
]

/** Gerencia · equipo responsable de cada servicio. */
export const orgDeServicios = (lineas: V3Linea[]) => new Map(lineas.map((l) => [l.servicio, `${l.gerencia} · ${l.equipo}`]))

export const pctVar = (a: number, b: number) => (b > 0 ? ((a - b) / b) * 100 : 0)

/** % del preliminar contra el último forecast del mes (lo que mide la barra). */
export const pctVsForecast = (ls: V3Linea[]) => {
  const x = compararPreliminar(ls)
  return pctVar(x.preliminar, x.forecastMes)
}

/** Tooltip de la barra: solo la variación que dibuja (preliminar contra el último forecast del mes), en monto y en %.
 * Sin moneda (fila con países en monedas distintas), solo el %. */
export function tipPrelim(mon: (ls: V3Linea[]) => Moneda | null) {
  return (ls: V3Linea[]): Omit<TooltipDatos, 'titulo'> => {
    const x = compararPreliminar(ls)
    const m = mon(ls)
    const pct = fmtPct(pctVar(x.preliminar, x.forecastMes), true)
    return { filas: [{ label: `Var. vs ${FCST_MES_EN_CURSO}`, valor: m ? `${fmtMonto(x.dif, m, true)} · ${pct}` : pct, tono: tonoDe(x.dif) }] }
  }
}
