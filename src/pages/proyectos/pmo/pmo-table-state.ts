import { useState } from 'react'

export type PmoSort = { col: string | null; dir: 'asc' | 'desc' }

/** Orden por columna + paginación de 10 filas, como las tablas de Gestión de gastos. */
export function usePmoTable<T>(rows: T[], sorters: Record<string, (r: T) => string | number>, pageSize = 10) {
  const [sort, setSort] = useState<PmoSort>({ col: null, dir: 'asc' })
  const [page, setPage] = useState(1)
  const fn = sort.col ? sorters[sort.col] : undefined
  const sorted = fn
    ? [...rows].sort((a, b) => {
        const x = fn(a)
        const y = fn(b)
        const r = typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y), 'es')
        return sort.dir === 'asc' ? r : -r
      })
    : rows
  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const current = Math.min(page, totalPages)
  return {
    rows: sorted.slice((current - 1) * pageSize, current * pageSize),
    total: sorted.length,
    page: current,
    totalPages,
    pageSize,
    setPage,
    sort,
    onSort: (col: string) => setSort((s) => ({ col, dir: s.col === col && s.dir === 'asc' ? 'desc' : 'asc' })),
  }
}
