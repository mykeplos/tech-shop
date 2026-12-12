# TechUso

Sitio de consejos de tecnología: guías de compra, tips y comparativas de dispositivos.

**Stack:** React + TypeScript + Vite + Tailwind CSS + motion.

El nombre del sitio se define en `src/config/site.ts` (`SITE_NAME`, y `SITE_NAME_BASE` + `SITE_NAME_ACCENT` para el logo "Tech" + "Uso" en rojo).

## Requisitos

- Node.js 20+

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build

```bash
npm run build    # -> dist/
npm run preview  # sirve el build localmente
```

## Contenido

- Posts: `src/data/posts.ts` (imágenes opcionales en `public/posts/{id}.webp`).
- Dispositivos: `src/data/devices.ts` (imágenes opcionales en `public/devices/{id}.webp`).
- Contacto: el formulario abre el cliente de correo (`mailto:`); email y redes en `src/features/contact/contactInfo.ts`.

La versión anterior (tienda con carrito y Mercado Pago) quedó respaldada en el tag `v0-shop`.
