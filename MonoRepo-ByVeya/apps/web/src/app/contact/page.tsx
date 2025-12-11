'use client'

import { useState } from 'react'

export default function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('loading')
    setError(null)
    try {
      const res = await fetch('/api/desk/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      })
      if (!res.ok) throw new Error('Submission failed')
      setStatus('success')
      setName('')
      setEmail('')
      setMessage('')
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Unknown error')
    }
  }

  return (
    <section className="mx-auto max-w-2xl px-4 py-16 md:px-6">
      <h1 className="text-3xl font-bold">Contact</h1>
      <p className="text-muted-foreground mt-2">Send us a message.</p>
      <form className="mt-8 space-y-4" onSubmit={onSubmit}>
        <input className="w-full rounded-md border px-3 py-2" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input className="w-full rounded-md border px-3 py-2" placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <textarea className="w-full rounded-md border px-3 py-2" placeholder="Message" value={message} onChange={(e) => setMessage(e.target.value)} required />
        <button className="rounded-md bg-black px-4 py-2 text-white disabled:opacity-50" disabled={status === 'loading'} type="submit">
          {status === 'loading' ? 'Sending…' : 'Send'}
        </button>
      </form>
      {status === 'success' && <p className="mt-4 text-green-600">Message sent. We will get back to you shortly.</p>}
      {status === 'error' && <p className="mt-4 text-red-600">{error}</p>}
    </section>
  )
}
