export type ForecastNivel = 'n4' | 'n7'

/** Nivel de la justificación de desvío y del envío a Control de Gestión: N4 (Revisión Reportería, 30-oct:
 * Control de Gestión revisa y consume a nivel N4; en N7 solo se edita). */
export const FORECAST_JUSTIFICACION_NIVEL: ForecastNivel = 'n4'

/** Qué hacer con "Nuevo Forecast" cuando ya hay uno abierto (A2) — pendiente de validar con usuarios;
 * 'disabled' lo deja visible pero deshabilitado con tooltip, 'hidden' lo saca por completo. */
export type ForecastNuevoSinActivo = 'disabled' | 'hidden'
export const FORECAST_NUEVO_SIN_ACTIVO: ForecastNuevoSinActivo = 'disabled'
