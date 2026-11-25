import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { Eye } from 'lucide-react'
import { CATALOGUES } from '@/data/catalogues'

export const metadata: Metadata = {
  title: 'Product Catalogues',
  description: 'Browse the SubMedOrtho surgical, orthopedic, implant, neurosurgery, ENT, foot & ankle, general and veterinary catalogues online.',
}

export default function CataloguePage() {
  return (
    <div className='min-h-screen bg-slate-50 py-10 sm:py-12'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6'>
        <Link href='/' className='inline-flex mb-6 px-3.5 py-1.5 rounded-full bg-white text-slate-700 text-xs font-bold border border-slate-200 shadow-sm'>← Back to Home</Link>
        <div className='text-center max-w-3xl mx-auto mb-12'>
          <h1 className='font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-bold text-navy tracking-tight'>SubMed<span className='text-blue-600'>Ortho</span> Catalogues</h1>
          <p className='mt-3 text-sm sm:text-base text-slate-600'>Browse every catalogue right here — flip through pages, jump to a page and zoom in. No download needed.</p>
        </div>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16'>
          {CATALOGUES.map(c => (
            <Link key={c.slug} href={`/catalogue/${c.slug}`} className='group bg-white rounded-3xl p-4 border border-slate-200 shadow-sm hover:shadow-xl transition-all flex flex-col'>
              <div className='relative aspect-[3/4] rounded-2xl overflow-hidden bg-slate-100 border border-slate-100'>
                <Image src={`/catalogues/pages/${c.slug}/001.webp`} alt={`${c.title} cover`} fill sizes='(max-width:1024px) 50vw, 25vw' className='object-cover object-top group-hover:scale-105 transition-transform duration-500' />
              </div>
              <div className='pt-4 flex-1 flex flex-col'>
                <h2 className='font-bold text-slate-900 group-hover:text-blue-600 transition-colors'>{c.title}</h2>
                <p className='text-xs text-slate-600 mt-1 flex-1'>{c.blurb}</p>
                <span className='mt-4 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-full bg-accent text-white text-xs font-bold'><Eye size={13} />Browse · {c.count} pages</span>
              </div>
            </Link>
          ))}
        </div>
        <div className='text-center'>
          <Link href='/quote' className='inline-flex bg-accent hover:bg-accent-dark text-white text-xs font-bold px-7 py-3.5 rounded-full'>Request a quotation for any item →</Link>
        </div>
      </div>
    </div>
  )
}
