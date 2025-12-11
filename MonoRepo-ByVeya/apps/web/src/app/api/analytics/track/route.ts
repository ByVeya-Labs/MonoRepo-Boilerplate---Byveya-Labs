import { NextRequest } from 'next/server'
import PostHog from 'posthog-node'

const client = new PostHog(process.env.POSTHOG_API_KEY || '', { host: process.env.POSTHOG_HOST || 'https://app.posthog.com' })

export async function POST(req: NextRequest) {
  const { event, properties, distinctId } = await req.json()
  client.capture({ event, properties, distinctId })
  await client.flushAsync()
  return new Response('ok')
}

