import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Sinar Abadi - Solusi Cepat & Terpercaya',
  description: 'Solusi cepat & terpercaya cahaya terang. Reservasi mudah, layanan profesional.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  )
}
