'use client'
import { useSyncExternalStore } from 'react'

// Reads a design variant (hero/nav/card) from <html data-*>; set by VariantSwitcher.
// Server + first client render use 'classic' so hydration matches.
export function useVariant(key: 'hero' | 'nav' | 'card'): string {
  return useSyncExternalStore(
    (cb) => (window.addEventListener('variantchange', cb), () => window.removeEventListener('variantchange', cb)),
    () => document.documentElement.dataset[key] || 'classic',
    () => 'classic'
  )
}
