/** Rótulo de la fila principal de un servicio en la tabla de Forecast: lo que muestra es el proyectado (real de los
 * meses cerrados + forecast de los abiertos), para no confundirlo con el Plan ni con el forecast anterior. */
export function ProyectadoPill() {
  return (
    <span className="rounded border border-border bg-white px-1.5 py-0.5 text-[10px] font-bold text-cs-gris-oscuro" title="Real de los meses cerrados + forecast de los meses abiertos">
      Proyectado (real + forecast)
    </span>
  )
}
