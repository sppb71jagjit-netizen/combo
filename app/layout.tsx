import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Baloo_Paaji_2, Noto_Sans_Gurmukhi } from 'next/font/google'
import './globals.css'

const baloo = Baloo_Paaji_2({
  subsets: ['latin', 'gurmukhi'],
  weight: ['600', '700', '800'],
  variable: '--font-baloo',
})
const notoGurmukhi = Noto_Sans_Gurmukhi({
  subsets: ['gurmukhi'],
  weight: ['600', '700', '800'],
  variable: '--font-noto-gurmukhi',
})

export const metadata: Metadata = {
  title: 'COMBO APP — ਚਮਕੌਰ ਸਾਹਿਬ ਵਿੱਚ ਸੇਮ ਡੇ ਡਿਲੀਵਰੀ',
  description:
    'ਕਿਰਾਨਾ, ਮਨਿਹਾਰੀ, ਫ਼ੈਸ਼ਨ, ਜੁੱਤੀਆਂ, ਪਤੰਗ ਤੇ ਮੈਗਾ ਕੰਬੋ — ਇੱਕ ਕਲਿੱਕ \'ਤੇ ਘਰ ਬੈਠੇ। COMBO APP (ComboKart) ਹੁਣ ਚਮਕੌਰ ਸਾਹਿਬ ਵਿੱਚ ਸੇਮ ਡੇ ਡਿਲੀਵਰੀ ਨਾਲ।',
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
    <html lang="pa" className={`${baloo.variable} ${notoGurmukhi.variable} bg-background`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
