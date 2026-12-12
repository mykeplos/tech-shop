import type { RequestHandler } from 'express'

/** Allows cross-origin requests only from the given origin. */
export function cors(allowedOrigin: string): RequestHandler {
  return (req, res, next) => {
    const origin = req.headers.origin
    if (origin === allowedOrigin) {
      res.setHeader('Access-Control-Allow-Origin', origin)
      res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
      res.setHeader('Access-Control-Max-Age', '600')
    }
    res.setHeader('Vary', 'Origin')

    if (req.method === 'OPTIONS') {
      res.sendStatus(origin === allowedOrigin ? 204 : 403)
      return
    }
    next()
  }
}
