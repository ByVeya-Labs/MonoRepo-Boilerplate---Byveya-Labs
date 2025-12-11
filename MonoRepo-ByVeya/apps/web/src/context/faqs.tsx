'use client'

import { createContext, useContext, useMemo } from 'react'

export type FaqItem = { id?: string; question: string; answer: string }

export type FaqsContextValue = {
  items?: FaqItem[]
  title?: string
  description?: string
  supportHref?: string
}

const FaqsContext = createContext<FaqsContextValue | undefined>(undefined)

export function FaqsProvider({ value, children }: { value: FaqsContextValue; children: React.ReactNode }) {
  const memo = useMemo(() => value, [value])
  return <FaqsContext.Provider value={memo}>{children}</FaqsContext.Provider>
}

export function useFaqs() {
  return useContext(FaqsContext)
}
