import type { Metadata, Viewport } from 'next';
import { ClerkProvider } from '@clerk/nextjs';
import { dark } from '@clerk/themes';
import { Providers } from '@/components/Providers';
import { JsonLd } from '@/components/seo/JsonLd';
import { SITE, getSiteUrl, organizationJsonLd, websiteJsonLd } from '@/lib/seo';
import './globals.css';

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${SITE.name} | Beli Minuman Alkohol Original Jakarta — Whiskey, Vodka, Wine & Bir`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    'beli minuman alkohol online',
    'toko whiskey jakarta',
    'vodka original indonesia',
    'wine original jakarta',
    'gin soju bir dingin',
    'minuman alkohol 21+',
    'TIPIS2',
    'liquor store jakarta',
    'pengiriman minuman dingin',
  ],
  authors: [{ name: SITE.name, url: getSiteUrl() }],
  creator: SITE.name,
  publisher: SITE.name,
  category: 'shopping',
  classification: 'Liquor store',
  referrer: 'origin-when-cross-origin',
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    type: 'website',
    locale: SITE.locale,
    url: getSiteUrl(),
    siteName: SITE.name,
    title: `${SITE.name} | Beli Minuman Alkohol Original Jakarta`,
    description: SITE.description,
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: `${SITE.name} — toko minuman alkohol original Jakarta`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} | Minuman Alkohol Original Jakarta`,
    description: SITE.description,
    images: ['/opengraph-image'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/brand/tipis2-icon.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [{ url: '/brand/tipis2-icon.png', sizes: '180x180' }],
    shortcut: ['/favicon.ico'],
  },
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    title: SITE.name,
    statusBarStyle: 'black-translucent',
  },
  other: {
    'geo.region': 'ID-JK',
    'geo.placename': 'Jakarta',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-zinc-950 text-zinc-100 selection:bg-amber-500/30 selection:text-amber-200 antialiased min-h-screen">
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <ClerkProvider
          appearance={{
            theme: dark,
            variables: {
              colorPrimary: '#C5A059',
              colorPrimaryForeground: '#000000',
              borderRadius: '0.85rem',
            },
          }}
        >
          <Providers>{children}</Providers>
        </ClerkProvider>
      </body>
    </html>
  );
}
