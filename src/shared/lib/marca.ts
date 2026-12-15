import { useSyncExternalStore } from 'react'

/** Prueba de marca (temporal): cómo se aplica el isotipo G / F del sidebar y azul de marca. Se guarda en este
 * navegador. */
export type Aplicacion = 'tile' | 'blanco' | 'naranja'
export type Azul = 'actual' | 'nuevo' | 'profundo'
export interface Marca {
  aplicacion: Aplicacion
  azul: Azul
}

/** Azul propuesto y sus derivados (hover, final del degradado del sidebar, ítem activo). */
const AZUL_NUEVO: Record<string, string> = {
  '--color-cs-azul': '#0357ff',
  '--color-primary-hover': '#0246cc',
  '--sidebar-bg-2': '#0240bf',
  '--sidebar-active': '#2a6dff',
  '--panel-azul-2': '#0240bf',
}

/** Azul del isotipo + azul profundo #04123D: el profundo va en los fondos (sidebar) y en lo que necesita más
 * contraste (texto azul, ver `[data-azul='profundo']` en tokens.css), siempre junto al azul del isotipo
 * (acción, selección, ítem activo, foco). */
const AZUL_PROFUNDO: Record<string, string> = {
  '--color-cs-azul': '#0357ff',
  '--color-primary-hover': '#0246cc',
  '--sidebar-bg': '#04123d',
  '--sidebar-bg-2': '#04123d',
  '--sidebar-active': '#0357ff',
  '--panel-azul': '#04123d',
  '--panel-azul-2': '#04123d',
  // Accesibilidad del resto: gris de texto atenuado a 5,3 : 1 (antes 3,2) y azul claro del avatar al del isotipo.
  '--muted-foreground': '#646b80',
  // Separadores y texto deshabilitado: siguen claros (WCAG los exime), pero legibles (1,9 → 3,0 : 1).
  '--text-disabled': '#8a90a2',
  '--color-cs-azul-claro': '#0357ff',
}

const VARIABLES = [...new Set([...Object.keys(AZUL_NUEVO), ...Object.keys(AZUL_PROFUNDO)])]

const CLAVE = 'prueba-marca:v2'
const INICIAL: Marca = { aplicacion: 'tile', azul: 'actual' }

function leer(): Marca {
  try {
    const v = localStorage.getItem(CLAVE)
    if (!v) return INICIAL
    // Solo aplicación y azul: el logo elegido en versiones anteriores de la prueba ya no aplica.
    const { aplicacion, azul } = { ...INICIAL, ...(JSON.parse(v) as Partial<Marca>) }
    return { aplicacion, azul }
  } catch {
    return INICIAL
  }
}

let marca = leer()
const oyentes = new Set<() => void>()

function aplicarAzul(m: Marca) {
  const raiz = document.documentElement
  const valores = m.azul === 'nuevo' ? AZUL_NUEVO : m.azul === 'profundo' ? AZUL_PROFUNDO : {}
  for (const k of VARIABLES) {
    if (valores[k]) raiz.style.setProperty(k, valores[k])
    else raiz.style.removeProperty(k)
  }
  if (m.azul === 'profundo') raiz.dataset.azul = 'profundo'
  else delete raiz.dataset.azul
}
aplicarAzul(marca)

export function setMarca(cambio: Partial<Marca>) {
  marca = { ...marca, ...cambio }
  try {
    localStorage.setItem(CLAVE, JSON.stringify(marca))
  } catch {
    /* sin almacenamiento: la prueba vale solo para esta sesión */
  }
  aplicarAzul(marca)
  oyentes.forEach((f) => f())
}

export function useMarca(): Marca {
  return useSyncExternalStore(
    (f) => {
      oyentes.add(f)
      return () => oyentes.delete(f)
    },
    () => marca,
  )
}
