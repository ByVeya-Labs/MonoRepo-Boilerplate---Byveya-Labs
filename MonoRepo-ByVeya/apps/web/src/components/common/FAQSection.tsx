'use client'

import Link from 'next/link'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { useFaqs } from '@/context/faqs'

export type FaqItem = { id?: string; question: string; answer: string }

export default function FAQSection({
  items,
  title = 'Frequently Asked Questions',
  description = 'Discover quick and comprehensive answers to common questions about our platform, services, and features.',
  supportHref = '#',
}: {
  items?: FaqItem[]
  title?: string
  description?: string
  supportHref?: string
}) {
  const ctx = useFaqs()
  const faqItems = items ?? ctx?.items ?? []
  const heading = ctx?.title ?? title
  const desc = ctx?.description ?? description
  const href = ctx?.supportHref ?? supportHref

  if (!faqItems.length) return null

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-balance text-3xl font-bold md:text-4xl lg:text-5xl">{heading}</h2>
          {desc && <p className="text-muted-foreground mt-4 text-balance">{desc}</p>}
        </div>

        <div className="mx-auto mt-12 max-w-xl">
          <Accordion type="single" collapsible className="bg-muted dark:bg-muted/50 w-full rounded-2xl p-1">
            {faqItems.map((item, idx) => (
              <div className="group" key={item.id ?? String(idx)}>
                <AccordionItem
                  value={item.id ?? String(idx)}
                  className="data-[state=open]:bg-card dark:data-[state=open]:bg-muted peer rounded-xl border-none px-7 py-1 data-[state=open]:border-none data-[state=open]:shadow-sm"
                >
                  <AccordionTrigger className="cursor-pointer text-base hover:no-underline">{item.question}</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-base">{item.answer}</p>
                  </AccordionContent>
                </AccordionItem>
                <hr className="mx-7 border-dashed group-last:hidden peer-data-[state=open]:opacity-0" />
              </div>
            ))}
          </Accordion>

          <p className="text-muted-foreground mt-6 px-8">
            Can't find what you're looking for? Contact our{' '}
            <Link href={href} className="text-primary font-medium hover:underline">
              customer support team
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
