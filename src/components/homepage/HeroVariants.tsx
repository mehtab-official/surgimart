'use client'
import Image from 'next/image'
import Link from 'next/link'
import { Send, Download, CheckCircle2 } from 'lucide-react'
import { DEFAULT_SHOWCASE_SLIDES } from '@/types'
import { useVariant } from '@/hooks/useVariant'
import dynamic from 'next/dynamic'
import { Hero } from './Hero'

const Hero3D = dynamic(() => import('./Hero3D').then((m) => m.Hero3D), { ssr: false })
const Hero3DScroll = dynamic(() => import('./Hero3D').then((m) => m.Hero3DScroll), { ssr: false })

const img = DEFAULT_SHOWCASE_SLIDES[0]
const CTAS = (
  <div className='flex flex-wrap gap-3'>
    <Link href='/quote' className='inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-6 py-3.5 rounded-lg'>
      <Send size={15} /> Request a Quote (RFQ)
    </Link>
    <Link href='/catalogue' className='inline-flex items-center gap-2 border border-current font-semibold text-sm px-6 py-3.5 rounded-lg hover:bg-black/5'>
      <Download size={15} /> Download Catalogue
    </Link>
  </div>
)

// Light, split: copy left, image right
function HeroSplit() {
  return (
    <section className='bg-blue-50 py-16 lg:py-24'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-12 items-center'>
        <div className='space-y-6 text-slate-900'>
          <p className='text-xs font-bold uppercase tracking-widest text-blue-600'>ISO 13485 · Sialkot, Pakistan</p>
          <h1 className='text-4xl sm:text-5xl font-extrabold leading-tight'>
            Precision <span className='text-blue-600'>surgical &amp; orthopedic</span> instruments
          </h1>
          <p className='text-lg text-slate-600 max-w-xl'>
            International-grade instruments and custom OEM tools for hospitals, clinics and global distributors.
          </p>
          <ul className='grid sm:grid-cols-2 gap-2 text-sm font-semibold text-slate-700'>
            {['ISO 9001 & 13485', 'German-grade AISI 410/420', 'Worldwide export', 'OEM & private label'].map((t) => (
              <li key={t} className='flex items-center gap-2'><CheckCircle2 size={15} className='text-blue-600' />{t}</li>
            ))}
          </ul>
          {CTAS}
        </div>
        <div className='relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl'>
          <Image src={img.image} alt={img.title} fill priority sizes='50vw' className='object-cover' />
        </div>
      </div>
    </section>
  )
}

// Full-bleed photo, centered copy
function HeroCentered() {
  return (
    <section className='relative text-white text-center py-28 lg:py-40 overflow-hidden'>
      <Image src={img.image} alt={img.title} fill priority sizes='100vw' className='object-cover' />
      <div className='absolute inset-0 bg-slate-950/70' />
      <div className='relative max-w-3xl mx-auto px-4 space-y-6'>
        <h1 className='text-4xl sm:text-6xl font-extrabold leading-tight'>
          Surgical instruments, <span className='text-blue-400'>engineered to last</span>
        </h1>
        <p className='text-lg text-slate-200'>15+ years of precision manufacturing. ISO 13485 &amp; CE certified. Shipped to 60+ countries.</p>
        <div className='flex justify-center'>{CTAS}</div>
      </div>
    </section>
  )
}

export function HeroSwitch() {
  const v = useVariant('hero')
  return v === 'scroll3d' ? <Hero3DScroll /> : v === 'model3d' ? <Hero3D /> : v === 'split' ? <HeroSplit /> : v === 'centered' ? <HeroCentered /> : <Hero />
}
