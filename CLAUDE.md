# CLAUDE.md

## Objetivo
TechUso: sitio de consejos de tecnología: guías de compra, tips y comparativas de dispositivos. No es tienda: sin carrito ni pagos; las guías muestran modelos recomendados con rangos de precio referenciales (CLP), ficha propia y comparador dentro del sitio. Sí enlazamos a tiendas chilenas solo desde "Dónde comprar" (ficha del modelo, `data/stores.ts`): links a la búsqueda de cada tienda, sin precio ni stock por tienda; las fuentes de specs van en la sección Fuentes de cada guía.
La versión tienda está respaldada en el tag `v0-shop`.

## Stack
- React 19 + TypeScript (strict)
- Vite
- Tailwind CSS v4 (plugin `@tailwindcss/vite`, sin `tailwind.config`)
- npm
- react-router (rutas del cliente)
- Solo frontend estático, sin API.

Comandos: `npm run dev` · `npm run build` · `npm run preview`

## Estructura
```
src/
  assets/      imágenes y estáticos importados
  components/  componentes UI reutilizables (layout/, ui/)
  config/      configuración del sitio (site.ts: nombre; navigation.ts: links del navbar/footer + CTA)
  features/    módulos por dominio: home/, contact/, guides/, compare/, models/, recommender/
  pages/       vistas de nivel ruta (HomePage, GuidePage, ComparePage, ModelPage, ModelComparePage, RecommenderPage, NotFoundPage)
  hooks/       hooks compartidos (useX)
  lib/         utilidades y helpers puros
  types/       tipos compartidos
  data/        datos mock (posts; stores: tiendas y URL de búsqueda; guideCards: datos livianos de guías para la home; guides + guideModels + models: contenido completo, solo en rutas lazy)
  App.tsx
  main.tsx
  index.css
public/        estáticos servidos tal cual (posts/, compare/, models/)
```

## Sitio
- Nombre en `src/config/site.ts`: `SITE_NAME` ("TechUso") y `SITE_NAME_BASE` + `SITE_NAME_ACCENT` para el logo ("Tech" bone + "Uso" rojo). No hardcodear el nombre en componentes; `index.html` (title/meta) se edita a mano.
- Specs de modelos: solo datos verificados (fichas oficiales o reseñas reconocidas en `specsSources`); si no se verifica, se omite.
- Contacto por `mailto:` (sin backend); email y redes en `src/features/contact/contactInfo.ts`.
- La home no debe importar `data/guides`, `data/guideModels` ni `data/models` (usar `guideCards`) para mantener el bundle principal bajo 500 kB.
- Rutas con `react-router` (todas lazy salvo la home): `/`, `/guias/:slug`, `/comparar[/:slug]`, `/consejos`, `/recomendador?tipo&uso&presupuesto&prioridad`, `/modelos/:id`, `/comparar-modelos?ids=a,b,c`, 404. Estado del comparador en la URL (`KEEP_SCROLL_STATE` evita saltar arriba). `ScrollManager` enruta los `<a href>` internos y maneja el scroll (hash, arriba, back/forward).
- Links internos con `/#seccion` (no `#seccion`) para funcionar fuera de la home.

## Orden
- Cada sección de la home en `src/features/home/sections/`.
- UI reutilizable en `src/components/ui/`.
- Design tokens solo en `index.css` (`@theme`).

## Design system
- Paleta:
  - charcoal `#1C1C1C`: fondo dominante.
  - bone `#EDE6D8`: texto y superficies claras.
  - red `#B3261E`: acento (CTAs, hover, detalles).
- Estilo dark premium: mucho contraste, bordes sutiles, glow rojo leve.
- Tipografía display enorme como recurso de fondo (palabra gigante tipo "BARBER"): solo en el Hero de la home.
- UI limpia: sin etiquetas chicas sobre los títulos (usar `SectionHeader`/`PageHero`), un solo glow rojo (Hero), un botón principal por sección y los secundarios como `TextLink`.
- Cards con `CardShell`: título + 1 línea + acción, misma altura.
- Navbar: máximo 4 links + 1 CTA (`config/navigation.ts`). Tap targets de mínimo 44px (`min-h-11`/`size-11`).

## Animaciones
- Librería `motion`.
- Fluidas: ease suave, 60fps, animar solo `transform` y `opacity`.
- Excepción: `filter: blur` permitido solo en reveals de una sola vez (entradas, no loops ni scroll continuo).
- Entradas del hero esperan al Preloader corto (~0,4 s, `usePreloader().done`); sin preloader (reduced-motion) no hay delay.
- Respetar `prefers-reduced-motion`.

## Convenciones
- Código en inglés: nombres de archivos, variables, funciones, tipos, comentarios.
- UI en español: todo texto visible al usuario.
- Componentes: `PascalCase.tsx`, function components, export nombrado (excepto `App`).
- Hooks: `useCamelCase.ts`. Utils: `camelCase.ts`.
- Estilos solo con clases de Tailwind; evitar CSS custom salvo en `index.css`.
- Tipar props con `type` (`type ProductCardProps = {...}`); sin `any`.

## Reglas de trabajo
- Responder SIEMPRE en español (código y commits en inglés).
- La regla CMD aplica a comandos que se le indiquen al usuario. La herramienta Bash interna se usa normal (no envolver en `cmd //c`). Commits con `-m` simple.
- Terminal: usar solo CMD; PowerShell solo si es imprescindible.
- No hay Python en este equipo; editar archivos con Edit/Write, no scripts.
- Tareas pequeñas y acotadas; una cosa por vez.
- Respuestas breves, sin explicaciones largas.
- No agregar dependencias sin pedirlo.
- Verificar con `npm run build` antes de cerrar una tarea.
- Al terminar cada tarea: commit convencional (`feat:`, `fix:`, `chore:`, `refactor:`, `docs:`, `style:`, `test:`), en inglés y en minúsculas.
