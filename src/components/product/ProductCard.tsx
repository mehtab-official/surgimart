'use client'

import { memo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, ShoppingCart } from 'lucide-react'
import { useWishlistStore, useCartStore } from '@/store'
import { StarRating } from '@/components/ui/StarRating'
import type { Product } from '@/types'
import { isVideoUrl } from '@/lib/media'

const BADGE_STYLES: Record<string, string> = {
  NEW: 'bg-blue-600 text-white',
  SALE: 'bg-emerald-600 text-white',
  HOT: 'bg-orange-500 text-white',
  BULK: 'bg-purple-600 text-white',
}

export const ProductCard = memo(function ProductCard({ product }: { product: Product }) {
  const { toggleItem, isInWishlist } = useWishlistStore()
  const addToCart = useCartStore(st => st.addItem)

  const inWishlist = isInWishlist(product.id)

  return (
      <div data-testid='product-card' className='group relative bg-white border border-slate-200 rounded-[28px] overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between'>     
      {/* Top Badges */}
      <div>
        {product.badge && (
          <span className={`absolute top-3 left-3 z-10 text-xs font-bold px-2.5 py-0.5 rounded-full ${BADGE_STYLES[product.badge] || 'bg-blue-600 text-white'}`}>
            {product.badge}
          </span>
        )}
        
        <button 
          onClick={() => toggleItem(product)} 
          data-testid='wishlist-btn'
          aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={inWishlist}
          className='absolute top-3 right-3 z-10 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white'
        >
          <Heart size={15} fill={inWishlist ? '#ef4444' : 'none'} color={inWishlist ? '#ef4444' : '#94a3b8'} />
        </button>

        {/* Product Image */}
        <Link href={`/product/${product.slug}`}>
          <div className='relative h-52 bg-slate-50 overflow-hidden flex items-center justify-center'>
            {isVideoUrl(product.images?.[0]) ? (
              <video 
                src={product.images[0]} 
                muted 
                playsInline 
                loop 
                className='w-full h-full object-cover p-2' 
              />
            ) : (
              <Image 
                src={product.images?.[0] || '/uploads/products/Forceps.png'} 
                alt={product.name} 
                fill 
                sizes='(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw'
          className='object-contain p-5 group-hover:scale-105 transition-transform duration-300' 
              
              
              />
            )}
          </div>
        </Link>

        {/* Product Details */}
        <div className='p-4 space-y-2'>
          
          <div className='flex flex-col items-start gap-1'>
            <span className='text-xs font-extrabold text-blue-600 uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded'>
              {product.category}
            </span>
            {product.sku && (
              <span className='text-xs text-slate-400 font-mono'>
                SKU: {product.sku}
              </span>
            )}
          </div>

          <Link href={`/product/${product.slug}`} data-testid='product-link'>
            <h3 className='text-sm font-bold text-slate-900 line-clamp-2 hover:text-blue-600 transition-colors leading-snug'>
              {product.name}
            </h3>
          </Link>

          <StarRating rating={product.rating} size="xs" />

          {/* Showcase Status / Rate Notice */}
          <div className='pt-1'>
            <div className='flex items-center gap-1.5 text-xs text-slate-700 font-semibold'>
              <span className={`w-2 h-2 rounded-full ${product.inStock ? 'bg-emerald-500' : 'bg-amber-500'}`} />
              <span>{product.inStock ? 'Direct Export & Wholesale Inquiry' : 'Made to Order / Bulk Inquiry'}</span>
            </div>
            <p className='text-xs text-slate-500 mt-0.5'>
              {product.inStock 
                ? 'Contact for bulk hospital rates & OEM specs' 
                : 'Custom batch manufacturing on request'}
            </p>
          </div>

        </div>
      </div>

      {/* Action Buttons: Request Quote & Details */}
      <div className='p-4 pt-0 space-y-2'>
        <div className='flex flex-col sm:flex-row gap-2 pt-2 border-t border-slate-100'>
          
          <button
            type='button'
            onClick={() => addToCart(product)}
            data-testid='add-to-cart'
            className='flex-1 min-h-[44px] bg-accent hover:bg-accent-dark text-white text-xs font-bold py-2.5 px-3 rounded-full transition-colors flex items-center justify-center gap-1.5 shadow-sm'
          >
            <ShoppingCart size={13} />
            <span>Buy</span>
          </button>

        </div>
      </div>

    </div>
  )
})
