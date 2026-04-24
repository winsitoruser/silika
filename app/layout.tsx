import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import './leaflet.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Web3Provider from '@/components/Web3Provider'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const jakarta = Plus_Jakarta_Sans({ 
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin'], 
  variable: '--font-jakarta' 
})

export const metadata: Metadata = {
  title: 'SILIKA - Silica Sand Mining & RWA Tokenization',
  description: 'Tokenized silica sand mining operations backed by 197M+ tons of verified reserves. Stake SILIKA tokens and earn real yield from industrial-grade SiO\u2082 production.',
  themeColor: '#03161A',
  openGraph: {
    title: 'SILIKA - Silica Sand Mining & RWA Tokenization',
    description: 'Real World Asset tokenization of silica sand mining. Earn real yield from verified mineral production.',
    url: 'https://silikaproject.com',
    siteName: 'SILIKA Project',
    images: [
      {
        url: 'https://silikaproject.com/images/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@silikaproject',
    title: 'SILIKA - Silica Sand Mining & RWA Tokenization',
    description: 'Real World Asset tokenization of silica sand mining. Earn real yield from verified mineral production.',
    images: ['https://silikaproject.com/images/og-image.jpg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="bg-boil-dark text-white font-inter antialiased">
        <Web3Provider>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1 pt-20">
              {children}
            </main>
            <Footer />
          </div>
          <div className="fixed inset-0 bg-energy-glow pointer-events-none" />
        </Web3Provider>
      </body>
    </html>
  )
}
