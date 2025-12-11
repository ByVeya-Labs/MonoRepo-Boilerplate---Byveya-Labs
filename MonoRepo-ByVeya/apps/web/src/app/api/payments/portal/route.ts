import { NextRequest } from 'next/server'
import { stripeService } from '../_lib/service'
import { validateCsrfAndOrigin } from '../_lib/security'

export async function POST(req: NextRequest) {
  if (!validateCsrfAndOrigin(req)) return Response.json({ error: 'forbidden' }, { status: 403 })
  const body = await req.json()
  const { customerId, returnUrl } = body
  if (!customerId || !returnUrl) return Response.json({ error: 'invalid_payload' }, { status: 400 })
  const session = await stripeService.createPortalSession({ customerId, returnUrl })
  return Response.json({ id: session.id, url: (session as any).url })
}
