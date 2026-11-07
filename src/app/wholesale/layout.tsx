import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Wholesale & Distributor Program',
  description: 'Wholesale pricing and OEM / private-label supply of surgical instruments for distributors and hospitals worldwide.',
  alternates: { canonical: '/wholesale' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
