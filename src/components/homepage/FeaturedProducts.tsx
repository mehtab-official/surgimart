'use client'
import Image from 'next/image'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Play, Send, ArrowRight, Video } from 'lucide-react'

import { DEFAULT_FEATURED_PRODUCTS, type FeaturedProductItem } from '@/types'

// 3D tilt toward the cursor (max 8deg); skipped for touch and reduced-motion users.
const tilt = (e: React.MouseEvent<HTMLElement>) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const el = e.currentTarget, r = el.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5
  el.style.transform = `perspective(900px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg) translateY(-6px) scale(1.02)`
}
const untilt = (e: React.MouseEvent<HTMLElement>) => { e.currentTarget.style.transform = '' }

export function FeaturedProducts() {
  const [products, setProducts] = useState<FeaturedProductItem[]>(DEFAULT_FEATURED_PRODUCTS)
  const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null)

  // Fetch dynamic featured products updated by admin
  useEffect(() => {
    async function loadDynamicFeatured() {
      try {
        const res = await fetch('/api/admin/featured-products', { cache: 'no-store' })
        const data = await res.json()
        if (data.items && Array.isArray(data.items) && data.items.length > 0) {
          setProducts(data.items)
        }
      } catch (_e) {
        // Fallback to defaults
      }
    }
    loadDynamicFeatured()
  }, [])

  // Close video modal on Escape key
  useEffect(() => {
    if (activeVideoIndex === null) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideoIndex(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeVideoIndex])

  return (
    <section className='bg-mist pb-16 sm:pb-20'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6'>

        <div className='flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4'>
          <div>
            <p className='text-xs font-bold uppercase tracking-widest text-accent mb-2'>Most requested</p>
            <h2 className='font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl lg:text-5xl font-bold text-navy tracking-tight'>
              Featured surgical instruments
            </h2>
            <p className='text-slate-600 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed'>
              Our most requested export models, with specifications and 360° inspection demos.
            </p>
          </div>
          <Link
            href='/shop'
            className='inline-flex items-center gap-2 self-start md:self-auto min-h-[44px] px-5 rounded-full bg-navy hover:bg-navy-700 text-white text-sm font-bold transition-colors'
          >
            <span>View full catalogue</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
          {products.map((prod, idx) => (
            <div
              key={prod.id}
              className='fp-card group bg-white rounded-[28px] border border-slate-200 p-3 flex flex-col hover:shadow-2xl transition-[transform,box-shadow] duration-200 ease-out will-change-transform'
              onMouseMove={tilt}
              onMouseLeave={untilt}
            >
              <div className='relative h-52 rounded-[20px] overflow-hidden bg-slate-100'>
                <Image fill sizes='(min-width:1024px) 25vw, 100vw'
                  src={prod.image}
                  alt={prod.title}
                  className='object-cover object-center group-hover:scale-105 transition-transform duration-700'
                />
                <span className='absolute top-3 left-3 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-white/95 text-navy'>
                  {prod.tag}
                </span>
                <button
                  onClick={() => setActiveVideoIndex(idx)}
                  className='absolute bottom-3 right-3 w-11 h-11 rounded-full bg-accent hover:bg-accent-dark text-white grid place-items-center transition-colors shadow-lg'
                  aria-label={`Play product demonstration for ${prod.title}`}
                >
                  <Play size={16} className='ml-0.5 fill-white' />
                </button>
              </div>

              <div className='px-3 pt-4 pb-2 flex-1 space-y-2'>
                <p className='text-xs font-semibold text-slate-500'>{prod.category}</p>
                <h3 className='font-bold text-navy text-base leading-snug'>{prod.title}</h3>
                <p className='text-sm text-slate-600 leading-relaxed'>{prod.description}</p>
                <ul className='flex flex-wrap gap-1.5 pt-1'>
                  {prod.specs.map((spec, sIdx) => (
                    <li key={sIdx} className='text-xs text-slate-600 bg-clinical-light rounded-full px-2.5 py-1'>{spec}</li>
                  ))}
                </ul>
              </div>

              <Link
                href='/quote'
                className='mt-3 flex items-center justify-center gap-2 min-h-[44px] bg-accent hover:bg-accent-dark text-white text-sm font-bold rounded-full transition-colors'
              >
                <Send size={14} />
                <span>Request a quote</span>
              </Link>
            </div>
          ))}
        </div>

        {/* Video Demonstration Modal */}
        {activeVideoIndex !== null && products[activeVideoIndex] && (
          <div 
            role='dialog'
            aria-modal='true'
            aria-labelledby='video-demo-title'
            className='fixed inset-0 bg-slate-950/85 backdrop-blur-md z-50 flex items-center justify-center p-4'
          >
            {/* Click backdrop to close */}
            <button
              type='button'
              aria-label='Close video modal'
              className='fixed inset-0 w-full h-full cursor-default bg-transparent border-0'
              onClick={() => setActiveVideoIndex(null)}
            />
            <div className='relative z-10 bg-slate-900 rounded-3xl p-6 max-w-2xl w-full border border-slate-800 text-white text-center space-y-4 shadow-2xl overflow-hidden'>
              <div className='w-14 h-14 mx-auto rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400'>
                <Video size={26} />
              </div>
              <div>
                <span className='text-xs font-bold text-blue-400 uppercase tracking-wider'>
                  {products[activeVideoIndex].category}
                </span>
                <h3 id='video-demo-title' className='text-xl sm:text-2xl font-black text-white mt-1'>
                  {products[activeVideoIndex].title}
                </h3>
              </div>
              <p className='text-sm text-slate-300 max-w-lg mx-auto leading-relaxed'>
                {products[activeVideoIndex].description}
              </p>

              {/* Actual Video Player or Demo Stream */}
              <div className='aspect-video bg-slate-950 rounded-2xl flex items-center justify-center border border-slate-800 overflow-hidden relative shadow-inner'>
                {products[activeVideoIndex].videoUrl ? (
                  <video
                    src={products[activeVideoIndex].videoUrl}
                    poster={products[activeVideoIndex].image}
                    controls
                    autoPlay
                    playsInline
                    className='w-full h-full object-contain'
                  />
                ) : (
                  <>
                    <Image src={products[activeVideoIndex].image} alt={products[activeVideoIndex].title} fill sizes='(min-width:768px) 672px, 100vw' className='object-contain p-4' />
                    <span className='absolute bottom-3 left-1/2 -translate-x-1/2 text-[11px] font-semibold text-white bg-slate-900/80 px-3 py-1 rounded-full whitespace-nowrap'>Demo video coming soon</span>
                  </>
                )}
              </div>

              <div className='pt-2'>
                <button
                  onClick={() => setActiveVideoIndex(null)}
                  className='bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold px-7 py-3 rounded-xl transition-all shadow-lg shadow-blue-600/20'
                >
                  Close Video Preview
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  )
}
