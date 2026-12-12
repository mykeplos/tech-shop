import { Router } from 'express'
import { z } from 'zod'
import { CATALOG, MAX_ITEM_QUANTITY } from '../../../shared/catalog.js'
import { env } from '../env.js'
import { HttpError } from '../lib/httpError.js'
import { preferenceClient } from '../lib/mercadopago.js'

const checkoutSchema = z.object({
  items: z
    .array(
      z.object({
        id: z.string().min(1).max(64),
        quantity: z.number().int().min(1).max(MAX_ITEM_QUANTITY),
      }),
    )
    .min(1)
    .max(50),
})

const catalogById = new Map(CATALOG.map((product) => [product.id, product]))

export const checkoutRouter = Router()

checkoutRouter.post('/', async (req, res) => {
  const parsed = checkoutSchema.safeParse(req.body)
  if (!parsed.success) throw new HttpError(400, 'Solicitud inválida')

  // Merge duplicate ids so quantity limits can't be bypassed
  const quantities = new Map<string, number>()
  for (const { id, quantity } of parsed.data.items) {
    quantities.set(id, (quantities.get(id) ?? 0) + quantity)
  }

  // Prices always come from the server catalog, never from the client
  const items = [...quantities].map(([id, quantity]) => {
    const product = catalogById.get(id)
    if (!product) throw new HttpError(400, 'Producto no disponible')
    if (quantity > MAX_ITEM_QUANTITY) throw new HttpError(400, 'Cantidad no permitida')
    return {
      id: product.id,
      title: product.name,
      quantity,
      unit_price: product.price,
      currency_id: 'CLP',
    }
  })

  const resultUrl = (status: string) => `${env.FRONTEND_URL}/?status=${status}`

  let initPoint: string | undefined
  try {
    const preference = await preferenceClient.create({
      body: {
        items,
        back_urls: {
          success: resultUrl('success'),
          failure: resultUrl('failure'),
          pending: resultUrl('pending'),
        },
        // Mercado Pago only accepts auto_return with public https back_urls
        ...(env.FRONTEND_URL.startsWith('https://') && { auto_return: 'approved' }),
      },
    })
    initPoint = preference.init_point
  } catch (error) {
    console.error('[checkout] mercadopago preference failed', error)
    throw new HttpError(502, 'No se pudo iniciar el pago')
  }

  if (!initPoint) throw new HttpError(502, 'No se pudo iniciar el pago')
  res.json({ init_point: initPoint })
})
