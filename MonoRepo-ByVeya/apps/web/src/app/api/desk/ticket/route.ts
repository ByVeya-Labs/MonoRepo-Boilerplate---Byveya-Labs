import { NextRequest } from 'next/server'
import { ZohoDesk } from '@repo/desk'

export async function POST(req: NextRequest) {
  const token = process.env.ZOHO_DESK_TOKEN || ''
  const org = process.env.ZOHO_DESK_ORG_ID || ''
  if (!token || !org) return new Response('missing desk config', { status: 500 })
  const body = await req.json()
  const desk = new ZohoDesk(token, org)
  const res = await desk.createTicket(body)
  return Response.json(res)
}

export async function GET() {
  const token = process.env.ZOHO_DESK_TOKEN || ''
  const org = process.env.ZOHO_DESK_ORG_ID || ''
  if (!token || !org) return new Response('missing desk config', { status: 500 })
  const desk = new ZohoDesk(token, org)
  const res = await desk.listTickets()
  return Response.json(res)
}

