# Evaluación heurística de carga cognitiva

Reporte ejercicio en curso: Visión Tecnología y Visión Negocio · Portal Gobierno Financiero · 3 de noviembre de 2026
Fase 1: solo diagnóstico. No se modificó código.

## Alcance

| Clave | Pantalla | Ruta | Componente raíz |
|---|---|---|---|
| **TC** | Visión Tecnología · ejercicio en curso | `/reporte-ejercicio-curso?vista=corporativo` | `src/pages/reporte-gasto-it-v3/reporte-gasto-it-v3-page.tsx` |
| **NC** | Visión Negocio · ejercicio en curso | `/reporte-ejercicio-curso?vista=negocio` | mismo archivo (la visión cambia por URL) |

- **Secciones de cada pantalla:** encabezado (país, moneda, año, Configuraciones, Filtros), tarjetas de período, Resumen por rubro, selector de las vistas y la vista elegida.
- **Vistas en TC (3):** Mes a mes, Principales variaciones y Detalle del gasto.
- **Vistas en NC (2):** Mes a mes y Detalle del gasto. NC no tiene Principales variaciones.

## Resumen ejecutivo

1. Ambas pantallas muestran 56 cifras en el primer pantallazo (1440 × 900), repartidas en tres tarjetas de período del mismo peso. No hay un número único que responda "¿cómo vamos vs el plan?".
2. El rojo y el verde se aplican desde ±0,05 %, con chip de fondo y ▲/▼: 35 cifras de color en el primer pantallazo y 45 de 51 en Principales variaciones. El color ya no señala lo relevante.
3. La negrita está en casi toda cifra: 102 elementos en el Detalle del gasto de TC y 86 en el de NC. Nada destaca.
4. Al bajar, la barra fija crece hasta 187 px en TC (143 px en NC) y repite el período y el rubro. Con las 3 vistas, ya no es necesaria.
5. Las reglas de rubro (Servicios + Nómina juntos, Amortización sola, totalizador "en conjunto") obligan a entender una regla antes de leer, y no tienen respaldo en el uso.

## Cómo se midió

- **Capturas de página completa** en 1440 px y 1280 px, en el estado por defecto (vista Mes a mes): `docs/capturas/antes/tecnologia-en-curso-1440.png` / `-1280.png` y `negocio-en-curso-1440.png` / `-1280.png`.
  - Las otras vistas se capturaron en el navegador: `docs/capturas/antes/recortes/`.
  - Visión Negocio abre con Chile seleccionado, que es el país del usuario de ejemplo.
- **Conteos:** cada pantalla se carga en un iframe de 1440 × 900 (y 1280 × 800) en el mismo origen, y se recorren los textos visibles del área de contenido.
  - "Cifras": grupos de dígitos, incluidos años.
  - "Negritas": elementos con peso ≥ 600.
  - Rojo y verde: los tokens `--destructive` (#B42318) y `--success` (#067647).
- **Vistas:** se midió cada vista completa, no solo lo visible.

| Primer pantallazo 1440 × 900 | TC | NC |
|---|---|---|
| Textos visibles | 133 | 130 |
| Cifras visibles | 56 | 56 |
| Cifras en rojo / verde | 29 / 6 | 31 / 4 |
| Colores de texto distintos | 11 | 10 |
| Colores de fondo distintos | 10 | 10 |
| Elementos en negrita | 34 | 32 |
| Textos < 12 px | 21 | 21 |
| Alto de la barra fija al bajar | 187 px (21 %) | 143 px (16 %) |
| Controles antes de la primera tabla | ~36 | ~26 |

| Vista completa | Cifras | Rojo / verde | Negritas | Textos < 12 px | Controles |
|---|---|---|---|---|---|
| TC · Mes a mes | 49 | 13 / 6 | 52 | 2 | 9 |
| TC · Principales variaciones | 51 | 30 / 15 | 55 | 21 | 6 |
| TC · Detalle del gasto | 60 | 23 / 12 | 102 | 15 | 16 |
| NC · Mes a mes (tarjetas por división) | 37 | 28 / 5 | 23 | 12 | 7 |
| NC · Detalle del gasto (tabla, evolutivo y headcount) | 54 | 23 / 6 | 86 | 27 | 13 |

En 1280 × 800, TC muestra 53 cifras y NC 56, con proporciones similares.

## Reconocimiento (Fase 0)

**Estilos.** Los tokens están en `src/shared/styles/tokens.css`: Montserrat y `--text-xxs: 10px` para los rótulos de tarjetas. La regla de color está en `src/pages/reporte-gasto-it-v3/lib/estado.ts`:
- `estadoSigno` colorea desde ±0,05.
- La tolerancia de 2 % (`TOLERANCIA_DEFAULT`) existe, pero no se usa para colorear.

**Reglas de rubros:**
- La selección "Servicios y Nómina juntos, Amortización sola" es `alternarRubro` en `lib/medida.ts:117`. La usan `components/ejecutiva/rubro-tiles.tsx:19` y `components/encabezado/periodo-compacto.tsx:58`.
- El totalizador "en conjunto" está en `components/ejecutiva/rubro-tiles.tsx:64-78`.
- El filtro de datos por rubro es `enGrupos` en `reporte-gasto-it-v3-page.tsx:47`. Es la función base, no una regla extra.

**Elementos sticky:**
- Barra fija en `components/encabezado/barra-seleccion.tsx:24`: países, moneda y, al bajar, período compacto, rubro compacto y filtros. Se activa con `lib/use-avisar-visible.ts` y el IntersectionObserver de `components/ejecutiva/periodo-cards.tsx`.
- Encabezado de la tabla del detalle en `components/detalle/pivot-tabla.tsx:39`.

**Las 3 vistas:** las tarjetas de sección de `components/ejecutiva/vista-ejecutiva.tsx`. Cada una vive en su propio componente:
- Mes a mes: `paises-vista.tsx`.
- Principales variaciones: `top-desvios.tsx`.
- Detalle del gasto: `detalle/detalle-seccion.tsx`.

## Puntaje por heurística

0 = sin problema · 4 = problema grave que bloquea la lectura.

| # | Heurística | TC | NC | Principal hallazgo |
|---|---|---|---|---|
| 1 | Carga extrínseca | 2 | 2 | Párrafos de ayuda, chip "0,00 pp", contadores de líneas (H11) |
| 2 | Redundancia | 3 | 3 | Período y rubro repetidos en la barra fija; total repetido en la tabla y en el detalle (H7) |
| 3 | Jerarquía visual | 3 | 3 | Tres tarjetas de igual peso; negrita en casi toda cifra (H2, H5) |
| 4 | Uso del color | 3 | 3 | Rojo/verde desde ±0,05 % y triple codificación en variaciones (H1, H6) |
| 5 | Densidad y agrupación | 3 | 3 | ~11 cifras por tarjeta; 13 columnas en el detalle (H2, H5, H9) |
| 6 | Cantidad de decisiones (Hick) | 3 | 2 | ~36 controles en TC antes de leer (H8) |
| 7 | Consistencia | 3 | 3 | La misma métrica con 3 nombres; TC abre en tabla y NC en tarjetas (H10) |
| 8 | Valor de los datos | 1 | 2 | "0,00 pp"; gráfico de headcount sin escala (H12) |
| 9 | Elementos fijos (sticky) | 3 | 2 | Barra de 187 px / 143 px que repite período y rubro (H3) |
| 10 | Tipografía y legibilidad | 2 | 2 | Rótulos de 10 px en mayúscula; monto partido en dos líneas (H13) |
| | **Total (máx. 40)** | **26** | **25** | |

## Top 5 de problemas que más carga generan

1. **Rojo y verde en casi todas las cifras, sin umbral.** Son 35 en el primer pantallazo y 45 de 51 en Principales variaciones, donde además cada fila repite el color en el monto, el chip y la barra.
2. **No hay punto de entrada.** Las tres tarjetas de período tienen el mismo peso y unas 11 cifras cada una, y el monto principal se parte en dos líneas.
3. **Negrita en casi toda cifra**, sobre todo en el Detalle del gasto (102 en TC y 86 en NC), junto con 13 columnas que obligan a hacer scroll horizontal.
4. **La barra fija crece hasta 187 px** (27 % de la pantalla, sumando la barra superior) y repite el período y el rubro. Con las 3 vistas no aporta orientación.
5. **Las reglas y el totalizador de rubros**: una regla que hay que entender antes de leer, controles duplicados en la barra fija y trabajo extra de desarrollo.

## Hallazgos, de mayor a menor gravedad

| # | Pantalla · sección | Componente | Heurística | Pts | Evidencia | Impacto en el usuario |
|---|---|---|---|---|---|---|
| H1 | TC/NC · todas las secciones | `lib/estado.ts:14` (`estadoSigno`), `components/base/estado-chip.tsx` | 4 Color | 3 | Toda variación ≥ ±0,05 % se pinta en rojo o verde, con chip de fondo y ▲/▼. Son 35 cifras de color en el primer pantallazo de TC y 45 de 51 en Principales variaciones. La tolerancia de 2 % existe, pero no se usa para colorear. Recorte: `tec-curso-tarjetas-periodo.png` | Todo parece alerta: un +0,1 % se ve igual de urgente que un +10 %, y lo relevante no destaca. |
| H2 | TC/NC · tarjetas de período | `components/ejecutiva/periodo-cards.tsx`, `components/base/resumen-filas.tsx`, `components/base/tarjeta-seleccion.tsx` | 5 Densidad · 3 Jerarquía | 3 | 3 tarjetas de igual peso. Cada una tiene monto, % ingresos, chip pp y 3 filas de variación (base + monto + chip), unas 11 cifras por tarjeta. A 1440 px, el monto se parte en dos líneas ("USD 20,4 / M"). | No hay un único número que responda "¿cómo vamos vs el plan?"; hay que comparar tres tarjetas. |
| H3 | TC/NC · barra fija | `components/encabezado/barra-seleccion.tsx:24`, `periodo-compacto.tsx`, `filtros-compacto.tsx` | 9 Sticky · 2 Redundancia | 3 | Al bajar, la barra pasa de 61 a 187 px en TC (143 px en NC), con 16 controles: países, moneda, período compacto, rubro compacto y la línea de filtros. Con la barra superior, ocupa el 27 % del alto. Recorte: `tec-curso-barra-fija.png` | Menos espacio para el contenido y cifras duplicadas. Con las 3 vistas, el usuario ya sabe dónde está. |
| H4 | TC/NC · Resumen por rubro | `components/ejecutiva/rubro-tiles.tsx:19` y `:64-78`, `lib/medida.ts:117` | 6 Decisiones · 1 Extrínseca | 3 | La regla de selección (Servicios y Nómina combinables, Amortización exclusiva) se repite en la barra fija. El bloque totalizador "en conjunto" aparece al elegir dos rubros. El subtítulo explica la regla. Recorte: `tec-curso-rubros.png` | El usuario tiene que entender una regla antes de leer. Para la líder del proyecto no aporta valor y es trabajo adicional de desarrollo. |
| H5 | TC/NC · Detalle del gasto | `components/detalle/pivot-tabla.tsx`, `lib/vistas.ts` | 3 Jerarquía · 5 Densidad | 3 | Toda cifra en negrita (102 en TC y 86 en NC), con ▲/▼ en cada variación. Son 13 columnas por defecto (plan, real, desvío, %, último forecast, vs forecast %, año anterior, variación % y 4 de headcount), con scroll horizontal: a 1440 px, "HC plan" ya queda cortado. Hay 8 pestañas de dimensión. Recortes: `tec-curso-detalle.png`, `neg-curso-detalle-tabla.png` | Una tabla de análisis que no deja escanear: todo pesa igual y las últimas columnas no se ven. |
| H6 | TC · Principales variaciones | `components/ejecutiva/top-desvios.tsx`, `components/base/barra-desvio.tsx` | 4 Color · 1 Extrínseca | 3 | Cada fila codifica el desvío tres veces: monto en color, chip de color con ▲/▼ y barra de color. Los nombres se cortan ("Infraestructura y C…", "6103020 · Servicios…"). Recorte: `tec-curso-variaciones.png` | Triple estímulo por fila y nombres que hay que adivinar. |
| H7 | TC/NC · redundancias | `components/ejecutiva/tabla-alcance.tsx`, `periodo-compacto.tsx`, `detalle/pivot-tabla.tsx` | 2 Redundancia | 3 | La fila Total de "Cómo vamos por país" (USD 20,4 M · +USD 265 K · +1,3 %) repite la tarjeta "Real del mes". La pestaña País del Detalle repite la tabla de Mes a mes (real, plan y variación por país). El período y el rubro se repiten en la barra fija. Recorte: `tec-curso-tabla-pais.png` | El mismo dato aparece dos o tres veces y el usuario duda de si es otro. |
| H8 | TC/NC · cantidad de controles | `reporte-gasto-it-v3-page.tsx`, `barra-seleccion.tsx`, `vista-ejecutiva.tsx`, `paises-vista.tsx` | 6 Decisiones | 3 | Antes de la primera tabla de TC hay ~36 controles: 6 países, 3 monedas, año, Configuraciones, Filtros (7 dimensiones), 3 períodos, 3 rubros, 3 vistas, 3 niveles, tabla o tarjetas y puntos o barras. En NC son ~26. | Muchas decisiones antes de leer. |
| H9 | NC · Mes a mes (tarjetas por división) | `components/ejecutiva/tarjeta-alcance.tsx`, `resumen-filas.tsx` | 5 Densidad · 4 Color | 3 | Cada tarjeta repite el formato de las de período: unas 11 cifras y 4 chips de color. Son 28 cifras en rojo de 37. Recorte: `neg-curso-tarjetas-division.png` | Mucho dato por división para una vista que debería ser rápida. |
| H10 | TC/NC · consistencia interna | `resumen-filas.tsx`, `tabla-alcance.tsx`, `lib/pivot.ts` | 7 Consistencia | 3 | La misma métrica tiene tres nombres: "Var. plan" (tarjetas), "Var. vs plan" (tabla por país) y "Desvío" (detalle). Lo mismo pasa con "Var. últ. fcst", "Var. vs fcst" y "Vs forecast %". Mes a mes abre en tabla en TC y en tarjetas en NC. | El usuario tiene que confirmar si son el mismo dato al pasar de una vista a otra o de una visión a otra. |
| H11 | TC/NC · ayudas y datos sin valor | `periodo-cards.tsx:44-45`, subtítulos de `Seccion`, `base/estado-chip.tsx` (`PpChip`) | 1 Extrínseca · 8 Valor | 2 | Párrafo de dos líneas bajo las tarjetas de período y subtítulos largos en cada sección. El chip "0,00 pp" se muestra aunque no haya cambio, y hay contadores "129 líneas" en los rubros. | Texto y chips que se leen una vez y después solo ocupan espacio. |
| H12 | NC · Detalle del gasto, headcount | `components/base/evolutivo-mensual.tsx` (`HeadcountMensual`) | 8 Valor · 10 Legibilidad | 2 | El eje Y tiene un solo valor ("585"), la línea de plan casi no se distingue de la real y la escala no parte en un valor legible. Recorte: `neg-curso-headcount.png` | El gráfico no permite leer cuántas personas hay ni la diferencia contra el plan. |
| H13 | TC/NC · rótulos y montos | `components/base/tarjeta-seleccion.tsx`, `rubro-tiles.tsx` (`text-xxs` = 10 px en mayúscula) | 10 Tipografía | 2 | 21 textos < 12 px en el primer pantallazo, entre ellos "REAL DEL MES", "SERVICIOS", etc. Los montos se parten en dos líneas. Los números usan `tabular-nums` y están alineados a la derecha (bien). | Cuesta leer los rótulos y los montos partidos. |
| H14 | TC/NC · encabezado fijo del detalle | `components/detalle/pivot-tabla.tsx:39` | 9 Sticky | 0 | El encabezado de columnas queda fijo dentro de la tabla, que tiene scroll propio (máx. 560 px). | Útil en tablas largas: conviene mantenerlo. |

## Hipótesis de la versión anterior

Las hipótesis ("bloque azul con tarjetas por país de ~11 métricas", "Total Real = Total Cencosud", "rubros en 0 y Servicios 100 %", "badge PAÍS DESTINO", "10 pestañas", "Forecast base sin ajuste") **no corresponden a estas pantallas**. Describen los reportes Negocio y Tecnología del **ejercicio en planificación** (`/reporte-plan`), donde se verificaron y se confirman.

En Visión Tecnología y Visión Negocio del ejercicio en curso se **descartan**: no hay bloque azul de países, franja de KPIs, rubros en 0, badge ni 10 pestañas. Sus problemas son los de la tabla anterior.

Los recortes de esos reportes quedan en `docs/capturas/antes/recortes/` (`neg-plan-*`, `tec-plan-*`) como referencia, fuera del alcance de esta propuesta.
