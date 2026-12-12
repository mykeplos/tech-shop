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

## Convenciones
- Código en inglés: nombres de archivos, variables, funciones, tipos, comentarios.
- UI en español: todo texto visible al usuario.
- Componentes: `PascalCase.tsx`, function components, export nombrado (excepto `App`).
- Hooks: `useCamelCase.ts`. Utils: `camelCase.ts`.
- Estilos solo con clases de Tailwind; evitar CSS custom salvo en `index.css`.
- Tipar props con `type` (`type ProductCardProps = {...}`); sin `any`.

## Reglas de trabajo
- Tareas pequeñas y acotadas; una cosa por vez.
- Respuestas breves, sin explicaciones largas.
- No agregar dependencias sin pedirlo.
- Verificar con `npm run build` antes de cerrar una tarea.
- Al terminar cada tarea: commit convencional (`feat:`, `fix:`, `chore:`, `refactor:`, `docs:`, `style:`, `test:`), en inglés y en minúsculas.
