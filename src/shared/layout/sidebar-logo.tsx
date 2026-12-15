import { cn } from '@/shared/lib/utils'
import { useMarca } from '@/shared/lib/marca'
import gfColor from '@/assets/isotipo-gf-color.svg'
import gfBlanco from '@/assets/isotipo-gf-blanco.svg'

const TAM = 26

/** Isotipo G / F (Gobierno Financiero) del sidebar, según la prueba de marca: en tile blanco (a color), blanco sin
 * tile o blanco sobre tile naranja. */
export function SidebarLogo() {
  const { aplicacion } = useMarca()
  const tile = 'flex size-10 shrink-0 items-center justify-center rounded-[10px] shadow-[0_2px_8px_rgba(0,0,0,0.2)]'
  if (aplicacion === 'blanco')
    return (
      <div className="flex size-10 shrink-0 items-center justify-center">
        <img src={gfBlanco} width={TAM + 8} height={TAM + 8} alt="Gobierno Financiero" />
      </div>
    )
  return (
    <div className={cn(tile, aplicacion === 'naranja' ? 'bg-gradient-to-br from-[#f7931e] to-[#e8521b]' : 'bg-white')}>
      <img src={aplicacion === 'naranja' ? gfBlanco : gfColor} width={TAM} height={TAM} alt="Gobierno Financiero" />
    </div>
  )
}
