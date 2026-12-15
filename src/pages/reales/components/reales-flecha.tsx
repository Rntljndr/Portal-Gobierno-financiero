import { realesCerrado } from '../lib/reales-anio'

/** Flecha del Proyectado frente al presupuesto del mes: ↑ roja = más gasto, ↓ verde = menos gasto, sin flecha = igual. */
export function FlechaVsPlan({ valor, plan }: { valor: number; plan: number }) {
  if (Math.abs(valor - plan) < 0.5) return null
  const sube = valor > plan
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke={sube ? '#B42318' : '#166534'} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="shrink-0">
      {sube ? (
        <>
          <line x1="12" y1="20" x2="12" y2="5" />
          <polyline points="5 11 12 4 19 11" />
        </>
      ) : (
        <>
          <line x1="12" y1="4" x2="12" y2="19" />
          <polyline points="5 13 12 20 19 13" />
        </>
      )}
    </svg>
  )
}

/** Chip "Proyectado" (real de los meses cerrados + forecast de los abiertos) bajo el nombre del servicio. */
export function ChipProyectado() {
  // Ejercicio cerrado: los 12 meses son real, no hay proyección.
  if (realesCerrado())
    return (
      <span className="mt-1.5 flex items-center gap-1.5">
        <span className="inline-flex min-w-[96px] items-center justify-center rounded-md border border-[#1A3FA0] bg-[#1A3FA0] px-2 py-0.5 text-[10.5px] font-bold text-white">Real</span>
      </span>
    )
  return (
    <span className="mt-1.5 flex items-center gap-1.5">
      <span title="Real de los meses cerrados + forecast de los meses abiertos" className="inline-flex min-w-[96px] items-center justify-center gap-1 rounded-md border border-[#1A3FA0] bg-[#1A3FA0] px-2 py-0.5 text-[10.5px] font-bold text-white">
        Proyectado
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
          <circle cx="12" cy="12" r="9" />
          <line x1="12" y1="11" x2="12" y2="17" />
          <line x1="12" y1="7.5" x2="12" y2="7.6" />
        </svg>
      </span>
      <span className="rounded px-1.5 py-0.5 text-[10px] font-semibold whitespace-nowrap text-[#3A4252] bg-[#ECEFF7]">Real + Forecast</span>
    </span>
  )
}
