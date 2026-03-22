import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Zafran Barber | Premium Men\'s Grooming Dubai — DIFC',
  description: 'Dubai\'s premier luxury barbershop in DIFC. Signature haircuts, royal hot towel shaves, beard sculpting, and VIP grooming packages. Traditional craft meets modern precision.',
  keywords: [
    'barbershop Dubai',
    'luxury barber Dubai',
    'men grooming Dubai',
    'haircut DIFC Dubai',
    'hot towel shave Dubai',
    'beard grooming Dubai',
    'premium barber Dubai',
    'Zafran Barber',
    'best barber Dubai',
    'men salon Dubai',
  ],
  authors: [{ name: 'Zafran Barber Dubai' }],
  creator: 'Zafran Barber',
  publisher: 'Zafran Barber',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: 'https://zafran-barber.vercel.app',
  },
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    url: 'https://zafran-barber.vercel.app',
    siteName: 'Zafran Barber',
    title: 'Zafran Barber | Premium Men\'s Grooming Dubai',
    description: 'Dubai\'s premier luxury barbershop in DIFC. Signature haircuts, royal hot towel shaves, and VIP grooming packages.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1200&q=80',
        width: 1200,
        height: 630,
        alt: 'Zafran Barber Dubai',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zafran Barber | Premium Men\'s Grooming Dubai',
    description: 'Dubai\'s premier luxury barbershop in DIFC.',
    images: ['https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1200&q=80'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700;1,900&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        {/* GA4 Placeholder */}
        {/* <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script> */}
      </head>
      <body>{children}</body>
    </html>
  )
}
