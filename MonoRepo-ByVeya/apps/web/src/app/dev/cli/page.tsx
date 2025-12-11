'use client'

export default function DevCliPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 md:px-6">
      <h1 className="text-3xl font-bold">CLI / MCP</h1>
      <p className="text-muted-foreground mt-2">Run shadcn commands with Tailark registry.</p>
      <div className="mt-6 space-y-2">
        <code className="block rounded-md bg-muted px-4 py-3">pnpm dlx shadcn add @tailark/hero-section-1</code>
        <code className="block rounded-md bg-muted px-4 py-3">pnpm dlx shadcn add @tailark/features-2</code>
        <code className="block rounded-md bg-muted px-4 py-3">pnpm dlx shadcn add @tailark/pricing-4</code>
      </div>
      <p className="text-muted-foreground mt-6">MCP is configured; enable the server in your client to prompt and execute safely.</p>
    </section>
  )
}
