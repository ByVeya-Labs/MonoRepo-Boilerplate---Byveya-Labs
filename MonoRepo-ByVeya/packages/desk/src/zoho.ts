type Params = Record<string, string | number | boolean | undefined>

export class ZohoDesk {
  private token: string
  private orgId: string
  constructor(token: string, orgId: string) {
    this.token = token
    this.orgId = orgId
  }
  private async request(path: string, init?: RequestInit) {
    const url = `https://desk.zoho.com/api/v1${path}`
    const headers: Record<string, string> = {
      Authorization: `Zoho-oauthtoken ${this.token}`,
      'orgId': this.orgId,
      'Content-Type': 'application/json'
    }
    const res = await fetch(url, { ...init, headers: { ...headers, ...(init?.headers as any) } })
    if (!res.ok) throw new Error(`Zoho Desk error ${res.status}`)
    return res.json()
  }
  async listTickets(params: Params = {}) {
    const qs = new URLSearchParams()
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined) qs.set(k, String(v))
    })
    return this.request(`/tickets?${qs.toString()}`)
  }
  async createTicket(body: any) {
    return this.request('/tickets', { method: 'POST', body: JSON.stringify(body) })
  }
  async getTicket(id: string) {
    return this.request(`/tickets/${id}`)
  }
  async addComment(id: string, content: string) {
    return this.request(`/tickets/${id}/comments`, { method: 'POST', body: JSON.stringify({ content }) })
  }
  async createContact(body: any) {
    return this.request('/contacts', { method: 'POST', body: JSON.stringify(body) })
  }
  async listContacts(params: Params = {}) {
    const qs = new URLSearchParams()
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined) qs.set(k, String(v))
    })
    return this.request(`/contacts?${qs.toString()}`)
  }
}
