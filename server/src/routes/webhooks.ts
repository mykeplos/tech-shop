import { Router } from 'express'

export const webhooksRouter = Router()

// TODO: validate x-signature and fetch the payment to persist the order.
webhooksRouter.post('/mercadopago', (req, res) => {
  const body: unknown = req.body
  const data = typeof body === 'object' && body !== null ? (body as Record<string, unknown>) : {}
  const dataField = data.data as Record<string, unknown> | undefined

  console.info('[webhook] mercadopago notification', {
    type: data.type ?? req.query.type ?? req.query.topic,
    action: data.action,
    id: dataField?.id ?? req.query['data.id'] ?? req.query.id,
  })

  res.sendStatus(200)
})
