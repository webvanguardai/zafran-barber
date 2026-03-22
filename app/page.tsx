import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import About from '@/components/About'
import Gallery from '@/components/Gallery'
import Testimonials from '@/components/Testimonials'
import Contact from '@/components/Contact'
import WhatsAppButton from '@/components/WhatsAppButton'
import Footer from '@/components/Footer'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BarberShop',
  name: 'Zafran Barber',
  description: "Dubai's premier luxury barbershop in DIFC. Signature haircuts, royal hot towel shaves, and VIP grooming packages.",
  url: 'https://zafran-barber.vercel.app',
  telephone: '+971500000000',
  email: 'hello@zafranbarber.ae',
  image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1200&q=80',
  priceRange: 'AED 150 – AED 800',
  currenciesAccepted: 'AED',
  paymentAccepted: 'Cash, Credit Card',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Gate Village 4, DIFC',
    addressLocality: 'Dubai',
    addressCountry: 'AE',
    postalCode: '000000',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 25.2131,
    longitude: 55.2796,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '22:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday'],
      opens: '10:00',
      closes: '21:00',
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '312',
  },
  hasMap: 'https://maps.google.com/?q=DIFC+Dubai',
  sameAs: [
    'https://instagram.com/zafranbarber',
  ],
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <About />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
