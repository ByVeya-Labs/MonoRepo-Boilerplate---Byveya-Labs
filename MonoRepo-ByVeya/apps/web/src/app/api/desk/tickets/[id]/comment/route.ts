import { NextRequest } from 'next/server'
import { ZohoDesk } from '@repo/desk'

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const token = process.env.ZOHO_DESK_TOKEN || ''
  const org = process.env.ZOHO_DESK_ORG_ID || ''
  if (!token || !org) return new Response('missing desk config', { status: 500 })
  const { content } = await req.json()
  const desk = new ZohoDesk(token, org)
  const res = await desk.addComment(params.id, content)
  return Response.json(res)
}

