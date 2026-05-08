import './globals.css'

export const metadata = {
  metadataBase: new URL('https://yourdomain.com'),
  title: {
    default: 'Lumina Studio — Creative Design Agency',
    template: '%s | Lumina Studio',
  },
  description:
    'Lumina Studio is a premium creative design agency specializing in brand identity, web design, and digital experiences that captivate audiences.',
  keywords: [
    'creative agency',
    'brand identity',
    'web design',
    'UI/UX design',
    'digital marketing',
    'Jaipur design agency',
    'India',
  ],
  authors: [{ name: 'Lumina Studio' }],
  creator: 'Lumina Studio',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://yourdomain.com',
    siteName: 'Lumina Studio',
    title: 'Lumina Studio — Creative Design Agency',
    description:
      'Premium creative design agency specializing in brand identity and digital experiences.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Lumina Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lumina Studio — Creative Design Agency',
    description: 'Premium creative design agency.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://yourdomain.com',
  },
  verification: {
    google: 'your-google-site-verification-token',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Structured Data - JSON-LD for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Lumina Studio',
              url: 'https://yourdomain.com',
              logo: 'https://yourdomain.com/logo.png',
              description:
                'Premium creative design agency specializing in brand identity, web design, and digital experiences.',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Jaipur',
                addressRegion: 'Rajasthan',
                addressCountry: 'IN',
              },
              sameAs: [
                'https://instagram.com/luminastudio',
                'https://twitter.com/luminastudio',
                'https://linkedin.com/company/luminastudio',
              ],
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+91-98765-43210',
                contactType: 'customer service',
                availableLanguage: ['English', 'Hindi'],
              },
            }),
          }}
        />
      </head>
      <body className="grain antialiased">
        {children}
      </body>
    </html>
  )
}
