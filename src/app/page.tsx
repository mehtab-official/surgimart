import type { Metadata } from 'next'
import { HeroSwitch } from '@/components/homepage/HeroVariants'
import { FeaturedProducts } from '@/components/homepage/FeaturedProducts'
import { QualitySequence } from '@/components/homepage/QualitySequence'
import { EventsSection } from '@/components/homepage/EventsSection'
import { Testimonials } from '@/components/homepage/Testimonials'
import { NewsletterSection } from '@/components/homepage/NewsletterSection'
import { CategoriesGrid } from '@/components/homepage/CategoriesGrid'

export const revalidate = 60

export const metadata: Metadata = {
  title: { absolute: 'SubMedOrtho — ISO 13485 Surgical & Orthopedic Instruments Manufacturer, Sialkot' },
  description: 'Manufacturer and exporter of surgical, orthopedic, ENT and dental instruments. ISO 13485 & CE certified. OEM, wholesale and custom orders shipped worldwide.',
  alternates: { canonical: '/' },
}

export default function HomePage() {
  return (
    <div className='home-sections'>
      {/* 1. Hero Section (Precision Surgical Instruments Banner & RFQ CTAs) */}
      <HeroSwitch />

      {/* 2. Featured Hot Selling Products & 360 Video Boxes */}
      <FeaturedProducts />

      {/* 3. Primary Export Categories Showcase */}
      <CategoriesGrid />

      {/* 4. Quality Management as the Finishing Touch (5-Step CAD to Cleaning Process) */}
      <QualitySequence />

      {/* 5. Medical Expos & International Trade Fairs */}
      <EventsSection />

      {/* 6. Doctor & Foreign Surgeon Reviews */}
      <Testimonials />

      {/* 7. Newsletter & Export Updates */}
      <NewsletterSection />
    </div>
  )
}
