import type { ErrorRequestHandler, RequestHandler } from 'express'
import { HttpError } from '../lib/httpError.js'

export const notFound: RequestHandler = (_req, res) => {
  res.status(404).json({ error: 'No encontrado' })
}

/** Logs the real error server-side and returns only a generic message. */
export const errorHandler: ErrorRequestHandler = (err: unknown, _req, res, _next) => {
  if (err instanceof HttpError) {
    res.status(err.status).json({ error: err.publicMessage })
    return
  }

  // Malformed JSON or oversized body from express.json()
  const status = typeof err === 'object' && err !== null && 'status' in err ? Number(err.status) : 500
  if (status >= 400 && status < 500) {
    res.status(status).json({ error: 'Solicitud inválida' })
    return
  }

  console.error('[error]', err)
  res.status(500).json({ error: 'Error interno del servidor' })
}
