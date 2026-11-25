'use client'
import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'

export function CatalogueViewer({ slug, title, count, text }: { slug: string; title: string; count: number; text: string[] }) {
  const [p, setP] = useState(1)
  const [q, setQ] = useState('')
  const [zoom, setZoom] = useState(false)
  const src = (n: number) => `/catalogues/pages/${slug}/${String(n).padStart(3, '0')}.webp`
  const go = (n: number) => setP(Math.min(count, Math.max(1, n)))
  const hasText = text.some(t => t.length > 20)
  const hits = useMemo(() => q.trim().length < 2 ? [] : text.flatMap((t, i) => t.toLowerCase().includes(q.trim().toLowerCase()) ? [i + 1] : []), [q, text])

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.target instanceof HTMLInputElement) return; if (e.key === 'ArrowRight') go(p + 1); if (e.key === 'ArrowLeft') go(p - 1) }
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  })

  return (
    <div className='min-h-screen bg-slate-100 py-6'>
      <div className='max-w-6xl mx-auto px-4'>
        <div className='flex flex-wrap items-center justify-between gap-3 mb-4'>
          <Link href='/catalogue' className='px-3 py-1.5 rounded-xl bg-white text-xs font-bold border border-slate-200'>← All catalogues</Link>
          <h1 className='font-extrabold text-slate-900'>{title}</h1>
          <div className='flex items-center gap-2 text-sm'>
            <button onClick={() => go(p - 1)} disabled={p === 1} className='w-9 h-9 rounded-full bg-white border disabled:opacity-40' aria-label='Previous page'>‹</button>
            <input type='number' min={1} max={count} value={p} onChange={e => go(+e.target.value || 1)} className='w-14 text-center rounded-lg border py-1' aria-label='Page number' />
            <span className='text-slate-500'>/ {count}</span>
            <button onClick={() => go(p + 1)} disabled={p === count} className='w-9 h-9 rounded-full bg-white border disabled:opacity-40' aria-label='Next page'>›</button>
          </div>
        </div>

        {hasText && (
          <div className='mb-4'>
            <input value={q} onChange={e => setQ(e.target.value)} placeholder='Search this catalogue (e.g. forceps, code)…' className='w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm min-h-[44px] focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-shadow' />
            {q.trim().length >= 2 && (
              <div className='mt-2 flex flex-wrap gap-1.5 text-xs'>
                {hits.length ? hits.map(n => <button key={n} onClick={() => go(n)} className='px-2.5 py-1 rounded-full bg-blue-600 text-white'>Page {n}</button>) : <span className='text-slate-500'>No matches</span>}
              </div>
            )}
          </div>
        )}

        <div className='grid lg:grid-cols-[110px_1fr] gap-4'>
          <div className='flex lg:flex-col gap-2 overflow-auto lg:max-h-[80vh] pb-2'>
            {Array.from({ length: count }, (_, i) => i + 1).map(n => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={n} src={src(n)} alt={`Page ${n}`} loading='lazy' onClick={() => go(n)}
                className={`w-20 lg:w-full shrink-0 rounded border-2 cursor-pointer ${n === p ? 'border-blue-600' : 'border-transparent'}`} />
            ))}
          </div>
          <div className='bg-white rounded-2xl border p-2 flex justify-center overflow-auto max-h-[85vh]'>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src(p)} alt={`${title} page ${p}`} draggable={false} onClick={() => setZoom(z => !z)}
              className={`${zoom ? 'max-w-none w-[200%] cursor-zoom-out' : 'max-w-full h-auto cursor-zoom-in'}`} />
          </div>
        </div>
        {/* preload next page */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {p < count && <img src={src(p + 1)} alt='' className='hidden' />}
      </div>
    </div>
  )
}
