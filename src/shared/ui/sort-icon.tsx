/** Indicador de orden de una columna (dos triángulos, el de la dirección activa en azul). Distinto del chevrón que
 * abre filas, para que el encabezado se lea como "ordenar" y no como "desplegar". */
export function SortIcon({ dir }: { dir: 'asc' | 'desc' | null }) {
  const on = 'var(--color-primary)'
  const off = 'currentColor'
  return (
    <svg width="8" height="12" viewBox="0 0 8 12" aria-hidden className="shrink-0">
      <path d="M4 0.5 7.5 5h-7z" fill={dir === 'asc' ? on : off} opacity={dir === 'asc' ? 1 : 0.45} />
      <path d="M4 11.5 0.5 7h7z" fill={dir === 'desc' ? on : off} opacity={dir === 'desc' ? 1 : 0.45} />
    </svg>
  )
}
