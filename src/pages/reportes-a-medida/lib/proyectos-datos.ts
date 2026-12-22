/** Proyectos del módulo PMO (los mismos de Planificación, Cartera Activa e Implementados), para los reportes a medida.
 * Generado desde los datos de ejemplo de pmo-app.jsx; montos en US$. */
export type EtapaProyecto = 'Planificación' | 'Cartera Activa' | 'Implementados'

export interface ProyectoReporte {
  id: string
  nombre: string
  etapa: EtapaProyecto
  salud: string
  pais: string
  unidad: string
  lider: string
  aprobada: number
  gastado: number
  comprometido: number
  avance: number
  esperado: number
  implementacion: number
  beneficios: number
}

export const PROYECTOS: ProyectoReporte[] = [
  {id: 'PMO-0261', nombre: 'Modernización de cajas', etapa: 'Cartera Activa', salud: 'Al día', pais: 'Chile', unidad: 'Groceries', lider: 'Camila Rojas', aprobada: 2400000, gastado: 1680000, comprometido: 320000, avance: 72, esperado: 70, implementacion: 45, beneficios: 4200000},
  {id: 'PMO-0262', nombre: 'Plataforma de última milla', etapa: 'Cartera Activa', salud: 'En riesgo', pais: 'Argentina', unidad: 'Digital Factory', lider: 'Martín López', aprobada: 1950000, gastado: 1170000, comprometido: 250000, avance: 48, esperado: 65, implementacion: 10, beneficios: 3600000},
  {id: 'PMO-0263', nombre: 'Analítica de inventario', etapa: 'Implementados', salud: 'En riesgo', pais: 'Perú', unidad: 'Groceries', lider: 'Valeria Torres', aprobada: 950000, gastado: 910000, comprometido: 0, avance: 100, esperado: 100, implementacion: 100, beneficios: 2200000},
  {id: 'PMO-0264', nombre: 'Migración de servicios cloud', etapa: 'Cartera Activa', salud: 'Atrasado', pais: 'Chile', unidad: 'Corporación', lider: 'Diego Fuentes', aprobada: 3500000, gastado: 2800000, comprometido: 400000, avance: 61, esperado: 85, implementacion: 20, beneficios: 5800000},
  {id: 'PMO-0265', nombre: 'Experiencia omnicanal', etapa: 'Cartera Activa', salud: 'Al día', pais: 'Argentina', unidad: 'Digital Factory', lider: 'Lucía Pérez', aprobada: 1650000, gastado: 0, comprometido: 0, avance: 43, esperado: 42, implementacion: 0, beneficios: 2900000},
  {id: 'PMO-0266', nombre: 'Automatización de conciliaciones', etapa: 'Implementados', salud: 'Completado', pais: 'Perú', unidad: 'Finanzas', lider: 'Andrés Silva', aprobada: 750000, gastado: 710000, comprometido: 0, avance: 100, esperado: 100, implementacion: 100, beneficios: 1500000},
  {id: 'PMO-0267', nombre: 'Inteligencia de demanda regional', etapa: 'Planificación', salud: 'Al día', pais: 'Chile', unidad: 'Groceries', lider: 'Camila Rojas', aprobada: 680000, gastado: 0, comprometido: 0, avance: 0, esperado: 0, implementacion: 0, beneficios: 1800000},
  {id: 'PMO-0268', nombre: 'Integración de canales de atención', etapa: 'Planificación', salud: 'Al día', pais: 'Argentina', unidad: 'Digital Factory', lider: 'Lucía Pérez', aprobada: 920000, gastado: 0, comprometido: 0, avance: 0, esperado: 0, implementacion: 0, beneficios: 2400000},
]
