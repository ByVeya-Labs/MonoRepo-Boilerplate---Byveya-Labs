# FAQs Component Usage

- Install: `pnpm dlx shadcn add @tailark/faqs-4` (run in `apps/web`).
- Registry: add `{"registries": {"@tailark": "https://tailark.com/r/{name}.json"}}` to `apps/web/components.json`.

## Add to a Page via Props

```
import FAQSection from '@/components/common/FAQSection'

export default function Page() {
  return (
    <FAQSection
      items={[
        { question: 'What is this?', answer: 'A FAQs section.' },
        { question: 'How to customise?', answer: 'Pass items via props.' },
      ]}
      title="Frequently Asked Questions"
      description="Helpful answers for this page."
      supportHref="#"
    />
  )
}
```

## Provide Page Context

```
import { FaqsProvider } from '@/context/faqs'

export default function Page() {
  return (
    <FaqsProvider
      value={{
        title: 'FAQs',
        description: 'Context-supplied answers for this page',
        items: [
          { question: 'Q1', answer: 'A1' },
          { question: 'Q2', answer: 'A2' },
        ],
      }}
    >
      {/* page content */}
    </FaqsProvider>
  )
}
```

## Notes

- The global layout renders the FAQs section when context is provided; otherwise it remains hidden.
- Styling uses Tailwind classes and aligns with your design system via `@repo/ui` tokens.
- Types: `FaqItem` is `{ id?: string; question: string; answer: string }`.
