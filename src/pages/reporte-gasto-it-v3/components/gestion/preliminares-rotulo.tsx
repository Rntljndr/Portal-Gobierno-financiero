import { pepN4De, SEP_PEP, type DimId } from '../../lib'

/** Rótulo de una fila: el servicio con su PEP N4 y su gerencia · equipo (el responsable); el PEP N7 con su ID de
 * servicio y su negocio · país. */
export function RotuloPrelim({ dim, valor, org }: { dim: DimId; valor: string; org: Map<string, string> }) {
  if (dim === 'servicio')
    return (
      <span className="flex flex-col">
        <span className="text-xxs font-semibold text-primary tabular-nums">{pepN4De(valor)}</span>
        {valor}
        <span className="text-xxs font-normal text-muted-foreground">{org.get(valor)}</span>
      </span>
    )
  if (dim === 'pepN7') {
    const [pep, donde, id] = valor.split(SEP_PEP)
    return (
      <span className="flex flex-col">
        <span className="text-xxs font-semibold text-primary tabular-nums">
          {pep} · {id}
        </span>
        {donde}
      </span>
    )
  }
  return valor
}
