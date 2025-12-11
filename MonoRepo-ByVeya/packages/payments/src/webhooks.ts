import Stripe from 'stripe'

export function verifyAndParseWebhook(rawBody: string, signature: string, secret: string) {
  const event = Stripe.webhooks.constructEvent(rawBody, signature, secret)
  return event
}
