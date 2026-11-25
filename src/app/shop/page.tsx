import type { Metadata } from 'next'
import { getAllProducts } from '@/lib/products'
import { ShopClient } from './ShopClient'

export const metadata: Metadata = {
  title: 'Shop Surgical & Orthopedic Instruments',
  description: 'Browse stainless steel surgical, orthopedic, ENT, dental and veterinary instruments. Request bulk quotes with worldwide shipping.',
  alternates: { canonical: '/shop' }, // filtered URLs (?cat=, ?q=) canonicalise to /shop
}

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string; q?: string }>
}) {
  const sp = await searchParams
  const { products } = await getAllProducts({ limit: 5000 })
  
  return (
    <section>
      <ShopClient 
        initialProducts={products} 
        initialCategory={sp.cat} 
        initialQuery={sp.q} 
      />
    </section>
  )
}
