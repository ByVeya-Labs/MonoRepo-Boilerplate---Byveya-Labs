import { NextRequest } from 'next/server'

export function validateCsrfAndOrigin(req: NextRequest) {
  const origin = req.headers.get('origin') || ''
  const referer = req.headers.get('referer') || ''
  const csrf = req.headers.get('x-csrf-token') || ''
  const appUrl = process.env.APP_URL || ''
  const originOk = !!appUrl && (origin.startsWith(appUrl) || referer.startsWith(appUrl))
  const csrfOk = csrf.length > 0
  return originOk && csrfOk
}
