import { Tag } from '@/shared/ui'
import type { V3Linea } from '@/data/gasto-it-v3'
import { useReporte } from '../../lib/contexto'
import { estadoUmbral, mensual, mesLargo, mesOrigenDesvio } from '../../lib'

/** Estado del último mes cerrado (sobre / bajo plan desde el mes en que nació el desvío, o en el plan). */
export function EvolutivoTag({ lineas }: { lineas: V3Linea[] }) {
  const { ajustes } = useReporte()
  const origen = mesOrigenDesvio(lineas, ajustes.tolerancia)
  const ultimo = mensual(lineas).filter((m) => m.cerrado).at(-1)
  const estado = ultimo && ultimo.plan > 0 ? estadoUmbral(((ultimo.valor - ultimo.plan) / ultimo.plan) * 100) : 'tolerancia'
  const desde = origen !== null ? ` desde ${mesLargo(origen)}` : ''
  const tag = {
    sobre: { color: 'red' as const, texto: `▲ Sobre plan${desde}` },
    bajo: { color: 'green' as const, texto: `▼ Bajo plan${desde}` },
    tolerancia: { color: 'gray' as const, texto: '● En el plan' },
  }[estado]
  return (
    <Tag color={tag.color} size="sm">
      {tag.texto}
    </Tag>
  )
}
