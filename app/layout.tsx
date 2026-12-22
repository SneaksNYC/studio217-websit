import type { Metadata } from 'next'
import { Familjen_Grotesk, Source_Serif_4 } from 'next/font/google'
import './globals.css'

const displayFont = Familjen_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-familjen',
})

const textFont = Source_Serif_4({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-source-serif',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://studio217.ai'),
  title: {
    default: 'Studio217: AI automation and customer service for travel',
    template: '%s | Studio217',
  },
  description:
    'Studio217 is an AI automation agency based in NYC that builds AI-powered customer service tools for travel agencies and tour operators. We build what we use ourselves.',
  keywords: [
    'AI automation agency',
    'AI customer service',
    'travel agency automation',
    'AI tools for travel agents',
    'AI operator tools',
    'travel tech AI',
    'customer service automation',
    'AI chatbot travel',
    'NYC AI agency',
  ],
  authors: [{ name: 'Studio217', url: 'https://studio217.ai' }],
  creator: 'Studio217',
  publisher: 'Studio217',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://studio217.ai',
    siteName: 'Studio217',
    title: 'Studio217: AI automation and customer service for travel',
    description:
      'Studio217 is an AI automation agency based in NYC that builds AI-powered automation and customer service tools for travel agencies and tour operators. We build what we use ourselves.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Studio217: AI automation and customer service for travel',
    description:
      'Studio217 builds AI-powered tools for travel agencies and tour operators. Built by practitioners, for practitioners.',
    creator: '@STUDIO217ai',
  },
}

const ORG_DESCRIPTION =
  'Studio217 is an AI automation agency in New York, NY that builds AI automation and customer service tools for travel agencies and tour operators.'

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://studio217.ai/#organization',
      name: 'Studio217',
      url: 'https://studio217.ai/',
      description: ORG_DESCRIPTION,
      foundingDate: '2023',
      slogan: 'We build what we use ourselves.',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'New York',
        addressRegion: 'NY',
        addressCountry: 'US',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        email: 'hello@studio217.ai',
      },
      knowsAbout: [
        'AI automation',
        'customer service automation',
        'travel agency technology',
        'AI chatbots',
        'workflow automation',
        'tour operator software',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://studio217.ai/#website',
      url: 'https://studio217.ai/',
      name: 'Studio217',
      inLanguage: 'en-US',
      publisher: { '@id': 'https://studio217.ai/#organization' },
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${displayFont.variable} ${textFont.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
