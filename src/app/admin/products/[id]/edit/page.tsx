import { prisma } from '@/lib/prisma'
export const dynamic = 'force-dynamic'
import { ProductForm } from '@/components/admin/ProductForm'
import { notFound } from 'next/navigation'
import { FALLBACK_PRODUCTS } from '@/lib/products'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import type { Product } from '@/types'

export default async function EditProductPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = await params
  let product: Product | null = null
  try {
    const dbProduct = await prisma.product.findUnique({
      where: { id }
    })
    if (dbProduct) {
      product = {
        ...dbProduct,
        oldPrice: dbProduct.comparePrice ?? undefined,
        createdAt: dbProduct.createdAt.toISOString(),
        updatedAt: dbProduct.updatedAt.toISOString(),
      }
    }
  } catch (err) {
    console.error('Prisma DB query failed in EditProductPage:', err)
  }

  if (!product) {
    product = FALLBACK_PRODUCTS.find(p => p.id === id || p.slug === id) || null
  }

  if (!product) notFound()

  return (
    <div className='space-y-6 max-w-4xl'>
      <Link href='/admin/products' className='inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-amber-400 transition-colors'>
        <ArrowLeft size={14} /> Back to Instruments
      </Link>

      <div>
        <h2 className='font-[family-name:var(--font-fraunces)] text-2xl font-bold text-white tracking-tight'>Edit Instrument Specification</h2>
        <p className='text-slate-400 text-sm'>Update specifications for {product.name}.</p>
      </div>

      <div className='bg-[#0b2239] p-6 rounded-[24px] border border-slate-800/80 shadow-md text-slate-200'>
        <ProductForm initialData={product} productId={product.id} />
      </div>
    </div>
  )
}
