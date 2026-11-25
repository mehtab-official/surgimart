import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { CATALOGUES, getCatalogue } from '@/data/catalogues'
import { CatalogueViewer } from './viewer'

export const generateStaticParams = () => CATALOGUES.map(c => ({ slug: c.slug }))

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCatalogue((await params).slug)
  return { title: c ? `${c.title} Catalogue` : 'Catalogue', description: c?.blurb }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCatalogue((await params).slug)
  if (!c) notFound()
  return <CatalogueViewer slug={c.slug} title={c.title} count={c.count} text={c.text} />
}
