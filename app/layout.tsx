import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Baloo_Paaji_2, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const baloo = Baloo_Paaji_2({
  subsets: ['latin', 'gurmukhi'],
  weight: ['600', '700', '800'],
  variable: '--font-baloo',
})
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
})

export const metadata: Metadata = {
  title: 'COMBO APP — Chamkaur Sahib Same Day Delivery',
  description:
    'Kirana, Manihari, Fashion, Shoes, Kites te Mega Combos — ik click te ghar bethe. COMBO APP (ComboKart) hun Chamkaur Sahib vich Same Day Delivery naal.',
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#1E40AF',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pa-Latn" className={`${baloo.variable} ${jakarta.variable} bg-background`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
