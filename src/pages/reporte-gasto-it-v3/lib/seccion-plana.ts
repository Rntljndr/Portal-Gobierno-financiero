import { createContext } from 'react'

/** Dentro del panel de la vista ejecutiva, las secciones van sin su propio recuadro ni colapso: el panel ya las
 * enmarca junto a las tarjetas que las eligen. */
export const SeccionPlana = createContext(false)
