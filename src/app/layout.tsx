import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Lora } from 'next/font/google'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Providers } from './providers'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { ParallaxScroll } from '@/components/ui/ParallaxScroll'
import { VariantSwitcher } from '@/components/ui/VariantSwitcher'
import { JsonLd } from '@/components/seo/JsonLd'
import { SITE_URL, SITE_NAME } from '@/lib/site'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta', display: 'swap' })
const lora = Lora({ subsets: ['latin'], variable: '--font-lora', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: SITE_NAME, locale: 'en_US', images: ['/images/image3.jpeg'] },
  twitter: { card: 'summary_large_image' },
  title: { default: 'SubMedOrtho — Premium Surgical Instruments', template: '%s | SubMedOrtho' },
  description: 'ISO-certified surgical instruments from Sialkot, Pakistan. Trusted by 200K+ medical professionals in 60+ countries.',
  keywords: ['surgical instruments', 'medical supplies', 'Sialkot', 'wholesale surgical', 'dental instruments'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' suppressHydrationWarning className={`${jakarta.variable} ${lora.variable}`}>
      <head>
        {/* restore saved variant before paint (no flash) */}
        <script dangerouslySetInnerHTML={{ __html: `try{var d=document.documentElement;['theme','layout','hero','nav','card','gradient','motion','font','parallax'].forEach(function(k){var v=localStorage.getItem(k);if(v)d.dataset[k]=v})}catch(e){}` }} />
      </head>
      <body className='font-jakarta antialiased min-h-screen flex flex-col overflow-x-hidden'>
        <JsonLd data={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: SITE_NAME,
          url: SITE_URL,
          logo: `${SITE_URL}/uploads/products/logo69.png`,
          email: 'sales@submedortho.com',
          address: { '@type': 'PostalAddress', addressLocality: 'Sialkot', addressCountry: 'PK' },
          sameAs: ['https://www.instagram.com/submedortho'],
          description: 'ISO 13485 certified manufacturer and exporter of surgical and orthopedic instruments from Sialkot, Pakistan.',
        }} />
        <Providers>
          <Navbar />
          <main className='flex-1'>{children}</main>
          <Footer />
          <ScrollReveal />
          <ParallaxScroll />
          {process.env.NEXT_PUBLIC_VARIANTS !== 'off' && <VariantSwitcher />}
        </Providers>
      </body>
    </html>
  )
}
