import { NextRequest } from 'next/server'
import { stripeService } from '../_lib/service'
import { validateCsrfAndOrigin } from '../_lib/security'

export async function POST(req: NextRequest) {
  if (!validateCsrfAndOrigin(req)) return Response.json({ error: 'forbidden' }, { status: 403 })
  const body = await req.json()
  const { amount, currency, customerId, metadata } = body
  if (!amount || !currency) return Response.json({ error: 'invalid_payload' }, { status: 400 })
  const intent = await stripeService.createPaymentIntent({ amount, currency, customerId, metadata })
  return Response.json({ id: intent.id, clientSecret: (intent as any).client_secret })
}
