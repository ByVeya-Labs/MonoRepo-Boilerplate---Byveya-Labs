'use client'

import { useState } from 'react'
import { createClient } from '@repo/supabase'

export default function RecoverPage() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState<string | null>(null)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setMessage(null)
    const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL || '', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '')
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: typeof window !== 'undefined' ? `${window.location.origin}/reset` : undefined })
    setMessage(error ? error.message : 'Check your inbox for a reset link.')
  }

  return (
    <section className="mx-auto max-w-md px-4 py-16 md:px-6">
      <h1 className="text-3xl font-bold">Password recovery</h1>
      <form className="mt-8 space-y-4" onSubmit={onSubmit}>
        <input className="w-full rounded-md border px-3 py-2" placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <button className="rounded-md bg-black px-4 py-2 text-white" type="submit">Send reset link</button>
      </form>
      {message && <p className="mt-4">{message}</p>}
    </section>
  )
}
