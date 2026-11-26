import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Award, CheckCircle2, Download, Send } from 'lucide-react'

const CATEGORIES = [
  { name: 'Neurosurgery', slug: 'neurosurgery', image: '/catalogues/pages/neurosurgery/001.webp', count: '120+', tint: 'bg-indigo-50' },
  { name: 'General Surgery', slug: 'surgical', image: '/images/categories/general-surgery.png', count: '450+', tint: 'bg-clinical-light' },
  { name: 'Orthopedic Instruments', slug: 'orthopedic', image: '/images/categories/orthopedic.png', count: '600+', tint: 'bg-teal-light' },
  { name: 'ENT Specialty', slug: 'ent', image: '/images/categories/ent.png', count: '280+', tint: 'bg-amber-50' },
  { name: 'Dental Surgery', slug: 'dental', image: '/images/categories/dental.png', count: '320+', tint: 'bg-rose-50' },
  { name: 'Surgical Implants', slug: 'implants', image: '/images/implants-trauma-plates.jpg', count: '480+', tint: 'bg-sky-50' },
  { name: 'Veterinary', slug: 'veterinary', image: '/images/categories/veterinary.png', count: '190+', tint: 'bg-emerald-50' },
]

const STEPS = [
  ['Send your list', 'Pick products or attach a drawing. Name, email and country are enough.'],
  ['Get your quote', 'We reply with specs, material, lead time and price.'],
  ['Production & shipping', 'Quality-checked, packed and exported worldwide.'],
]

const tile = 'rounded-[28px] relative overflow-hidden'
export function BentoHome() {

  return (
    <div className='bg-mist'>
      {/* Full-bleed hero: video plays behind headline */}
      <div className='relative bg-slate-950 overflow-hidden'>
        <video autoPlay muted loop playsInline preload='metadata' aria-hidden='true' className='absolute inset-0 w-full h-full object-cover'>
          <source src='/videos/hero.mp4' type='video/mp4' />
        </video>
        <div className='absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-950/40' />
        <section data-testid='hero-section' className='relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-12 grid grid-cols-1 md:grid-cols-12 gap-4 items-center'>
        {/* Headline */}
        <div className='md:col-span-12 text-white py-4 sm:py-8'>
          <div className='inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 text-blue-300 text-xs font-semibold uppercase tracking-wider border border-blue-400/30 mb-6'>
            <Award size={13} /><span>15+ years of precision manufacturing • Sialkot export hub</span>
          </div>
          <h1 className='text-4xl sm:text-5xl xl:text-7xl font-extrabold tracking-tight leading-[1.08]'>
            Precision Engineered <span className='bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-300 bg-clip-text text-transparent'>Surgical &amp; Orthopedic</span> Instruments
          </h1>
          <p className='mt-6 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed'>
            Manufacturing international-grade surgical instruments, orthopedic bone fixation systems, and custom OEM medical tools for hospitals, clinics, and global distributors.
          </p>
          <ul className='mt-7 flex flex-wrap gap-3 text-xs sm:text-sm font-semibold text-slate-200'>
            {['ISO 9001:2015 & 13485:2016', 'AISI 410/420 German Grade', 'Worldwide Export Logistics'].map(t => (
              <li key={t} className='flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/15'><CheckCircle2 size={14} className='text-blue-300 shrink-0' />{t}</li>
            ))}
          </ul>
          <div className='mt-8 flex flex-wrap gap-3'>
            <Link href='/quote' className='inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full bg-accent hover:bg-accent-dark text-white font-bold text-sm transition-colors'>
              <Send size={15} /> Request a Quote
            </Link>
            <Link href='/catalogue' className='inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full border border-white/30 text-white font-bold text-sm hover:bg-white/10 transition-colors'>
              <Download size={15} /> Catalogues
            </Link>
          </div>
        </div>

        </section>
      </div>
      <section className='max-w-7xl mx-auto px-4 sm:px-6 pt-4 pb-12 grid grid-cols-1 md:grid-cols-12 gap-4'>
        {/* Categories */}
        <div data-testid='categories-grid' className='md:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
          {CATEGORIES.map(c => (
            <Link key={c.slug} href={`/shop?cat=${c.slug}`} data-testid='category-card'
              className={`${tile} ${c.tint} group flex items-stretch justify-between min-h-[150px] hover:-translate-y-1 hover:shadow-xl transition-all duration-300`}>
              <div className='p-6 flex flex-col justify-between'>
                <div>
                  <h2 className='text-lg font-bold text-navy !leading-tight'>{c.name}</h2>
                  <p className='text-sm text-slate-600 mt-1'>{c.count} instruments</p>
                </div>
                <span className='w-9 h-9 grid place-items-center rounded-full bg-white text-navy group-hover:bg-navy group-hover:text-white transition-colors'><ArrowRight size={16} /></span>
              </div>
              <div className='relative w-[45%] shrink-0'>
                <Image src={c.image} alt='' fill sizes='(min-width:1024px) 15vw, 40vw' className='object-cover object-top [mask-image:linear-gradient(to_right,transparent,black_35%)]' />
              </div>
            </Link>
          ))}
        </div>

        {/* RFQ steps */}
        <div className={`${tile} md:col-span-12 bg-white border border-slate-200 p-7`}>
          <div className='flex items-center justify-between gap-3 flex-wrap'>
            <h2 className='text-xl font-bold text-navy'>How a quote works</h2>
            <Link href='/quote' className='text-sm font-bold text-accent hover:text-accent-dark inline-flex items-center gap-1'>Start now <ArrowRight size={14} /></Link>
          </div>
          <ol className='mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4'>
            {STEPS.map(([t, d], k) => (
              <li key={t} className='flex sm:flex-col gap-3'>
                <span className='w-10 h-10 shrink-0 grid place-items-center rounded-xl bg-accent-light/30 text-accent font-extrabold'>{k + 1}</span>
                <div><p className='font-bold text-navy'>{t}</p><p className='text-sm text-slate-600 mt-0.5 leading-relaxed'>{d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  )
}
