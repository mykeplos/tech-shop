# Tech Shop

Tienda web de productos tecnológicos con blog de consejos y pago online con Mercado Pago (Checkout Pro).

**Stack:** React + TypeScript + Vite + Tailwind CSS · API: Express + TypeScript + zod + SDK de Mercado Pago.

## Requisitos

- Node.js 20+
- Una cuenta de Mercado Pago con credenciales de prueba (`TEST-...`)

## Instalación

```bash
npm install
npm --prefix server install
copy server\.env.example server\.env
```

Edita `server/.env`:

| Variable          | Descripción                                             |
| ----------------- | ------------------------------------------------------- |
| `MP_ACCESS_TOKEN` | Access token de Mercado Pago (de prueba en desarrollo)  |
| `FRONTEND_URL`    | URL del frontend (CORS y retorno de pago)               |
| `PORT`            | Puerto de la API (por defecto `3001`)                   |

Opcional (frontend): `VITE_WHATSAPP_NUMBER` en `.env.local` para pedidos por WhatsApp.

## Desarrollo

```bash
npm run dev:all   # frontend (5173) + API (3001) juntos
```

O por separado: `npm run dev` y `npm --prefix server run dev`. Vite redirige `/api` a `localhost:3001`.

## Build

```bash
npm run build                  # frontend -> dist/
npm --prefix server run build  # API -> server/dist/
npm --prefix server start      # correr la API compilada
```

## Pago online

1. El carrito envía solo `{ id, quantity }` a `POST /api/checkout`.
2. El servidor toma los precios desde `shared/catalog.ts` (nunca del cliente), crea la preferencia y devuelve `init_point`.
3. Mercado Pago vuelve a `FRONTEND_URL/?status=success|failure|pending`. En `success` se vacía el carrito.
4. Las notificaciones llegan a `POST /api/webhooks/mercadopago` (por ahora solo se registran en el log). Configura la URL pública del webhook en el panel de Mercado Pago (en local, usa un túnel tipo ngrok).
