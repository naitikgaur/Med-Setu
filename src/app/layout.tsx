import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#03363D',
};

const sans = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const SITE_URL = 'https://med-setu.netlify.app';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'MedSetu — Complete FMGE Preparation for Medical Students',
  description:
    'Free FMGE preparation by Naitik Library: previous-year papers as full mocks, 30 grand tests, 13,934 explained questions, short notes and 950 flashcards.',
  openGraph: {
    type: 'website',
    siteName: 'MedSetu by Naitik Library',
    title: 'MedSetu — Complete FMGE Preparation for Medical Students',
    description:
      'Previous-year FMGE papers as full mocks, 30 grand tests, a 13,934-question bank, short notes, mind maps and flashcards — free. By Naitik Library, New Delhi.',
    url: '/',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'MedSetu — complete FMGE preparation by Naitik Library' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MedSetu — Complete FMGE Preparation for Medical Students',
    description:
      'FMGE previous-year mocks, 30 grand tests, a 13,934-question bank, short notes, mind maps and flashcards. Free, no sign-up.',
    images: ['/og.png'],
  },
  robots: { index: true, follow: true },
  alternates: {
    types: {
      'application/rss+xml': [{ url: '/feed.xml', title: 'MedSetu Blog — new guides for FMGE students' }],
    },
  },
};

const ORG_JSONLD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'EducationalOrganization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Naitik Library',
      url: `${SITE_URL}/naitik-library/`,
      description:
        'Naitik Library is a study hall for medical students in Gautam Nagar, New Delhi, founded by Naitik Gaur. It publishes MedSetu, the complete free FMGE preparation platform for medical students.',
      founder: { '@type': 'Person', name: 'Naitik Gaur' },
      sameAs: [
        'https://www.instagram.com/naitiklibrary/',
        'https://chat.whatsapp.com/BAxhL36HFnvC3o8Rqp7q07',
      ],
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Gautam Nagar',
        addressLocality: 'New Delhi',
        addressRegion: 'Delhi',
        addressCountry: 'IN',
      },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+91-89209-22167',
        contactType: 'customer support',
        areaServed: 'IN',
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'MedSetu',
      alternateName: 'MedSetu by Naitik Library',
      description:
        'The complete FMGE preparation platform for medical students: previous-year papers as full mock tests, the MedSetu Test Series of 30 grand tests, subject-wise tests, a question bank of 13,934 questions, short notes with mind maps, flashcards and guides — with a detailed analysis after every test.',
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en',
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        {/* Google Tag (GTM-NQQV54GJ) — founder order 2026-11-25, pasted as
            given, first thing in <body> on every page (plain script tags:
            in a static export next/script only injects at runtime). */}
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-NQQV54GJ" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());`,
          }}
        />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSONLD) }}
        />
      </body>
    </html>
  );
}
