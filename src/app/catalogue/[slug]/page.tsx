import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { CATALOGUES, getCatalogue } from '@/data/catalogues'
import { CatalogueViewer } from './viewer'

export const generateStaticParams = () => CATALOGUES.map(c => ({ slug: c.slug }))

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCatalogue((await params).slug)
  const title = c ? `${c.title} Surgical Instruments Catalogue (PDF & Bulk Supply)` : 'Surgical Instruments Catalogue'
  const description = c?.blurb || 'Download ISO 13485 certified surgical instrument catalogues from SubMedOrtho Sialkot, Pakistan.'
  return {
    title,
    description,
    keywords: [
      c?.title || 'Surgical Instruments',
      'surgical catalogue download',
      'wholesale medical supplies catalogue',
      'Sialkot surgical manufacturer catalogue',
      'hospital procurement catalogue',
    ],
    openGraph: {
      type: 'website',
      title,
      description,
    },
  }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCatalogue((await params).slug)
  if (!c) notFound()
  return <CatalogueViewer slug={c.slug} title={c.title} count={c.count} text={c.text} />
}
