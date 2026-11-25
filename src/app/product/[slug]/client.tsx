'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ZoomIn, ShoppingCart, FileText, MessageSquare, ShieldCheck, Award, Video } from 'lucide-react'
import { StarRating } from '@/components/ui/StarRating'
import { ProductGrid } from '@/components/product/ProductGrid'
import { ZoomModal } from '@/components/product/ZoomModal'
import { QuoteModal } from '@/components/product/QuoteModal'
import type { Product } from '@/types'
import { useCartStore } from '@/store'
import { isVideoUrl } from '@/lib/media'
import { Product3DViewer } from '@/components/product/Product3DViewer'

interface Props { 
  product: Product
  related: Product[] 
}

export function ProductDetailClient({ product, related }: Props) {
  const [selectedImage, setSelectedImage] = useState(product.model3d ? (product.images?.length ?? 0) : 0)
  const [tab, setTab] = useState<'desc'|'specs'|'reviews'>('desc')
  const [zoomOpen, setZoomOpen] = useState(false)
  const [quoteOpen, setQuoteOpen] = useState(false)
  const addToCart = useCartStore(st => st.addItem)
  const [showBar, setShowBar] = useState(false)

  // open + scroll to the specs tab when arriving via #specs
  useEffect(() => {
    if (window.location.hash !== '#specs') return
    setTab('specs')
    setTimeout(() => document.getElementById('specs')?.scrollIntoView({ behavior: 'smooth' }), 100)
  }, [])
  useEffect(() => {
    const f = () => setShowBar(scrollY > 520)
    f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f)
  }, [])

  const items = product.images ?? []
  const has3d = !!product.model3d
  const is3d = has3d && selectedImage === items.length
  const total = items.length + (has3d ? 1 : 0)
  const go = (d: number) => setSelectedImage(i => (i + d + total) % total)
  const currentImage = items[selectedImage] || '/uploads/products/Forceps.png'
  const firstPhoto = items.find(i => !isVideoUrl(i)) || currentImage

  return (
    <div className='min-h-screen bg-slate-50 py-10'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6'>
        
        {/* Breadcrumb Navigation & Back Button */}
        <div className='flex items-center justify-between gap-4 mb-6'>
          <div className='flex items-center gap-2 text-xs font-semibold text-slate-500 overflow-hidden'>
            <Link href='/' className='hover:text-blue-600 shrink-0'>Home</Link>
            <span>/</span>
            <Link href='/shop' className='hover:text-blue-600 shrink-0'>Products Showcase</Link>
            <span>/</span>
            <span className='text-slate-800 font-bold truncate'>{product.name}</span>
          </div>

          <Link
            href='/shop'
            className='inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200 transition-colors shadow-sm shrink-0'
          >
            ← Back to Products
          </Link>
        </div>

        {/* Top Product Showcase Card */}
        <div className='bg-white rounded-3xl p-8 sm:p-12 border border-slate-200 shadow-sm'>
          <div className='grid grid-cols-1 lg:grid-cols-12 gap-12 items-start'>
            
            {/* Left: Image Showcase & Gallery */}
            <div className='lg:col-span-6 space-y-4'>
              <div 
                className='relative bg-slate-50 rounded-3xl overflow-hidden h-96 sm:h-[420px] border border-slate-100 flex items-center justify-center' 
                data-testid='product-image'
              >
                {total > 1 && (<>
                  <button onClick={() => go(-1)} aria-label='Previous' className='absolute left-3 top-1/2 -translate-y-1/2 z-30 bg-white/90 rounded-full w-9 h-9 shadow'>‹</button>
                  <button onClick={() => go(1)} aria-label='Next' className='absolute right-3 top-1/2 -translate-y-1/2 z-30 bg-white/90 rounded-full w-9 h-9 shadow'>›</button>
                </>)}
                {is3d ? (
                  <Product3DViewer model={product.model3d} fallback={firstPhoto} photos={items.filter(i => !isVideoUrl(i))} alt={product.name} slug={product.slug} />
                ) : isVideoUrl(currentImage) ? (
                  <video 
                    src={currentImage} 
                    controls 
                    playsInline 
                    className='w-full h-full object-contain p-4' 
                  />
                ) : (
                  <>
                    <div 
                      className='w-full h-full relative cursor-zoom-in'
                      onClick={() => setZoomOpen(true)}
                    >
                      <Image 
                        src={currentImage} 
                        alt={product.name} 
                        fill 
                        className='object-contain p-8' 
                      />
                    </div>
                    <button 
                      onClick={() => setZoomOpen(true)}
                      className='absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-2xl shadow hover:bg-white transition-all text-slate-700'
                      aria-label='Zoom image'
                    >
                      <ZoomIn size={18} />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnails */}
              {total > 1 && (
                <div className='flex gap-3 overflow-x-auto pb-2'>
                  {product.images.map((img, i) => {
                    const isVid = isVideoUrl(img)
                    return (
                      <button 
                        key={i} 
                        onClick={() => setSelectedImage(i)}
                        className={`w-20 h-20 rounded-2xl overflow-hidden border-2 shrink-0 bg-slate-50 transition-all relative flex items-center justify-center ${
                          i === selectedImage ? 'border-blue-600 ring-2 ring-blue-500/20' : 'border-slate-200 hover:border-slate-300'
                        }`}
                        title={isVid ? `Video item ${i + 1}` : `Image item ${i + 1}`}
                      >
                        {isVid ? (
                          <div className='w-full h-full flex flex-col items-center justify-center bg-slate-900 text-amber-400 p-2'>
                            <Video size={22} />
                            <span className='text-[9px] font-bold mt-1 text-slate-200'>VIDEO</span>
                          </div>
                        ) : (
                          <Image src={img} alt='' width={80} height={80} className='object-contain p-2' />
                        )}
                      </button>
                    )
                  })}
                  {has3d && (
                    <button onClick={() => setSelectedImage(items.length)}
                      className={`w-20 h-20 rounded-2xl border-2 shrink-0 bg-slate-900 text-white text-xs font-bold ${is3d ? 'border-blue-600 ring-2 ring-blue-500/20' : 'border-slate-200'}`}>360° 3D</button>
                  )}
                </div>
              )}
            </div>

            {/* Right: Technical Specifications & Direct Rate Inquiry */}
            <div className='lg:col-span-6 space-y-6'>
              
              <div>
                <div className='flex flex-wrap items-center gap-2 mb-2'>
                  <span className='text-xs font-bold uppercase whitespace-nowrap tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100'>
                    {product.category}
                  </span>
                  {product.sku && (
                    <span className='text-xs text-slate-500 font-mono bg-slate-100 px-2.5 py-1 rounded-full'>
                      SKU: {product.sku}
                    </span>
                  )}
                </div>

                <h1 data-testid='product-name' className='font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-bold text-navy tracking-tight leading-tight'>
                  {product.name}
                </h1>

                {product.reviewCount > 0 && (
                <div className='flex items-center gap-2 mt-3'>
                  <StarRating rating={product.rating} />
                  <span className='text-xs text-slate-500 font-medium'>
                    ({product.reviewCount} hospital evaluations)
                  </span>
                </div>
                )}
              </div>

              {/* Rates Inquiry Box (B2B Showcase Mode) */}
              <div className='p-6 rounded-[28px] bg-navy text-white space-y-4'>
                <div className='flex flex-col-reverse items-start gap-2 sm:flex-row sm:items-center sm:justify-between'>
                  <div className='space-y-1'>
                    <div className='text-xs font-bold uppercase tracking-wider text-blue-400'>
                      Commercial Export & Hospital Rates
                    </div>
                    <div className='text-lg font-bold text-white'>
                      Pricing Available on Inquire / RFQ
                    </div>
                  </div>
                  <span className='px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-400/30 whitespace-nowrap'>
                    In Stock for Export
                  </span>
                </div>

                <p className='text-sm text-slate-300 leading-relaxed'>
                  To discuss bulk procurement rates, OEM laser etching, or customized set packaging, contact our Sialkot sales desk directly.
                </p>

                {/* Main Inquire CTA Buttons */}
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2'>
                  <button
                    type='button'
                    onClick={() => addToCart(product)}
                    data-testid='add-to-cart'
                    className='sm:col-span-2 bg-slate-900 hover:bg-blue-700 text-white font-bold text-sm py-4 px-4 rounded-full transition-colors flex items-center justify-center gap-2 shadow-md'
                  >
                    <ShoppingCart size={16} />
                    <span>Buy</span>
                  </button>

                  <Link
                    href={`/quote?product=${encodeURIComponent(product.name)}&sku=${encodeURIComponent(product.sku || '')}`}
                    className='bg-accent hover:bg-accent-dark text-white font-bold text-xs py-3.5 px-4 rounded-full transition-colors flex items-center justify-center gap-2 shadow-md'
                  >
                    <FileText size={14} />
                    <span>Request Quotation (RFQ)</span>
                  </Link>

                  <a
                    href={`https://wa.me/923406218274?text=Hello%20SubMedOrtho,%20I%20am%20interested%20in%20pricing%20for:%20${encodeURIComponent(product.name)}`}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-3.5 px-4 rounded-full transition-colors flex items-center justify-center gap-2 shadow-md'
                  >
                    <MessageSquare size={14} />
                    <span>WhatsApp Inquiry</span>
                  </a>
                </div>
              </div>

              {/* Quick Quality Dossier Highlights */}
              <div className='grid grid-cols-2 gap-3 pt-2'>
                <div className='p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1'>
                  <div className='text-xs font-bold text-slate-900 flex items-center gap-1.5'>
                    <ShieldCheck size={13} className='text-blue-600' />
                    <span>Certified Metallurgy</span>
                  </div>
                  <div className='text-xs text-slate-500'>
                    AISI 410 / 420 Stainless Steel & Titanium
                  </div>
                </div>

                <div className='p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1'>
                  <div className='text-xs font-bold text-slate-900 flex items-center gap-1.5'>
                    <Award size={13} className='text-blue-600' />
                    <span>Global Quality Standard</span>
                  </div>
                  <div className='text-xs text-slate-500'>
                    ISO 9001:2015 & ISO 13485:2016
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Bottom Tabs: Description & Specifications */}
          <div id='specs' className='mt-16 pt-10 border-t border-slate-100 scroll-mt-24'>
            <div className='flex gap-4 sm:gap-8 overflow-x-auto whitespace-nowrap border-b border-slate-200'>
              {(['desc', 'specs', 'reviews'] as const).map(t => (
                <button 
                  key={t} 
                  onClick={() => setTab(t)}
                  className={`pb-4 text-xs font-bold uppercase tracking-wider shrink-0 transition-all ${
                    tab === t 
                      ? 'text-blue-600 border-b-2 border-blue-600' 
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {t === 'desc' ? 'Product Overview' : t === 'specs' ? 'Technical Specifications' : `Doctor Evaluations (${product.reviewCount})`}
                </button>
              ))}
            </div>

            <div className='py-8'>
              {tab === 'desc' && (
                <div className='max-w-4xl space-y-4 text-sm sm:text-sm text-slate-700 leading-relaxed'>
                  <p>{product.description || 'Precision surgical instrument manufactured in Sialkot, Pakistan.'}</p>
                  {product.details && <p>{product.details}</p>}
                </div>
              )}

              {tab === 'specs' && (
                <div className='max-w-3xl overflow-hidden rounded-2xl border border-slate-200'>
                  <table className='w-full text-xs'>
                    <tbody>
                      {product.specifications && product.specifications.length > 0 ? (
                        product.specifications.map((s, i) => (
                          <tr key={i} className={i % 2 === 0 ? 'bg-slate-50/70' : 'bg-white'}>
                            <td className='py-3 px-5 font-bold text-slate-700 w-1/3 border-b border-slate-100'>{s.key}</td>
                            <td className='py-3 px-5 text-slate-600 border-b border-slate-100'>{s.value}</td>
                          </tr>
                        ))
                      ) : (
                        <>
                          <tr className='bg-slate-50/70'>
                            <td className='py-3 px-5 font-bold text-slate-700 w-1/3'>Material Grade</td>
                            <td className='py-3 px-5 text-slate-600'>German AISI 410 / 420 Stainless Steel</td>
                          </tr>
                          <tr className='bg-white'>
                            <td className='py-3 px-5 font-bold text-slate-700'>Surface Finish</td>
                            <td className='py-3 px-5 text-slate-600'>Satin Anti-Glare Micro-Finish</td>
                          </tr>
                          <tr className='bg-slate-50/70'>
                            <td className='py-3 px-5 font-bold text-slate-700'>Passivation</td>
                            <td className='py-3 px-5 text-slate-600'>ASTM A967 Chemical Nitric Acid Passivated</td>
                          </tr>
                          <tr className='bg-white'>
                            <td className='py-3 px-5 font-bold text-slate-700'>Quality Assurance</td>
                            <td className='py-3 px-5 text-slate-600'>ISO 9001:2015 & ISO 13485:2016 Compliant</td>
                          </tr>
                          <tr className='bg-slate-50/70'>
                            <td className='py-3 px-5 font-bold text-slate-700'>Origin</td>
                            <td className='py-3 px-5 text-slate-600'>Sialkot, Punjab, Pakistan</td>
                          </tr>
                        </>
                      )}
                    </tbody>
                  </table>
                </div>
              )}

              {tab === 'reviews' && (
                <div className='max-w-3xl space-y-4'>
                  <div className='p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2'>
                    <div className='flex items-center gap-2'>
                      <StarRating rating={5} size='xs' />
                      <span className='text-xs font-bold text-slate-900'>Exceptional box-joint alignment</span>
                    </div>
                    <p className='text-sm text-slate-600 leading-relaxed'>
                      &ldquo;The tension on the ratchets and jaw alignment are on par with German brand instruments. Reliable delivery for our clinic procurement.&rdquo;
                    </p>
                    <div className='text-xs text-slate-400'>
                      Dr. Marcus Vance, MD — St. Jude Orthopedic Center, UK
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Related Products Showcase */}
        {related.length > 0 && (
          <div className='mt-16'>
            <div className='mb-6'>
              <h2 className='text-2xl font-bold text-slate-900 tracking-tight'>
                Related Surgical Showcase Instruments
              </h2>
              <p className='text-xs text-slate-500 mt-0.5'>
                Browse additional instruments in the {product.category} category.
              </p>
            </div>
            <ProductGrid products={related} columns={4} />
          </div>
        )}

      </div>

      {/* Modals */}
      <ZoomModal open={zoomOpen} onClose={() => setZoomOpen(false)} src={currentImage} alt={product.name} />
      {/* Sticky quote bar (appears after scrolling past the gallery) */}
      <div className={`fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,.08)] transition-transform duration-300 ${showBar ? 'translate-y-0' : 'translate-y-full'}`} aria-hidden={!showBar}>
        <div className='max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-3'>
          <p className='hidden sm:block text-sm font-bold text-slate-900 truncate'>{product.name}</p>
          <div className='flex gap-2 w-full sm:w-auto'>
            <a tabIndex={showBar ? 0 : -1} href={`https://wa.me/923406218274?text=Hello%20SubMedOrtho,%20I%20am%20interested%20in%20pricing%20for:%20${encodeURIComponent(product.name)}`} target='_blank' rel='noopener noreferrer'
              className='flex-1 sm:flex-none text-center px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold'>WhatsApp</a>
            <button tabIndex={showBar ? 0 : -1} onClick={() => setQuoteOpen(true)} className='flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold'>Request Quote</button>
          </div>
        </div>
      </div>
      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} product={product} />
    </div>
  )
}
