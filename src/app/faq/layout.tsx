import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'FAQ – Surgical Instruments, Shipping & Certification',
  description: 'Answers on SubMedOrtho manufacturing, ISO 13485 / CE certification, MOQ, OEM, shipping and payment terms.',
  alternates: { canonical: '/faq' },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
