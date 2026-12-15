# Propuesta de mejora para bajar la carga cognitiva

Reporte ejercicio en curso: Visión Tecnología y Visión Negocio · Portal Gobierno Financiero · 3 de noviembre de 2026
Fase 2: propuesta. No se modificó el código del portal; los mockups son HTML aparte, en `docs/mockups/`.

## Punto de partida

> "Con el feedback del equipo me quedé con la idea de que está recargado visualmente y podemos alivianarlo mejorando algunas cosas visuales (colores, letras en negrita). Además creo que las reglas asociadas a los rubros podrían estar de más en este primer entregable, no le veo el valor y es un trabajo adicional a desarrollo (regla de 'solo' selección de Nómina y Servicios y el totalizador abajo). Por otro lado, el sticky ya no lo veo tan necesario ahora que incorporamos estas 3 vistas." — líder del proyecto

Objetivo: que en la parte superior se responda "¿cómo vamos vs el plan?" en menos de 5 segundos, con menos colores, menos negrita y cada dato en un solo lugar. Los cambios aplican igual a Visión Tecnología (TC) y a Visión Negocio (NC), que comparten componentes.

## Sistema visual (aplica a TC y NC)

| Tema | Hoy | Propuesta |
|---|---|---|
| Color de acento | Azul en títulos, valores, chips, tarjeta activa y tarjeta de sección en azul sólido | Un solo acento (#0047B0) para lo seleccionado y los enlaces. Las cifras van en el color de texto. |
| Rojo y verde | En toda variación desde ±0,05 %, con chip de fondo y ▲/▼ | Solo si la variación supera un umbral configurable (por defecto ±2 %), en texto y sin chip. Bajo el umbral, en gris. |
| Codificación del desvío | Monto en color + chip en color + barra en color (Principales variaciones) | Un solo código por fila: monto y barra con el mismo color, sin chip. |
| Negrita | En casi toda cifra (102 elementos en el Detalle de TC) | Solo el valor principal de cada bloque y los totales. Rótulos y valores secundarios en peso regular. |
| Rótulos | 10 px en mayúscula (`--text-xxs`) | 12 px en minúscula normal (tipo oración). |
| Nombres | "Var. plan" / "Var. vs plan" / "Desvío"; "Var. últ. fcst" / "Var. vs fcst" / "Vs forecast %" | Uno solo: "Var. vs plan", "Var. %", "Var. vs últ. forecast", "Var. a/a %". |
| Orden de columnas | Cambia entre la tabla por país y el detalle | Real · Plan · Var. vs plan · Var. % · Var. vs últ. forecast · Var. a/a %. |
| Montos | Se parten en dos líneas ("USD 20,4 / M") | En una línea (`white-space: nowrap`), con la unidad pegada al número. |

**Tokens (Fase 3).** Se agregan a `src/shared/styles/tokens.css`, sin estilos sueltos por componente:
- `--umbral-desvio: 2` (porcentaje).
- `--color-desvio-sobre`, `--color-desvio-bajo` y `--color-desvio-neutro`.
- `--text-label: 12px`.
- `--peso-valor: 700` y `--peso-label: 400`.

La regla de color está en `src/pages/reporte-gasto-it-v3/lib/estado.ts`. El cambio es que `estadoSigno` use el umbral, igual que `estadoDe`, que ya existe.

**Atención:** la regla vigente del portal es "+ rojo, − verde, gris solo en 0, en todas las cifras con signo". Aquí se propone el umbral solo para estos dos reportes; Forecast, Reales y Preliminares quedan igual, salvo que se decida extenderlo.

## Cambios priorizados

Esfuerzo: B = bajo (horas), M = medio (1 a 2 días). Impacto en la carga cognitiva: alto, medio o bajo. Todos aplican a TC y NC, salvo que se indique otra cosa.

### Quitar

| # | Cambio | Sección | Resuelve | Esf. | Impacto |
|---|---|---|---|---|---|
| Q1 | Reglas de rubro: la selección restringida (Servicios y Nómina juntos, Amortización sola) y el bloque totalizador "en conjunto". El rubro pasa a un filtro simple de una opción: Todos / Servicios / Nómina / Amortización. | Resumen por rubro | H4 | B | Alto |
| Q2 | Barra fija al bajar (período, rubro y filtros compactos). Se mantiene solo el encabezado de columnas de la tabla del Detalle del gasto (H14). | Encabezado | H3 | B | Alto |
| Q3 | Chips de color con ▲/▼ en todas las variaciones, y el chip "0,00 pp". La variación pasa a texto, con color solo sobre el umbral. | Tarjetas, tablas, variaciones | H1, H11 | B | Alto |
| Q4 | Fila Total de "Cómo vamos por país": repite el KPI de arriba. El Detalle del gasto conserva su total. | Mes a mes | H7 | B | Medio |
| Q5 | Chip duplicado en Principales variaciones: queda el monto y la barra, ambos del mismo color. | Principales variaciones (TC) | H6 | B | Alto |
| Q6 | Párrafo de ayuda bajo las tarjetas de período: pasa a un ícono "¿Cómo leer?" con tooltip. Se acortan los subtítulos de sección. | Tarjetas de período | H11 | B | Bajo |

### Simplificar

| # | Cambio | Sección | Resuelve | Esf. | Impacto |
|---|---|---|---|---|---|
| S1 | Rojo y verde solo sobre el umbral (±2 %, configurable); paleta de un acento y grises. | Todas | H1, H9 | M | Alto |
| S2 | Negrita solo en el valor principal y los totales; rótulos de 12 px en minúscula normal; montos en una línea. | Todas | H5, H13 | B | Alto |
| S3 | Las tres tarjetas de período pasan a un selector segmentado (Real del mes · Acumulado · Proyectado anual). | Tarjetas de período | H2 | M | Alto |
| S4 | Tarjetas por división o bandera (NC): un valor principal y 3 datos (Var. vs plan, Var. a/a, % ingresos), en vez de ~11 cifras. | Mes a mes (NC) | H9 | B | Alto |
| S5 | Detalle del gasto: 7 columnas por defecto. Los montos de último forecast y año anterior y el headcount se agregan desde "Columnas". | Detalle del gasto | H5 | B | Alto |
| S6 | Pestañas del detalle: 5 visibles y el resto en "Más" (Rubro, Servicio, Responsable). | Detalle del gasto | H5, H8 | B | Medio |
| S7 | Filtros secundarios dentro de "Más filtros". A la vista quedan solo el país y el período. | Encabezado | H8 | B | Medio |
| S8 | Un mismo nombre por métrica y el orden común de columnas. Mes a mes abre en tabla en ambas visiones (tarjetas como opción). | Todas | H10 | B | Medio |
| S9 | Gráfico de headcount: eje con 3 o 4 valores, plan como línea punteada visible y escala desde un valor legible. | Detalle del gasto (NC) | H12 | B | Bajo |
| S10 | Nombres completos en Principales variaciones (dos líneas si hace falta, sin cortar). | Principales variaciones (TC) | H6 | B | Medio |

### Reordenar

| # | Cambio | Sección | Resuelve | Esf. | Impacto |
|---|---|---|---|---|---|
| R1 | Punto de entrada único: una franja de 4 KPIs para el período elegido (Real, Var. vs plan, Var. vs último forecast y Var. vs año anterior). El primero es el principal y lleva el "% de los ingresos". | Arriba | H2 | M | Alto |
| R2 | El rubro pasa a ser una fila de filtro (chips con su monto) bajo los KPIs, antes de las vistas. | Resumen por rubro | H4, H7 | B | Medio |
| R3 | Columnas en el orden común en la tabla por país y en el detalle. | Mes a mes, Detalle | H10 | B | Medio |

### Orden sugerido para la Fase 3

1. **Pedido directo de la líder, esfuerzo bajo:** Q1, Q2, Q3, Q5 y S2.
2. **Color con umbral y tokens:** S1, S8 y R3.
3. **Estructura:** S3 y R1 (selector de período y franja de KPIs), S4, S5 y S6 (tarjetas y detalle más livianos).
4. **Detalles:** Q4, Q6, S7, S9 y S10.

## Qué código se retira o se desactiva (Q1 y Q2)

Propuesta: un flag por comportamiento en `src/pages/reporte-gasto-it-v3/lib/flags.ts` (`REGLAS_RUBRO = false`, `BARRA_FIJA = false`), para desactivar sin borrar en el primer entregable. Si después se confirma que no vuelven, se elimina el código.

| Archivo | Qué hay hoy | Con el flag apagado |
|---|---|---|
| `lib/medida.ts:117` (`alternarRubro`) | Servicios y Nómina combinables, Amortización exclusiva | Selección de una opción (o Todos). `enGrupos` queda igual: es la que filtra los datos. |
| `components/ejecutiva/rubro-tiles.tsx:19` y `:64-78` | Usa la regla y muestra el bloque "en conjunto" | Chips de una opción, sin bloque totalizador ni texto que explique la regla. |
| `components/encabezado/periodo-compacto.tsx` (`PeriodoCompacto`, `RubroCompacto`) | Versión compacta en la barra fija | No se renderizan. |
| `components/encabezado/filtros-compacto.tsx` | Filtros en la barra fija | No se renderiza. Los filtros quedan en "Más filtros", arriba. |
| `components/encabezado/barra-seleccion.tsx:24` | `sticky top-0` con el contenido compacto | Barra normal, no fija, con país, período y moneda. |
| `lib/use-avisar-visible.ts`, IntersectionObserver de `periodo-cards.tsx`, `marcarPeriodoVisible` y `marcarRubroVisible` en `lib/contexto.ts` | Detectan cuándo mostrar lo compacto | Sin uso: se pueden retirar. |
| `components/detalle/pivot-tabla.tsx:39` | Encabezado de columnas fijo en la tabla del detalle | **Se mantiene:** en una tabla larga con scroll propio sirve para no perder el nombre de cada columna. |

**Sin efecto en otras pantallas:** estos archivos solo los usa el Reporte ejercicio en curso (`/reporte-ejercicio-curso`). Forecast, Reales, Preliminares y los reportes de planificación no los importan.

## Antes y después

Los mockups son estáticos, con los datos actuales del prototipo. Las imágenes están en `docs/capturas/propuesta/`:

1. **Visión Tecnología · parte superior y Mes a mes:** `vision-tecnologia-antes.png` → `vision-tecnologia-despues.png`.
2. **Visión Negocio · parte superior y Mes a mes (Chile, por división):** `vision-negocio-antes.png` → `vision-negocio-despues.png`.
3. **Principales variaciones (TC):** `variaciones-antes.png` → `variaciones-despues.png`.
4. **Detalle del gasto (TC; aplica igual a NC):** `detalle-antes.png` → `detalle-despues.png`.

## Resultado esperado

Antes = medido en el portal (1440 × 900). Después = contado en los mockups.

| Indicador | Antes | Después |
|---|---|---|
| Cifras en la zona de resumen de TC (antes de la primera tabla) | 56 | 22 |
| Cifras en el primer pantallazo de NC | 56 | 35 (pantalla completa del mockup) |
| Cifras en rojo o verde, primer pantallazo TC / NC | 35 / 35 | 6 / 5 |
| Elementos en negrita, primer pantallazo TC / NC | 34 / 32 | 10 / 16 |
| Principales variaciones: cifras de color | 45 de 51 | 11 (solo las que superan ±2 %) |
| Detalle del gasto TC: columnas / negritas | 13 / 102 | 7 / 7 (solo la fila total) |
| Alto fijo al bajar (TC / NC) | 187 / 143 px | 0 (solo el encabezado de la tabla del detalle) |
| Controles visibles antes de leer (TC) | ~36 | ~20 |
| Datos repetidos en la misma pantalla | Total de la tabla = tarjeta "Real del mes"; período y rubro en la barra fija | Ninguno |

**¿Cómo vamos vs el plan?** En los mockups lo responden el primer KPI y el de su derecha ("Real USD 20,4 M · Var. vs plan +USD 265 K · +1,3 %"), sin bajar ni comparar tarjetas.

## Decisiones para aprobar antes de la Fase 3

1. Regla de color con umbral de ±2 % solo en estos dos reportes (propuesto) o en todo el portal.
2. Rubros: filtro de una opción, como en el mockup, o quitar el resumen por rubro.
3. Período: selector segmentado con franja de 4 KPIs, en vez de las tres tarjetas.
4. Detalle del gasto: 7 columnas por defecto y el resto desde "Columnas".
5. Mes a mes de Visión Negocio: que abra en tabla, como Tecnología, o mantener tarjetas (ya livianas).
