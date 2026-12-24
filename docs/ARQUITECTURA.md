# Arquitectura de TechUso

Sitio estático en React + Vite. No hay backend: todos los datos están en archivos `.ts` dentro de `src/data` y se compilan junto con el código.

## Carpetas de `src/`

| Carpeta | Qué contiene |
| --- | --- |
| `data/` | El "contenido": guías, modelos, comparativas y posts, como arreglos de objetos TypeScript. |
| `types/` | La forma de esos datos (`Guide`, `RecommendedModel`, `Comparison`…). |
| `pages/` | Una vista por ruta (`GuidePage`, `ModelComparePage`…). Leen la URL, buscan el dato y arman la pantalla. |
| `features/` | Bloques grandes de cada dominio (`guides/`, `models/`, `compare/`, `home/sections/`). |
| `components/` | Piezas reutilizables: `layout/` (Navbar, Footer, ScrollManager, Preloader) y `ui/` (cards, botones, títulos). |
| `hooks/` | Lógica de React reutilizable (`useDocumentTitle`, `useMediaQuery`…). |
| `lib/` | Funciones puras sin React (`formatClp`, `specValue`, `keepScroll`…). |
| `config/` | Nombre del sitio y links del menú. |
| `assets/` | Imágenes importadas desde el código. Las fotos de modelos están en `public/models/`. |

## Cómo viaja un dato hasta la pantalla

```
data/guideCards.ts ─┐
data/guides.ts ─────┼─► GUIDES (guía completa) ─► data/models.ts: MODELS (índice de modelos)
data/guideModels.ts ┘                                   │
                                                        ▼
                         pages/*Page.tsx  ─► features/*  ─► components/ui/*  ─► pantalla
```

1. **`data/guideCards.ts`**: datos livianos de cada guía (slug, nombre, ícono, resumen). Es lo único que carga la home.
2. **`data/guideModels.ts`**: `GUIDE_MODELS`, los modelos recomendados por guía. La función `model()` completa `image` y `credit`.
3. **`data/guides.ts`**: `GUIDES` une card + contenido + modelos en un objeto `Guide`. `findGuide(slug)` busca una.
4. **`data/models.ts`**: `buildIndex()` recorre las guías y crea `MODELS`, una lista de modelos únicos (cada uno sabe a qué guía pertenece). `findModel(id)` busca uno.
5. Una **página** toma el slug o id de la URL, llama a `findGuide` o `findModel` y pasa el resultado por props a los componentes.

## Rutas

Definidas en `App.tsx` con `react-router`. La home va en el bundle principal; el resto se carga con `lazy()` al visitarlas.

| URL | Página | Qué lee de la URL |
| --- | --- | --- |
| `/` | `HomePage` | nada |
| `/guias/:slug` | `GuidePage` | `slug` → `findGuide` |
| `/comparar` y `/comparar/:slug` | `ComparePage` | `slug` → `findComparison` |
| `/consejos` | `TipsPage` | nada |
| `/recomendador?tipo&uso&presupuesto&prioridad` | `RecommenderPage` | respuestas → `validAnswers` |
| `/modelos/:id` | `ModelPage` | `id` → `findModel` |
| `/comparar-modelos?ids=a,b,c` | `ModelComparePage` | `ids` → `parseIds` |
| `*` | `NotFoundPage` | — |

`components/layout/ScrollManager.tsx` hace dos cosas:
- Convierte los `<a href="/...">` internos en navegación del router, sin recargar la página.
- Maneja el scroll: con `#hash` baja a la sección, con atrás/adelante restaura la posición y en los demás casos sube arriba. Si la navegación lleva `KEEP_SCROLL_STATE` (`lib/keepScroll.ts`), no mueve el scroll.

## Cómo guarda el comparador su estado en la URL

En `/comparar-modelos` la selección **no se guarda en `useState`**: vive en el parámetro `?ids=`.

- **Leer:** `ModelComparePage` lee `searchParams.get('ids')` y `parseIds()` lo separa por comas, quita duplicados, descarta ids que no existen (`findModel`) y corta en `MAX_COMPARE` (3). Si la lista limpia no coincide con la URL, un `useEffect` reescribe la URL.
- **Escribir:** `setIds(next)` llama a `setSearchParams({ ids: next.join(',') }, { replace: true, state: KEEP_SCROLL_STATE })`.
  - `replace: true`: agregar o quitar un modelo no llena el historial de "atrás".
  - `KEEP_SCROLL_STATE`: el `ScrollManager` no sube la página al cambiar la URL.
- **Por qué sirve:** al recargar no se pierde nada, el link se puede compartir (botón "Copiar enlace", que copia `compareUrl(ids)`) y cualquier página puede abrir el comparador ya armado con `compareUrl(ids)`.
- **"Mejor":** `CompareTable` marca la mejor celda (`bestIndexes`; precio por punto medio del rango en `cheapestIndexes`). Si los modelos son de guías distintas, no marca ninguna y muestra un aviso.

La guía usa el mismo patrón para su selección previa: `?comparar=a,b` en `RecommendedModels`.

## Recomendador (`/recomendador`)

El CTA del hero ("Encuentra tu equipo") lleva aquí. Es un asistente que hace una pregunta por pantalla.

- **Lógica:** `lib/recommend.ts`, con funciones puras que reciben `MODELS` por parámetro y no tienen React.
  - `useOptions`, `budgetOptions` y `priorityOptions` adaptan las opciones al tipo de equipo. Si una pregunta queda con una sola opción, se responde sola; pasa con la prioridad en monitor.
  - `validAnswers` valida las respuestas de la URL en orden y se detiene en la primera que falte o no sea válida.
  - `recommend` devuelve `matches` (calzan en presupuesto y uso) y `alternatives` (las más cercanas, hasta completar 3), con `reasons` y `misses` para cada una.
- **Puntaje:**
  - Uso: +3.
  - Rango completo dentro del presupuesto: +1.
  - Prioridad: de 0 a 2. Precio por punto medio, potencia por gama, batería y peso con `comparableMeasures` (`lib/specValue.ts`).
  - Si falta un dato, suma 0 y no se menciona.
  - El puntaje usa todos los candidatos, pero los motivos comparativos ("el más liviano", "mayor capacidad"…) se redactan solo contra los modelos visibles del mismo bloque. Si ahí solo uno tiene el dato, se muestra neutro ("Batería: 53,8 Wh").
- **Textos:** `features/recommender/questions.ts` arma cada pregunta con sus opciones. `QuestionStep` dibuja una pregunta y `RecommendationList` dibuja el resultado.
- **Estado en la URL:** `RecommenderPage` deriva el paso actual de las respuestas.
  - Cada respuesta agrega una entrada al historial (sin `replace`), así que el botón atrás del navegador funciona. "← Atrás" quita la última respuesta.
  - Los parámetros que no son válidos se limpian con `replace`.
- **Resultado:** cada card tiene "Ver ficha" (`/modelos/:id`), y el botón "Comparar estos N" usa `compareUrl()`.

## Dónde comprar

El sitio no vende; solo lleva a la búsqueda de tiendas chilenas.

- **`data/stores.ts`:** `STORES` guarda nombre, tipos que vende cada tienda y `searchUrl(query)`. Hoy son Falabella, Paris, Ripley y MercadoLibre; PC Factory quedó fuera porque su búsqueda no se pudo verificar.
  - `storeQuery(model)` arma la búsqueda con marca + modelo, sin el texto entre paréntesis ni comillas. Por ejemplo, "Apple MacBook Air 13 M4".
  - `storesFor(guideSlugs)` filtra las tiendas por tipo de equipo.
- **`features/models/WhereToBuy.tsx`:** bloque `#donde-comprar` de la ficha (`ModelPage`) con botones "Buscar en X". Abren en una pestaña nueva con `rel="noopener noreferrer"` y no muestran precio ni stock.
- **Links "Dónde comprar":** `whereToBuyUrl(id)` (→ `/modelos/:id#donde-comprar`) se usa en las cards del recomendador (`RecommendationList`) y del comparador (`SelectedCard` en `ModelComparePage`). `ScrollManager` baja al bloque por el hash.

## Ejemplo real: guía de notebook → "Comparar" → `/comparar-modelos`

| # | Qué pasa | Archivo · función |
| --- | --- | --- |
| 1 | En la home, clic en la card "Notebook". | `components/ui/GuideCard.tsx` · `GuideCard` (`<Link to="/guias/notebook">`) |
| 2 | El router carga la página de guía. | `App.tsx` · `<Route path="/guias/:slug">` → `GuidePage` (lazy) |
| 3 | Se lee el slug y se busca la guía. | `pages/GuidePage.tsx` · `GuidePage` → `useParams()` + `findGuide('notebook')` |
| 4 | `findGuide` devuelve la guía ya armada con sus modelos. | `data/guides.ts` · `GUIDES` (une `GUIDE_CARDS` + contenido + `GUIDE_MODELS.notebook`) |
| 5 | Se muestra la sección "Modelos recomendados". | `pages/GuidePage.tsx` · `GuideContent` → `<RecommendedModels models={guide.models} />` |
| 6 | Clic en "+ Comparar" en 2 o 3 modelos. La selección se guarda en la URL de la guía (`/guias/notebook?comparar=a,b`), con `replace` y `KEEP_SCROLL_STATE`. | `features/guides/RecommendedModels.tsx` · `toggleCompare` → `setCompareIds` (`useSearchParams`) |
| 7 | Aparece la barra flotante con los elegidos (leídos de `?comparar=`). | `features/models/CompareBar.tsx` · `CompareBar` |
| 8 | Clic en "Comparar (2)": se arma la URL. Si vuelves atrás, la guía recupera la selección desde su URL. | `data/models.ts` · `compareUrl(ids)` → `/comparar-modelos?ids=lenovo-ideapad-slim-3,apple-macbook-air-m4` |
| 9 | El router carga el comparador. | `App.tsx` · `<Route path="/comparar-modelos">` → `ModelComparePage` (lazy) |
| 10 | Se leen los ids de la URL y se buscan los modelos. | `pages/ModelComparePage.tsx` · `parseIds()` → `findModel()` sobre `MODELS` |
| 11 | Se dibuja la tabla y la mejor celda de cada fila. | `features/models/CompareTable.tsx` · `buildGroups()` → `lib/specValue.ts` · `bestIndexes()`, `cheapestIndexes()` |
| 12 | Se muestra el resumen "Cuál elegir". | `features/models/ChooseSummary.tsx` · `ChooseSummary` |
| 13 | Agregar o quitar un modelo reescribe la URL sin mover el scroll. | `pages/ModelComparePage.tsx` · `setIds()` + `ModelPicker` `onAdd` |
