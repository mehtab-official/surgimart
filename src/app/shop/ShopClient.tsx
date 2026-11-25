'use client'
import Image from 'next/image'

import { useState, useMemo, useEffect } from 'react'
import Link from 'next/link'
import { FileText } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { ProductGrid } from '@/components/product/ProductGrid'
import type { Product } from '@/types'
import { CATEGORIES, categoryId } from '@/lib/categories'

const SORT_OPTIONS = [
  { value: 'popular', label: 'Most Inquired / Popular' },
  { value: 'newest', label: 'Newest Showcase Additions' },
]

const BANNER_SLIDES = [
  {
    image: '/images/products-hero-1.jpg',
    alt: 'Operating Room Precision Surgical Trays & Forceps'
  },
  {
    image: '/images/products-hero-2.jpg',
    alt: 'Titanium Orthopedic Trauma Plates & Fixation Screws'
  }
]

interface ShopClientProps {
  initialProducts: Product[]
  initialCategory?: string
  initialQuery?: string
}

export function ShopClient({ initialProducts, initialCategory = 'All', initialQuery = '' }: ShopClientProps) {
  const [category, setCategory] = useState(categoryId(initialCategory) ?? 'All')
  const [subCat, setSubCat] = useState('All')
  const [sort, setSort] = useState('popular')
  const [search, setSearch] = useState(initialQuery)
  const [visible, setVisible] = useState(48)

  // Counts per category / sub-category so empty filters are never offered.
  const counts = useMemo(() => {
    const c: Record<string, number> = {}
    for (const p of initialProducts) { const id = categoryId(p.category); if (id) c[id] = (c[id] || 0) + 1 }
    return c
  }, [initialProducts])
  const subCats = useMemo(() => {
    const m = new Map<string, number>()
    for (const p of initialProducts)
      if (categoryId(p.category) === category && p.subCategory) m.set(p.subCategory, (m.get(p.subCategory) || 0) + 1)
    return [...m.entries()].sort((a, b) => b[1] - a[1])
  }, [initialProducts, category])

  const filtered = useMemo(() => {
    let pList = [...initialProducts]
    
    if (category !== 'All') pList = pList.filter(p => categoryId(p.category) === category)
    if (subCat !== 'All') pList = pList.filter(p => p.subCategory === subCat)
    
    if (search.trim()) {
      const q = search.toLowerCase()
      pList = pList.filter(p => 
        p.name?.toLowerCase().includes(q) || 
        p.description?.toLowerCase().includes(q) ||
        p.category?.toLowerCase().includes(q) ||
        p.subCategory?.toLowerCase().includes(q) ||
        p.sku?.toLowerCase().includes(q)
      )
    }
    
    switch (sort) {
      case 'price-asc': pList.sort((a, b) => (a.price || 0) - (b.price || 0)); break
      case 'price-desc': pList.sort((a, b) => (b.price || 0) - (a.price || 0)); break
      case 'popular': pList.sort((a, b) => (b.rating || 0) - (a.rating || 0)); break
      case 'newest': pList.sort((a, b) => {
        const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0
        const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0
        return dateB - dateA
      }); break
    }
    return pList
  }, [category, subCat, sort, search, initialProducts])

  // Background slideshow for Shop Header Banner
  const [bannerSlide, setBannerSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setBannerSlide(prev => (prev + 1) % BANNER_SLIDES.length)
    }, 4500)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className='max-w-7xl mx-auto px-4 sm:px-6 py-8'>
      
      {/* Back Button */}
      <div className='mb-6'>
        <Link 
          href='/'
          className='inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200 transition-colors shadow-sm'
        >
          ← Back to Home
        </Link>
      </div>

      {/* Hero Banner with Dynamic Background Slideshow */}
      <div className='relative rounded-[28px] overflow-hidden bg-slate-950 text-white p-8 sm:p-12 mb-10 group'>
        {/* Animated Background Slideshow */}
        <div className='absolute inset-0 z-0 overflow-hidden pointer-events-none'>
          <AnimatePresence mode='wait'>
            <motion.div
              key={bannerSlide}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
              className='absolute inset-0 w-full h-full'
            >
              <Image fill sizes='100vw' 
                src={BANNER_SLIDES[bannerSlide].image} 
                alt={BANNER_SLIDES[bannerSlide].alt} 
                className='w-full h-full object-cover object-center filter brightness-[0.45] contrast-125 saturate-110'
              />
            </motion.div>
          </AnimatePresence>

          {/* Gradients for high contrast legibility */}
          <div className='absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/75 to-slate-950/40' />
          <div className='absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent' />
        </div>

        {/* Content Container */}
        <div className='relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6'>
          <div className='max-w-2xl space-y-4'>
            <div className='inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold uppercase tracking-wider border border-blue-400/30 backdrop-blur-sm'>
              <span>Quality You Can Trust • 15+ Years Sialkot Hub</span>
            </div>
            <h1 className='font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight'>
              Medical & Dental <br />
              <span className='bg-gradient-to-r from-blue-400 to-sky-200 bg-clip-text text-transparent'>
                Showcase Catalog
              </span>
            </h1>
            <p className='text-sm sm:text-base text-slate-300 font-normal leading-relaxed'>
              Complete range of surgical, orthopedic, dental, and ENT instruments — manufactured to the highest international ISO 13485 standards. Select any instrument to view specifications or inquire wholesale rates.
            </p>
            <Link href='/catalogue' className='inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-white text-navy hover:bg-slate-100 text-sm font-bold transition-colors'>
              <FileText size={16} /> View Catalogue PDFs
            </Link>
            <div className='flex flex-wrap gap-4 pt-2 text-xs font-semibold text-slate-300'>
              <span className='flex items-center gap-1.5'>✓ AISI 410/420 German Stainless Steel</span>
              <span className='flex items-center gap-1.5'>✓ 100% Passivation & Autoclavable</span>
              <span className='flex items-center gap-1.5'>✓ Worldwide B2B Export Logistics</span>
            </div>
          </div>

          {/* Slideshow Indicator Dots */}
          <div className='flex items-center gap-2 bg-slate-900/80 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-sm shrink-0 self-start md:self-auto'>
            {BANNER_SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => setBannerSlide(i)}
                aria-label={`Switch to banner slide ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  bannerSlide === i ? 'w-6 bg-blue-500' : 'w-2 bg-slate-600 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
      
      {/* Category Pills & Filters */}
      <div className='flex flex-col lg:flex-row gap-4 mb-8 items-start lg:items-center justify-between'>
        <div className='flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto pb-2 sm:pb-0 w-full lg:w-auto'>
          {[{ id: 'All', label: 'All Products' }, ...CATEGORIES.filter(c => counts[c.id])].map(cat => (
            <button 
              key={cat.id} 
              onClick={() => { setCategory(cat.id); setSubCat('All'); setVisible(48) }}
              data-testid={`category-filter-${cat.id.toLowerCase()}`}
              className={`whitespace-nowrap shrink-0 px-4 py-2 rounded-full text-xs font-bold transition-all shadow-sm ${
                category === cat.id 
                  ? 'bg-blue-600 text-white shadow-blue-600/20' 
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200/80'
              }`}
            >
              {cat.label}{cat.id !== 'All' && <span className='ml-1.5 opacity-60'>{counts[cat.id]}</span>}
            </button>
          ))}
        </div>
        
        <div className='flex flex-wrap sm:flex-nowrap gap-3 w-full lg:w-auto shrink-0'>
          <input 
            value={search} 
            onChange={e => { setSearch(e.target.value); setVisible(48) }} 
            placeholder='Search by instrument name or SKU...'
            className='bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-blue-500/20 shadow-sm' 
          />
          <select 
            value={sort} 
            onChange={e => { setSort(e.target.value); setVisible(48) }} 
            className='bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 shadow-sm cursor-pointer'
          >
            {SORT_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      {subCats.length > 0 && (
        <div className='flex gap-2 overflow-x-auto pb-3 mb-6' aria-label='Sub-categories'>
          {[['All', 0] as const, ...subCats].map(([name, n]) => (
            <button key={name} onClick={() => { setSubCat(name); setVisible(48) }}
              className={`whitespace-nowrap shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                subCat === name ? 'bg-navy text-white border-navy' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'}`}>
              {name}{n > 0 && <span className='ml-1 opacity-60'>{n}</span>}
            </button>
          ))}
        </div>
      )}

      {/* Product Grid */}
      {filtered.length > 0 ? (
        <>
          <ProductGrid products={filtered.slice(0, visible)} columns={4} />
          {visible < filtered.length && (
            <div className='text-center mt-8'>
              <button onClick={() => setVisible(v => v + 48)} className='px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl'>
                Show more ({filtered.length - visible} remaining)
              </button>
            </div>
          )}
        </>
      ) : (
        <div className='py-20 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-300 p-8'>
          <p className='text-base font-bold text-slate-900 mb-2'>No instruments found in this category</p>
          <p className='text-xs text-slate-500 max-w-md mx-auto mb-6'>
            There are currently no instruments matching the selected filter or search keyword.
          </p>
          <button
            onClick={() => {
              setCategory('All')
              setSubCat('All')
              setSearch('')
            }}
            className='px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-blue-600/20'
          >
            Reset Filters
          </button>
        </div>
      )}

    </div>
  )
}
