/** Convención de tablas del design system (Table / Table-rr):
 * - Encabezado: Montserrat 12 w700 #8A90A2, borde inferior #E4EAF6.
 * - Celda de texto (rr-svct-text): 12 w500 #2F2F2F.
 * - Celda numérica (rr-svct-num): 12 w700, alineada a la derecha; positivo/negativo vía semáforo.
 * - Filas separadas por #F1F3F8 y hover #F0F6FF. */
export const TH = 'px-3 py-3 text-xs font-bold whitespace-nowrap text-muted-foreground'
export const TR_HEAD = 'border-b border-border-table-strong'
export const TR = 'border-b border-border-table last:border-0 hover:bg-surface-hover'
export const TD = 'px-3 py-3 text-xs font-medium text-foreground'
export const TD_NUM = 'px-3 py-3 text-right text-xs font-bold whitespace-nowrap text-foreground tabular-nums'
export const TD_MUTED = 'px-3 py-3 text-right text-xs font-bold whitespace-nowrap text-muted-foreground tabular-nums'

/** Visión Tecnología / Negocio (carga cognitiva): cifras en peso regular; la negrita queda para totales. */
export const TD_CIFRA = 'px-3 py-3 text-right text-xs font-normal whitespace-nowrap text-foreground tabular-nums'

/** Separador vertical entre bloques de comparación (p. ej. "contra el plan" | "contra el forecast anterior"). */
export const SEP_COL = 'border-l-2 border-l-border-table-strong'
