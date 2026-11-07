'use client'
import { useEffect, useState } from 'react'

// Temporary design-review tool: every dimension is an attribute on <html> (data-<key>), saved in localStorage.
// Add a dimension = add a row to OPTS + CSS/JSX that reads [data-<key>="..."].
// Remove <VariantSwitcher/> from layout.tsx (or set NEXT_PUBLIC_VARIANTS=off) once a winner is chosen.
export const OPTS = {
  theme: ['blue', 'emerald', 'violet', 'rose', 'orange', 'teal'],
  layout: ['classic', 'sharp', 'compact', 'boxed', 'catalog'],
  hero: ['classic', 'split', 'centered', 'model3d', 'scroll3d'],
  nav: ['classic', 'stacked', 'floating'],
  card: ['classic', 'overlay', 'minimal'],
  gradient: ['classic', 'flat', 'vivid', 'aurora'],
  motion: ['none', 'fade', 'rise', 'pop', 'tilt3d'],
  font: ['classic', 'serif', 'mono'],
  parallax: ['off', 'subtle', 'deep'],
} as const
type Key = keyof typeof OPTS
const DEFAULTS: Record<Key, string> = { theme: 'blue', layout: 'classic', hero: 'classic', nav: 'classic', card: 'classic', gradient: 'classic', motion: 'none', font: 'classic', parallax: 'off' }
const LABELS: Record<Key, string> = { theme: 'Color', layout: 'Layout', hero: 'Hero', nav: 'Navbar', card: 'Cards', gradient: 'Gradient', motion: 'Scroll animation', font: 'Font', parallax: 'Parallax' }

// One-click combos across every dimension
const PRESETS: Record<string, Partial<Record<Key, string>>> = {
  Clinical: { ...DEFAULTS },
  Modern: { theme: 'violet', layout: 'sharp', hero: 'split', nav: 'floating', card: 'overlay', gradient: 'aurora', motion: 'pop', font: 'classic', parallax: 'subtle' },
  Fresh: { theme: 'emerald', layout: 'compact', hero: 'centered', nav: 'stacked', card: 'minimal', gradient: 'vivid', motion: 'rise', font: 'classic' },
  Bold: { theme: 'rose', layout: 'boxed', hero: 'model3d', nav: 'floating', card: 'overlay', gradient: 'flat', motion: 'tilt3d', font: 'serif', parallax: 'deep' },
}

export function VariantSwitcher() {
  const [open, setOpen] = useState(false)
  const [vals, setVals] = useState<Record<string, string>>(DEFAULTS)

  useEffect(() => {
    const h = document.documentElement
    setVals(Object.fromEntries((Object.keys(OPTS) as Key[]).map((k) => [k, h.dataset[k] || DEFAULTS[k]])))
  }, [])

  const pick = (key: Key, v: string) => {
    document.documentElement.dataset[key] = v
    try { localStorage.setItem(key, v) } catch {}
    setVals((p) => ({ ...p, [key]: v }))
    window.dispatchEvent(new Event('variantchange'))
  }

  return (
    <div className='fixed bottom-4 left-4 z-[9999]'>
      {open && (
        <div className='mb-2 w-72 max-h-[70vh] overflow-y-auto rounded-lg bg-white p-3 shadow-xl border border-slate-200'>
          <div className='mb-3 flex flex-wrap gap-1'>
            {Object.entries(PRESETS).map(([n, p]) => (
              <button key={n} onClick={() => Object.entries(p).forEach(([k, v]) => pick(k as Key, v!))} className='px-2 py-1 text-xs font-bold rounded bg-slate-900 text-white'>{n}</button>
            ))}
          </div>
          {(Object.keys(OPTS) as Key[]).map((k) => (
            <div key={k} className='mb-3'>
              <p className='text-xs font-bold uppercase tracking-wide text-slate-500 mb-1'>{LABELS[k]}</p>
              <div className='flex flex-wrap gap-1'>
                {OPTS[k].map((o) => (
                  <button key={o} onClick={() => pick(k, o)}
                    className={`px-2 py-1 text-xs rounded border capitalize ${vals[k] === o ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-700 border-slate-300'}`}>
                    {o}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
      <button onClick={() => setOpen(!open)} aria-label='Design variants'
        className='rounded-full bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-lg'>
        🎨 Variants
      </button>
    </div>
  )
}
