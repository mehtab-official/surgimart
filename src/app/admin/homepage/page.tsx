'use client'

import { useEffect, useState } from 'react'
import { Plus, Save, Trash2, Upload } from 'lucide-react'
import toast from 'react-hot-toast'
import { uploadMediaDirectly } from '@/lib/media'
import type { HomeEvent, QualityContent, QualityStep } from '@/lib/home-content'

const input = 'w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2 text-sm text-slate-100'

function Field({ label, value, onChange, area }: { label: string; value: string; onChange: (v: string) => void; area?: boolean }) {
  const Tag = area ? 'textarea' : 'input'
  return (
    <label className='block text-xs font-semibold text-slate-400 space-y-1'>
      {label}
      <Tag className={input} value={value} onChange={e => onChange(e.target.value)} {...(area ? { rows: 3 } : {})} />
    </label>
  )
}

function ImageField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [busy, setBusy] = useState(false)
  async function pick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setBusy(true)
    try {
      const r = await uploadMediaDirectly(file, 'surgimart')
      if (!r.url) throw new Error('No URL returned')
      onChange(r.url)
      toast.success('Uploaded — click Save to publish')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Upload failed')
    } finally {
      setBusy(false)
      e.target.value = ''
    }
  }
  return (
    <div className='flex items-center gap-3'>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={value} alt='' className='h-16 w-24 rounded-lg object-cover bg-slate-800' />
      <label className='inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 cursor-pointer'>
        <Upload size={14} /> {busy ? 'Uploading…' : 'Replace image'}
        <input type='file' accept='image/*' className='hidden' onChange={pick} disabled={busy} />
      </label>
    </div>
  )
}

function useContent<T>(key: string) {
  const [data, setData] = useState<T | null>(null)
  useEffect(() => {
    fetch(`/api/admin/content/${key}`).then(r => r.json()).then(j => setData(j.data)).catch(() => toast.error('Failed to load'))
  }, [key])
  async function save() {
    const res = await fetch(`/api/admin/content/${key}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ data }),
    })
    if (res.ok) toast.success('Saved & published')
    else toast.error((await res.json()).error || 'Save failed')
  }
  return [data, setData, save] as const
}

const card = 'rounded-2xl bg-slate-900/60 border border-slate-800 p-5 space-y-3'
const btn = 'inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black'

function EventsEditor() {
  const [items, setItems, save] = useContent<HomeEvent[]>('events')
  if (!items) return <p className='text-slate-400'>Loading…</p>
  const set = (i: number, k: keyof HomeEvent, v: string) => setItems(items.map((e, j) => (j === i ? { ...e, [k]: v } : e)))
  return (
    <div className='space-y-4'>
      {items.map((e, i) => (
        <div key={e.id} className={card}>
          <ImageField value={e.image} onChange={v => set(i, 'image', v)} />
          <div className='grid sm:grid-cols-2 gap-3'>
            <Field label='Name' value={e.name} onChange={v => set(i, 'name', v)} />
            <Field label='Category' value={e.category} onChange={v => set(i, 'category', v)} />
            <Field label='Date' value={e.date} onChange={v => set(i, 'date', v)} />
            <Field label='Booth / Hall' value={e.booth} onChange={v => set(i, 'booth', v)} />
          </div>
          <Field label='Location' value={e.location} onChange={v => set(i, 'location', v)} />
          <Field label='Description' value={e.description} onChange={v => set(i, 'description', v)} area />
          <button onClick={() => setItems(items.filter((_, j) => j !== i))} className={`${btn} bg-rose-500/20 text-rose-300`}><Trash2 size={14} /> Remove</button>
        </div>
      ))}
      <div className='flex gap-3'>
        <button className={`${btn} bg-slate-800 text-slate-200`}
          onClick={() => setItems([...items, { id: `ev-${Date.now()}`, name: 'New event', location: '', date: '', category: '', image: '/images/image3.jpeg', description: '', booth: '' }])}>
          <Plus size={14} /> Add event
        </button>
        <button onClick={save} className={`${btn} bg-amber-500 text-slate-950`}><Save size={14} /> Save & Publish</button>
      </div>
    </div>
  )
}

function QualityEditor() {
  const [q, setQ, save] = useContent<QualityContent>('quality')
  if (!q) return <p className='text-slate-400'>Loading…</p>
  const top = (k: 'eyebrow' | 'title' | 'body' | 'image', v: string) => setQ({ ...q, [k]: v })
  const step = (i: number, patch: Partial<QualityStep>) => setQ({ ...q, steps: q.steps.map((s, j) => (j === i ? { ...s, ...patch } : s)) })
  return (
    <div className='space-y-4'>
      <div className={card}>
        <h3 className='font-bold text-slate-200 text-sm'>Headline tile</h3>
        <ImageField value={q.image} onChange={v => top('image', v)} />
        <Field label='Eyebrow' value={q.eyebrow} onChange={v => top('eyebrow', v)} />
        <Field label='Title' value={q.title} onChange={v => top('title', v)} />
        <Field label='Text' value={q.body} onChange={v => top('body', v)} area />
      </div>
      {q.steps.map((s, i) => (
        <div key={s.step} className={card}>
          <h3 className='font-bold text-slate-200 text-sm'>Step {s.step}</h3>
          <ImageField value={s.image} onChange={v => step(i, { image: v })} />
          <div className='grid sm:grid-cols-2 gap-3'>
            <Field label='Title' value={s.title} onChange={v => step(i, { title: v })} />
            <Field label='Subtitle' value={s.subtitle} onChange={v => step(i, { subtitle: v })} />
          </div>
          <Field label='Description' value={s.description} onChange={v => step(i, { description: v })} area />
          <Field label='Tags (comma separated)' value={s.details.join(', ')}
            onChange={v => step(i, { details: v.split(',').map(t => t.trim()).filter(Boolean) })} />
        </div>
      ))}
      <button onClick={save} className={`${btn} bg-amber-500 text-slate-950`}><Save size={14} /> Save & Publish</button>
    </div>
  )
}

export default function AdminHomepagePage() {
  const [tab, setTab] = useState<'events' | 'quality'>('events')
  return (
    <div className='max-w-4xl mx-auto space-y-6'>
      <h2 className='text-2xl font-extrabold text-white'>Homepage Sections</h2>
      <div className='flex gap-2'>
        {([['events', 'Exhibitions & Events'], ['quality', 'Manufacturing Excellence']] as const).map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)}
            className={`${btn} ${tab === k ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300'}`}>{l}</button>
        ))}
      </div>
      {tab === 'events' ? <EventsEditor /> : <QualityEditor />}
    </div>
  )
}
