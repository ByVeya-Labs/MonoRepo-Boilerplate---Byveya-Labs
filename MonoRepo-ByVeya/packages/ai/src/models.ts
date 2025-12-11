export async function listFreeModels() {
  const res = await fetch('https://openrouter.ai/api/v1/models')
  if (!res.ok) throw new Error('Failed to fetch models')
  const data = await res.json()
  const items = Array.isArray(data?.data) ? data.data : []
  return items.filter((m: any) => typeof m?.id === 'string' && m.id.includes(':free'))
}

