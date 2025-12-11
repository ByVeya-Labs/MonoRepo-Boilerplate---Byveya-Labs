import { NextRequest } from 'next/server'
import { verifyAndParseWebhook } from '@repo/payments'

export const runtime = 'nodejs'

export async function POST(req: NextRequest) {
  const signature = req.headers.get('stripe-signature') || ''
  const secret = process.env.STRIPE_WEBHOOK_SECRET || ''
  if (!secret || !signature) return new Response('bad_request', { status: 400 })
  const raw = await req.text()
  try {
    const event = verifyAndParseWebhook(raw, signature, secret)
    switch (event.type) {
      case 'checkout.session.completed':
      case 'payment_intent.succeeded':
      case 'payment_intent.payment_failed':
      case 'customer.subscription.created':
      case 'customer.subscription.updated':
      case 'customer.subscription.deleted':
      case 'invoice.paid':
      case 'invoice.payment_failed':
        break
      default:
        break
    }
    return new Response('ok', { status: 200 })
  } catch {
    return new Response('invalid_signature', { status: 400 })
  }
}
