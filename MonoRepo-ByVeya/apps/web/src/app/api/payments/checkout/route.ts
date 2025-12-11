import { NextRequest } from 'next/server'
import { stripeService } from '../_lib/service'
import { validateCsrfAndOrigin } from '../_lib/security'

export async function POST(req: NextRequest) {
  if (!validateCsrfAndOrigin(req)) return Response.json({ error: 'forbidden' }, { status: 403 })
  const body = await req.json()
  const { priceId, lineItems, mode, customerId, successUrl, cancelUrl, metadata } = body
  if (!mode || (!priceId && !lineItems) || !successUrl || !cancelUrl) return Response.json({ error: 'invalid_payload' }, { status: 400 })
  const session = await stripeService.createCheckoutSession({ priceId, lineItems, mode, customerId, successUrl, cancelUrl, metadata })
  return Response.json({ id: session.id, url: (session as any).url })
}
