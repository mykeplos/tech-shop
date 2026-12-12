import 'dotenv/config'
import { z } from 'zod'

const envSchema = z.object({
  MP_ACCESS_TOKEN: z.string().min(1),
  FRONTEND_URL: z.url().transform((url) => url.replace(/\/+$/, '')),
  PORT: z.coerce.number().int().positive().default(3001),
})

const parsed = envSchema.safeParse(process.env)

if (!parsed.success) {
  const fields = parsed.error.issues.map((issue) => issue.path.join('.')).join(', ')
  console.error(`Invalid or missing environment variables: ${fields}. See server/.env.example.`)
  process.exit(1)
}

export const env = parsed.data
