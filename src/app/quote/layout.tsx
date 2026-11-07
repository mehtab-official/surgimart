import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Request a Quote',
  description: 'Request a bulk quotation for surgical and orthopedic instruments. Fast response from our Sialkot export team.',
  alternates: { canonical: '/quote' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
