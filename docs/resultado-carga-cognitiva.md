# Resultado de la implementación

Reporte ejercicio en curso: Visión Tecnología y Visión Negocio · Portal Gobierno Financiero · 3 de noviembre de 2026
Fase 3, en la rama `feature/reduccion-carga-cognitiva` (sin commit).

## Decisiones aplicadas

Se aplicaron las cinco opciones propuestas:
1. Umbral de color de ±2 %, solo en estos dos reportes.
2. Rubro como filtro de una opción.
3. Selector de período con franja de 4 KPIs.
4. Detalle con 7 columnas por defecto.
5. Mes a mes abre en tabla en ambas visiones.

## Cambios implementados

| # | Cambio | Dónde |
|---|---|---|
| Q1 | Sin reglas de rubro ni totalizador: el rubro es un filtro de una opción (Todos / Servicios / Nómina / Amortización) con su monto. El código anterior queda tras el flag `REGLAS_RUBRO = false`. | `lib/flags.ts`, `components/ejecutiva/rubro-filtro.tsx` (nuevo), `rubro-tiles.tsx` |
| Q2 | Sin barra fija al bajar. Se mantiene el encabezado fijo de la tabla del detalle y la barra fija de los reportes de Seguimiento. Flag `BARRA_FIJA = false`. | `lib/flags.ts`, `components/encabezado/barra-seleccion.tsx` |
| Q3 · S1 | Variaciones en texto, sin chip ni ▲/▼. Rojo o verde solo sobre ±2 %; bajo el umbral, gris. También en los puntos del gráfico mensual y en la etiqueta del evolutivo. | `lib/umbral.ts` (nuevo), `components/base/variacion.tsx` (nuevo), `linea-mensual.tsx`, `evolutivo-tag.tsx`, `barra-desvio.tsx` |
| S3 · R1 | Las tres tarjetas de período pasan a un selector segmentado y una franja de 4 KPIs: Real (principal, con % de ingresos), Var. vs plan, Var. vs último forecast y Var. vs año anterior. | `components/ejecutiva/periodo-cards.tsx` |
| Q6 | El párrafo de ayuda pasa a un ícono ⓘ con tooltip. | `periodo-cards.tsx` |
| Q4 · R3 · S8 | "Cómo vamos por país":<br>• sin fila Total (el total está en los KPIs);<br>• columnas en el orden común;<br>• cifras en peso regular;<br>• ambas visiones abren en tabla. | `components/ejecutiva/tabla-alcance.tsx`, `paises-vista.tsx` |
| S4 | Tarjetas por país, división o bandera: 1 valor principal y 3 datos (Var. vs plan, Var. vs año anterior, % ingresos). | `components/ejecutiva/tarjeta-alcance.tsx` |
| Q5 · S10 | Principales variaciones:<br>• un solo código de color por fila (monto y barra, sin chip);<br>• nombres completos;<br>• rótulos en peso regular. | `components/ejecutiva/top-desvios.tsx`, `components/base/barra-desvio.tsx` |
| S5 · S6 · S8 | Detalle del gasto:<br>• 7 columnas por defecto (Real · Plan · Var. vs plan · Var. % · Var. vs últ. forecast · Var. a/a %); el resto se agrega con "Columnas";<br>• 5 pestañas visibles y el resto en "Más";<br>• nombres unificados;<br>• cifras en peso regular. | `lib/vistas.ts`, `lib/pivot.ts`, `components/detalle/barra-detalle.tsx` (nuevo), `detalle-seccion.tsx`, `pivot-tabla.tsx` |
| S9 | Gráfico de headcount:<br>• 4 marcas en el eje;<br>• escala desde un mínimo legible en puntos y desde 0 en barras;<br>• plan en línea punteada. | `components/base/evolutivo-mensual.tsx` |
| S2 · S7 | Rótulos de 12 px en minúscula normal, negrita solo en el valor principal y los totales, montos en una línea, "Filtros" pasa a "Más filtros". Las tarjetas de las vistas pasan al estilo suave (variante nueva de `OptionCards`). | `shared/ui/option-cards.tsx`, `filtros-globales.tsx`, `vista-ejecutiva.tsx` |
| Tokens | Se agregan `--text-label`, `--font-weight-valor`, `--font-weight-label` y `--color-desvio-sobre/bajo/neutro`. El umbral está en `UMBRAL_DESVIO` (`lib/umbral.ts`). | `src/shared/styles/tokens.css` |
| Memoria | La clave de sesión pasa a `v2` para no restaurar columnas o rubros con el formato anterior. | `lib/memoria.ts` |

**Sin cambios en cálculos ni datos.** Las funciones `medir`, `pesoVenta`, `enGrupos` y las métricas siguen iguales. Solo se retiraron las reglas de rubro, con un flag y sin borrar el código.

**Fuera de alcance (sin cambios):** los reportes de Seguimiento del forecast y de preliminares, que comparten módulo, conservan su regla de color por signo, sus chips y su barra fija. Forecast, Reales, Preliminares y los reportes de planificación no se tocaron.

## Antes y después

Medición en un iframe de 1440 × 900, con el mismo método de la evaluación. "Color" = fragmentos de texto en rojo o verde. Capturas en `docs/capturas/antes/` y `docs/capturas/despues/`.

### Primer pantallazo

| Indicador | TC antes | TC después | NC antes | NC después |
|---|---|---|---|---|
| Cifras visibles | 56 | 37 | 56 | 37 |
| Cifras en rojo o verde | 35 | 6 | 35 | 5 |
| Elementos en negrita | 34 | 18 | 32 | 17 |
| Textos < 12 px | 21 | 0 | 21 | 0 |
| Colores de texto distintos | 11 | 10 | 10 | 8 |
| Colores de fondo distintos | 10 | 7 | 10 | 7 |
| Alto de la barra fija al bajar | 187 px | 0 | 143 px | 0 |

En 1280 × 800, Visión Tecnología pasa de 53 a 19 cifras en el primer pantallazo.

### Vistas completas

| Vista | Cifras | Color | Negritas | Columnas |
|---|---|---|---|---|
| TC · Mes a mes | 49 → 38 | 19 → 5 | 52 → 8 | 7 (sin fila Total) |
| TC · Principales variaciones | 51 → 52 | 45 → 33 fragmentos; 11 de 15 variaciones con color (antes, 15 de 15 con chip) | 55 → 5 | — |
| TC · Detalle del gasto | 60 → 32 | 35 → 10 | 102 → 1 | 13 → 7 |
| NC · Mes a mes | 37 → 19 | 33 → 2 | 23 → 5 | tarjetas → tabla |
| NC · Detalle del gasto | 54 → 60 | 29 → 9 | 86 → 5 | 13 → 7 |

**Notas sobre las vistas:**
- En Detalle de NC suben las cifras porque el gráfico de headcount ahora tiene 4 marcas en el eje (antes, una).
- En Principales variaciones las cifras no bajan: el cambio está en el color y la negrita.

**Criterios de éxito:**
- **Menos colores, negrita y elementos por pantalla:** sí; ver las tablas.
- **Ningún dato duplicado en la misma pantalla:**
  - sin fila Total que repita los KPIs;
  - sin período ni rubro repetidos en una barra fija;
  - la pestaña País del detalle y la tabla de Mes a mes ya no se ven al mismo tiempo (son vistas distintas).
- **"¿Cómo vamos vs el plan?" en menos de 5 segundos:** el primer KPI y el de su derecha lo responden ("USD 20,4 M · Var. vs plan +USD 265 K · +1,3 %", en gris porque está dentro de ±2 %).

## Verificación

- `tsc -b` y `oxlint`: sin errores ni advertencias.
- Consola del navegador: sin errores en ninguna de las dos visiones ni en sus vistas.
- **Funciona:**
  - moneda: Destino USD, Destino ML (y la vista regional con todos los países) y Origen ML;
  - filtro de rubro: un rubro y "Todos";
  - período: los tres;
  - las 3 vistas;
  - "Ordenar por" y "Desvío contra";
  - "Más" del detalle (cambia la dimensión);
  - "Columnas" (drawer compartido; se probó agregando "HC real").
- **No probado:** "Descargar", porque genera una descarga. Su código no cambió y usa las mismas columnas visibles.
