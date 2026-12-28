import { useEffect, useState, type ReactNode } from 'react'
import { MesCierreContext, type CierreAnio, type CierreRegistrado, type MesCierreStore } from './mes-cierre-context'

/** Usuario de la sesión (el mismo que muestra la barra superior). */
const USUARIO_ACTUAL = 'Renato Galecio'
const STORAGE_KEY = 'mes-cierre:v3'

interface Estado {
  cierres: CierreRegistrado[]
  cierreAnio: CierreAnio | null
}

const VACIO: Estado = { cierres: [], cierreAnio: null }

/** Se guarda en la sesión del navegador para que un F5 no devuelva Preliminares al mes inicial. */
function leer(): Estado {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    return raw ? { ...VACIO, ...(JSON.parse(raw) as Partial<Estado>) } : VACIO
  } catch {
    return VACIO
  }
}

const hoy = () => new Date().toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' })

export function MesCierreProvider({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<Estado>(leer)

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(estado))
    } catch {
      // sessionStorage no disponible: el avance de cierres no sobrevive a la recarga
    }
  }, [estado])

  const store: MesCierreStore = {
    mesCerrado: estado.cierres.length > 0,
    cierres: estado.cierres,
    mesIndex: estado.cierres.length,
    cerrarMes: (mes) => setEstado((e) => ({ ...e, cierres: [...e.cierres, { mes, fecha: hoy(), usuario: USUARIO_ACTUAL }] })),
    cierreAnio: estado.cierreAnio,
    cerrarAnio: (anio) => setEstado((e) => ({ ...e, cierreAnio: { anio, fecha: hoy(), usuario: USUARIO_ACTUAL } })),
  }
  return <MesCierreContext.Provider value={store}>{children}</MesCierreContext.Provider>
}
