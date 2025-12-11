import { listFreeModels } from '@repo/ai'
import React from 'react'

export default async function Page() {
  const models = await listFreeModels()
  return (
    <div style={{ padding: 24 }}>
      <h1>Free OpenRouter Models</h1>
      <ul>
        {models.map((m: any) => (
          <li key={m.id}>{m.id}</li>
        ))}
      </ul>
    </div>
  )
}

