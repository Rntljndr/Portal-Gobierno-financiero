/* ---------- Utilidades de navegación dentro del portal ---------- */
/** En el portal el scroll vive en el contenedor del AppShell, no en window. */
export function pmoScrollTop() {
  const root = document.getElementById('pmo-root')
  let el: HTMLElement | null = root?.parentElement ?? null
  while (el && el.scrollHeight <= el.clientHeight) el = el.parentElement
  ;(el ?? document.scrollingElement)?.scrollTo(0, 0)
  window.scrollTo(0, 0)
}

/** Recarga el portal en una ruta del módulo (funciona con router por historial o por hash). */
export function pmoReload(path: string) {
  const usaHash = window.location.hash.startsWith('#/')
  if (usaHash) {
    window.location.hash = path
    window.location.reload()
  } else {
    window.location.replace(path)
  }
}

