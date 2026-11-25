'use client'
import Link from 'next/link'
import { ArrowRight, Award, CheckCircle2, Download, Send } from 'lucide-react'

export function Hero() {
  return (
    <section aria-label='Featured' className='relative bg-navy text-white overflow-hidden pt-16 sm:pt-24 pb-16 sm:pb-24'>
      <video autoPlay muted loop playsInline preload='metadata' aria-hidden='true'
        className='absolute inset-0 w-full h-full object-cover'>
        <source src='/videos/hero.mp4' type='video/mp4' />
      </video>
      {/* ponytail: dark overlay keeps text readable over any video frame */}
      <div className='absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/75 to-navy/40' />
      <div className='max-w-7xl mx-auto px-4 sm:px-6 relative z-10'>
        <div className='max-w-3xl'>
          <div className='inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 text-accent-light text-xs font-semibold uppercase tracking-wider border border-white/15 mb-6'>
            <Award size={13} /><span>15+ years of precision manufacturing • Sialkot export hub</span>
          </div>
          <h1 className='text-4xl sm:text-5xl xl:text-7xl font-extrabold tracking-tight leading-[1.08]'>
            Precision Engineered <span className='text-accent-light'>Surgical &amp; Orthopedic</span> Instruments
          </h1>
          <p className='mt-6 text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed'>
            Manufacturing international-grade surgical instruments, orthopedic bone fixation systems, and custom OEM medical tools for hospitals, clinics, and global distributors.
          </p>
          <ul className='mt-7 flex flex-wrap gap-3 text-xs sm:text-sm font-semibold text-slate-200'>
            {['ISO 9001:2015 & 13485:2016', 'AISI 410/420 German Grade', 'Worldwide Export Logistics'].map(t => (
              <li key={t} className='flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/15'><CheckCircle2 size={14} className='text-accent-light shrink-0' />{t}</li>
            ))}
          </ul>
          <div className='mt-8 flex flex-wrap items-center gap-3'>
            <Link href='/quote' className='inline-flex items-center gap-2 min-h-[48px] bg-accent hover:bg-accent-dark text-white font-semibold text-sm px-6 rounded-lg shadow-lg transition-colors'>
              <Send size={15} /> Request a Quote (RFQ)
            </Link>
            <Link href='/catalogue' className='inline-flex items-center gap-2 min-h-[48px] bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-6 rounded-lg border border-white/25 transition-colors'>
              <Download size={15} /> Download PDF Catalogue
            </Link>
            <Link href='/shop' className='inline-flex items-center gap-2 min-h-[48px] text-slate-200 hover:text-white font-semibold text-sm px-3'>
              Browse Products <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
