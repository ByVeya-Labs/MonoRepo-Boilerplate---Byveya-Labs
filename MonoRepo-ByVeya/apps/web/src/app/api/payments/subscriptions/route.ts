import { NextRequest } from 'next/server'
import { stripeService } from '../_lib/service'
import { validateCsrfAndOrigin } from '../_lib/security'

export async function POST(req: NextRequest) {
  if (!validateCsrfAndOrigin(req)) return Response.json({ error: 'forbidden' }, { status: 403 })
  const body = await req.json()
  const { customerId, priceId, trialPeriodDays, metadata } = body
  if (!customerId || !priceId) return Response.json({ error: 'invalid_payload' }, { status: 400 })
  const sub = await stripeService.createSubscription({ customerId, priceId, trialPeriodDays, metadata })
  return Response.json({ id: sub.id, status: (sub as any).status })
}

export async function DELETE(req: NextRequest) {
  if (!validateCsrfAndOrigin(req)) return Response.json({ error: 'forbidden' }, { status: 403 })
  const { searchParams } = new URL(req.url)
  const id = searchParams.get('id') || ''
  const cancelAtPeriodEnd = searchParams.get('cancelAtPeriodEnd') === 'true'
  if (!id) return Response.json({ error: 'invalid_payload' }, { status: 400 })
  const sub = await stripeService.cancelSubscription(id, cancelAtPeriodEnd)
  return Response.json({ id: sub.id, status: (sub as any).status })
}
