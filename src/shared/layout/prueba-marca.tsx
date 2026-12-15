import { useState } from 'react'
import { Icon, SegmentedTabs } from '@/shared/ui'
import { setMarca, useMarca, type Aplicacion, type Azul } from '@/shared/lib/marca'

/** Panel flotante (temporal) para probar la aplicación del isotipo G / F y el azul de marca en todo el portal. */
export function PruebaMarca() {
  const { aplicacion, azul } = useMarca()
  const [abierto, setAbierto] = useState(false)
  return (
    <div className="fixed bottom-24 right-6 z-50 flex flex-col items-end gap-2">
      {abierto && (
        <div className="w-[420px] rounded-xl border border-border-table bg-white p-4 shadow-m" role="dialog" aria-label="Prueba de marca">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">Prueba de marca</span>
            <button type="button" aria-label="Cerrar" onClick={() => setAbierto(false)} className="rounded p-1 text-muted-foreground hover:bg-surface-hover">
              <Icon name="x_close" size={14} />
            </button>
          </div>
          <div className="mb-1 text-label text-cs-gris-oscuro">Aplicación del isotipo G / F</div>
          <SegmentedTabs<Aplicacion>
            size="sm"
            value={aplicacion}
            onChange={(v) => setMarca({ aplicacion: v })}
            options={[
              { value: 'tile', label: 'Tile blanco' },
              { value: 'blanco', label: 'Blanco' },
              { value: 'naranja', label: 'Tile naranja' },
            ]}
          />
          <div className="mt-3 mb-1 text-label text-cs-gris-oscuro">Azul de marca</div>
          <SegmentedTabs<Azul>
            size="sm"
            value={azul}
            onChange={(v) => setMarca({ azul: v })}
            options={[
              { value: 'actual', label: 'Actual #0047B0' },
              { value: 'nuevo', label: 'Propuesto #0357FF' },
              { value: 'profundo', label: '+ profundo #04123D' },
            ]}
          />
          <p className="mt-3 text-label text-muted-foreground">Se aplica a todo el portal y queda guardado en este navegador.</p>
        </div>
      )}
      <button
        type="button"
        onClick={() => setAbierto((v) => !v)}
        aria-expanded={abierto}
        className="flex items-center gap-2 rounded-full border border-border-table bg-white px-3 py-2 text-xs font-medium text-primary shadow-m hover:bg-surface-hover"
      >
        <Icon name="sparkles" size={14} />
        Prueba de marca
      </button>
    </div>
  )
}
