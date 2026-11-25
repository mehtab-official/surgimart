'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  Send, CheckCircle2, Phone, Mail, MapPin, Instagram, Clock, ShieldCheck,
  Globe2, PackageOpen, Minus, Plus, Trash2, ArrowRight,
} from 'lucide-react'
import toast from 'react-hot-toast'
import { useCartStore } from '@/store'
import { useHasMounted } from '@/hooks/useHasMounted'

const quoteSchema = z.object({
  fullName: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid work email is required'),
  organization: z.string().min(2, 'Clinic or Company name is required'),
  country: z.string().min(2, 'Country is required'),
  orderType: z.enum(['Standard Wholesale', 'Custom OEM / Private Label', 'Hospital Tender', 'Sample Order']),
  volumeTier: z.string().min(1, 'Please select estimated volume'),
  productCategories: z.array(z.string()),
})

type QuoteFormData = z.infer<typeof quoteSchema>

const CATEGORIES_LIST = [
  'General Surgery',
  'Orthopedic Instruments',
  'Implants & Locking Plates',
  'ENT Instruments',
  'Dental Surgery',
  'Neuro & Spinal',
  'Veterinary',
  'Custom OEM Set',
]

const ORDER_TYPES: QuoteFormData['orderType'][] = [
  'Standard Wholesale', 'Custom OEM / Private Label', 'Hospital Tender', 'Sample Order',
]

const VOLUME_TIERS = [
  'Sample / Trial Order (1–10 units)',
  'Small Wholesale (10–50 units)',
  'Commercial Distributor (50–200 units)',
  'Bulk Hospital Tender (200+ units)',
]

const input =
  'w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm min-h-[46px] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-shadow'

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className='block text-xs font-bold text-slate-700 mb-1.5'>{label}</label>
      {children}
      {error && <p className='text-[11px] text-red-500 mt-1'>{error}</p>}
    </div>
  )
}

function Step({ n, title, hint, children }: { n: number; title: string; hint: string; children: React.ReactNode }) {
  return (
    <section className='bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8'>
      <div className='flex items-start gap-4 mb-6'>
        <span className='w-9 h-9 shrink-0 rounded-full bg-accent text-white text-sm font-bold flex items-center justify-center'>{n}</span>
        <div>
          <h2 className='text-lg font-bold text-slate-900 leading-tight'>{title}</h2>
          <p className='text-xs text-slate-500 mt-0.5'>{hint}</p>
        </div>
      </div>
      {children}
    </section>
  )
}

export default function QuotePage() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const { items: cartItems, updateQty, removeItem, clearCart } = useCartStore()
  const mounted = useHasMounted()
  const listed = mounted ? cartItems : []

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<QuoteFormData>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      orderType: 'Standard Wholesale',
      productCategories: [],
      volumeTier: 'Commercial Distributor (50–200 units)',
    },
  })

  const selectedCategories = watch('productCategories') || []
  const orderType = watch('orderType')

  function toggleCategory(cat: string) {
    setValue('productCategories',
      selectedCategories.includes(cat) ? selectedCategories.filter(c => c !== cat) : [...selectedCategories, cat])
  }

  async function onSubmit(data: QuoteFormData) {
    if (listed.length === 0 && data.productCategories.length === 0) {
      toast.error('Add products to your quote list or select a category')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.fullName,
          email: data.email,
          company: data.organization,
          country: data.country,
          items: [...listed.map(i => `${i.name} x${i.qty}`), ...data.productCategories].join(', '),
          quantity: data.volumeTier,
          message: `Order Type: ${data.orderType}`,
        }),
      })
      if (!res.ok) throw new Error('Submission failed')
      setSubmitted(true)
      clearCart()
      toast.success('Quotation request sent successfully!')
    } catch {
      toast.error('Unable to send quote request. Please try again or email us directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='min-h-screen bg-slate-50'>
      {/* HERO */}
      <section className='relative overflow-hidden bg-gradient-to-br from-[rgb(11_37_69)] via-[rgb(19_49_92)] to-[rgb(9_104_114)] text-white'>
        <div className='absolute inset-0 opacity-[0.12] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:22px_22px]' />
        <div className='relative max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16'>
          <Link href='/shop' className='text-xs font-semibold text-slate-300 hover:text-white'>← Continue browsing products</Link>
          <h1 className='font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-bold tracking-tight mt-4'>
            Request a Quotation
          </h1>
          <p className='mt-3 max-w-2xl text-sm sm:text-base text-slate-200 leading-relaxed'>
            Wholesale rates, OEM branding and freight estimates straight from our Sialkot factory.
          </p>
          <div className='mt-6 flex flex-wrap gap-2 text-xs font-semibold'>
            {[
              [Clock, 'Reply within 24 hours'],
              [ShieldCheck, 'ISO 13485 & CE'],
              [Globe2, 'Ships worldwide'],
            ].map(([Icon, text]) => {
              const I = Icon as typeof Clock
              return (
                <span key={text as string} className='inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 border border-white/15 backdrop-blur'>
                  <I size={13} /> {text as string}
                </span>
              )
            })}
          </div>
        </div>
      </section>

      <div className='max-w-7xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start'>
        {/* FORM */}
        <div className='lg:col-span-8'>
          {submitted ? (
            <div className='bg-white rounded-3xl border border-slate-200 shadow-sm text-center py-20 px-6 space-y-4'>
              <div className='w-20 h-20 mx-auto rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600'>
                <CheckCircle2 size={40} />
              </div>
              <h2 className='text-2xl sm:text-3xl font-extrabold text-slate-900'>Quotation request received</h2>
              <p className='text-sm text-slate-600 max-w-md mx-auto leading-relaxed'>
                Our export sales desk will review your list and send a formal proposal within 24 hours.
              </p>
              <div className='pt-4 flex flex-wrap justify-center gap-3'>
                <Link href='/shop' className='bg-accent hover:bg-accent-dark text-white text-xs font-bold px-6 py-3 rounded-full transition-colors'>Browse more products</Link>
                <button onClick={() => setSubmitted(false)} className='bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-6 py-3 rounded-full transition-colors'>Submit another inquiry</button>
              </div>
            </div>
          ) : (
            <form id='rfq-form' onSubmit={handleSubmit(onSubmit)} className='space-y-6'>
              <Step n={1} title='Your details' hint='Who should we send the quotation to?'>
                <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                  <Field label='Full name *' error={errors.fullName?.message}>
                    <input {...register('fullName')} placeholder='Dr. John Smith' autoComplete='name' className={input} />
                  </Field>
                  <Field label='Business email *' error={errors.email?.message}>
                    <input type='email' {...register('email')} placeholder='procurement@hospital.com' autoComplete='email' className={input} />
                  </Field>
                  <Field label='Company / hospital *' error={errors.organization?.message}>
                    <input {...register('organization')} placeholder='Global Medical Supplies Ltd.' autoComplete='organization' className={input} />
                  </Field>
                  <Field label='Destination country *' error={errors.country?.message}>
                    <input {...register('country')} placeholder='e.g. United Kingdom' autoComplete='country-name' className={input} />
                  </Field>
                </div>
              </Step>

              <Step n={2} title='What do you need?' hint='Choose the order type, volume and products.'>
                <div className='space-y-6'>
                  <div>
                    <span className='block text-xs font-bold text-slate-700 mb-2'>Inquiry type</span>
                    <div className='grid grid-cols-2 gap-2'>
                      {ORDER_TYPES.map(t => (
                        <button
                          type='button' key={t} onClick={() => setValue('orderType', t)}
                          className={`px-3 py-3 rounded-xl border text-xs font-semibold text-left transition-colors ${
                            orderType === t ? 'border-accent bg-accent/5 text-accent-dark ring-1 ring-accent' : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                          }`}
                        >{t}</button>
                      ))}
                    </div>
                  </div>

                  <Field label='Estimated order volume' error={errors.volumeTier?.message}>
                    <select {...register('volumeTier')} className={input}>
                      {VOLUME_TIERS.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </Field>

                  <div>
                    <span className='block text-xs font-bold text-slate-700 mb-2'>
                      Product categories {listed.length > 0 ? '(optional)' : '*'}
                    </span>
                    <div className='flex flex-wrap gap-2'>
                      {CATEGORIES_LIST.map(cat => {
                        const on = selectedCategories.includes(cat)
                        return (
                          <button
                            type='button' key={cat} onClick={() => toggleCategory(cat)} aria-pressed={on}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border text-xs font-semibold transition-colors ${
                              on ? 'bg-accent border-accent text-white' : 'bg-white border-slate-300 text-slate-700 hover:border-accent'
                            }`}
                          >
                            {on && <CheckCircle2 size={13} />}{cat}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </Step>

              <button
                type='submit' disabled={loading}
                className='lg:hidden w-full bg-accent hover:bg-accent-dark text-white font-bold py-4 rounded-full shadow-lg flex items-center justify-center gap-2 text-sm disabled:opacity-50'
              >
                <Send size={15} />{loading ? 'Submitting…' : 'Submit quotation request'}
              </button>
            </form>
          )}
        </div>

        {/* SUMMARY SIDEBAR */}
        <aside className='lg:col-span-4 space-y-6 lg:sticky lg:top-24'>
          <div className='bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden'>
            <div className='px-6 py-4 border-b border-slate-100 flex items-center justify-between'>
              <h3 className='font-bold text-slate-900'>Your quote</h3>
              <span className='text-xs font-bold text-accent-dark bg-accent/10 rounded-full px-2.5 py-1'>
                {listed.length} {listed.length === 1 ? 'product' : 'products'}
              </span>
            </div>

            {listed.length === 0 ? (
              <div className='px-6 py-10 text-center'>
                <PackageOpen className='mx-auto text-slate-300' size={36} />
                <p className='text-sm text-slate-500 mt-3'>No products added yet.</p>
                <Link href='/shop' className='inline-flex items-center gap-1 mt-3 text-xs font-bold text-accent hover:text-accent-dark'>
                  Browse the catalogue <ArrowRight size={13} />
                </Link>
              </div>
            ) : (
              <ul className='divide-y divide-slate-100 max-h-[340px] overflow-y-auto'>
                {listed.map(i => (
                  <li key={i.id} className='flex items-center gap-3 px-6 py-3'>
                    <div className='w-12 h-12 shrink-0 rounded-lg bg-slate-100 overflow-hidden relative'>
                      <Image src={i.image || '/uploads/products/Forceps.png'} alt='' fill sizes='48px' className='object-contain p-1' />
                    </div>
                    <div className='flex-1 min-w-0'>
                      <Link href={`/product/${i.slug}`} className='block text-xs font-semibold text-slate-800 truncate hover:text-accent-dark'>{i.name}</Link>
                      <div className='mt-1.5 inline-flex items-center border border-slate-200 rounded-lg'>
                        <button type='button' aria-label='Decrease quantity' onClick={() => updateQty(i.id, i.qty - 1)} className='p-1.5 hover:bg-slate-100 rounded-l-lg'><Minus size={11} /></button>
                        <span className='px-2.5 text-xs font-bold min-w-[28px] text-center'>{i.qty}</span>
                        <button type='button' aria-label='Increase quantity' onClick={() => updateQty(i.id, i.qty + 1)} className='p-1.5 hover:bg-slate-100 rounded-r-lg'><Plus size={11} /></button>
                      </div>
                    </div>
                    <button type='button' aria-label={`Remove ${i.name}`} onClick={() => removeItem(i.id)} className='p-2 text-slate-400 hover:text-red-500'><Trash2 size={15} /></button>
                  </li>
                ))}
              </ul>
            )}

            {!submitted && (
              <div className='hidden lg:block p-6 border-t border-slate-100'>
                <button
                  type='submit' form='rfq-form' disabled={loading}
                  className='w-full bg-accent hover:bg-accent-dark text-white font-bold py-3.5 rounded-full shadow-md flex items-center justify-center gap-2 text-sm disabled:opacity-50 transition-colors'
                >
                  <Send size={15} />{loading ? 'Submitting…' : 'Submit quotation request'}
                </button>
                <p className='text-[11px] text-slate-500 text-center mt-3'>No payment needed. We reply with pricing within 24 hours.</p>
              </div>
            )}
          </div>

          <div className='bg-slate-900 text-white rounded-3xl p-6 space-y-4 text-xs'>
            <h3 className='text-base font-bold'>Prefer to talk?</h3>
            <a href='tel:+923406218274' className='flex items-center gap-3 text-slate-300 hover:text-white'><Phone size={15} className='text-accent-light' /> +92 340-6218274 (WhatsApp)</a>
            <a href='mailto:sales@submedortho.com' className='flex items-center gap-3 text-slate-300 hover:text-white'><Mail size={15} className='text-accent-light' /> sales@submedortho.com</a>
            <a href='https://www.instagram.com/submedortho' target='_blank' rel='noopener noreferrer' className='flex items-center gap-3 text-slate-300 hover:text-white'><Instagram size={15} className='text-accent-light' /> @submedortho</a>
            <div className='flex items-center gap-3 text-slate-300'><MapPin size={15} className='text-accent-light' /> Sialkot, Punjab, Pakistan</div>
            <ul className='pt-4 border-t border-slate-800 space-y-2 text-[11px] text-slate-400'>
              {['ISO 9001:2015 & ISO 13485:2016', 'Free sample evaluation on volume contracts', 'Certificate of Origin (COO) support'].map(t => (
                <li key={t} className='flex items-center gap-2'><CheckCircle2 size={13} className='text-emerald-400' />{t}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}
