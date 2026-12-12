import express from 'express'
import { env } from './env.js'
import { cors } from './middleware/cors.js'
import { errorHandler, notFound } from './middleware/errorHandler.js'
import { checkoutRouter } from './routes/checkout.js'
import { webhooksRouter } from './routes/webhooks.js'

const app = express()

app.disable('x-powered-by')
app.use(express.json({ limit: '10kb' }))

// Webhooks are server-to-server: no CORS restriction
app.use('/api/webhooks', webhooksRouter)
app.use('/api/checkout', cors(env.FRONTEND_URL), checkoutRouter)

app.use(notFound)
app.use(errorHandler)

app.listen(env.PORT, () => {
  console.info(`API listening on http://localhost:${env.PORT}`)
})
