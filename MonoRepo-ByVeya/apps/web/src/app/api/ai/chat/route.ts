import { NextRequest } from 'next/server'

export async function POST(req: NextRequest) {
  const key = process.env.OPENROUTER_API_KEY || ''
  if (!key) return new Response('missing key', { status: 500 })
  const body = await req.json()
  const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': req.headers.get('referer') || '',
      'X-Title': 'ByVeya'
    },
    body: JSON.stringify(body)
  })
  return new Response(res.body, { status: res.status })
}

