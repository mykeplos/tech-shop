import { MercadoPagoConfig, Preference } from 'mercadopago'
import { env } from '../env.js'

const client = new MercadoPagoConfig({ accessToken: env.MP_ACCESS_TOKEN })

export const preferenceClient = new Preference(client)
