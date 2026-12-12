# CLAUDE.md

## Objetivo
Tech Shop: tienda web de productos tecnológicos con un blog de consejos (guías de compra, tips, comparativas).

## Stack
- React 19 + TypeScript (strict)
- Vite
- Tailwind CSS v4 (plugin `@tailwindcss/vite`, sin `tailwind.config`)
- npm

Comandos: `npm run dev` · `npm run build` · `npm run preview`

## Estructura
```
src/
  assets/      imágenes y estáticos importados
  components/  componentes UI reutilizables (Button, Card...)
  features/    módulos por dominio: shop/, cart/, blog/
  pages/       vistas de nivel ruta (HomePage, ProductPage, BlogPostPage...)
  hooks/       hooks compartidos (useX)
  lib/         utilidades y helpers puros
  types/       tipos compartidos
  data/        datos mock (productos, posts)
  App.tsx
  main.tsx
  index.css
public/        estáticos servidos tal cual
```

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
- Tipografía display enorme como recurso de fondo (estilo palabra gigante tipo "BARBER").

## Animaciones
- Librería `motion`.
- Fluidas: ease suave, 60fps, animar solo `transform` y `opacity`.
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
