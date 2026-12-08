import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { PostHogProvider } from './providers';
import { SITE_URL, APP_URL } from '@/lib/site';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Reacly | Find Out Why Visitors Leave, and the Copy to Fix It",
    template: '%s | Reacly'
  },
  description: 'Reacly asks leaving visitors why they hesitated, in one tap, then its AI reads your live page and emails the exact copy to change. Under 7 KB, no cookies, free plan.',
  keywords: ['why visitors leave', "why visitors don't sign up", 'landing page conversion', 'exit intent survey', 'AI landing page audit', 'conversion copy fixes', 'website feedback widget', 'Hotjar alternative', 'Microsoft Clarity alternative'],
  authors: [{ name: 'Reacly' }],
  creator: 'Reacly',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'Reacly',
    title: "Reacly | Find Out Why Visitors Leave, and the Copy to Fix It",
    description: 'Visitors tap why they hesitated. Reacly reads your live page and emails the exact copy to fix it, then shows if it worked.',
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: 'Reacly Feedback Widget',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Reacly | Find Out Why Visitors Leave, and the Copy to Fix It",
    description: 'Visitors tap why they hesitated. Reacly reads your live page and emails the exact copy to fix it, then shows if it worked.',
    creator: '@reacly',
    images: [`${SITE_URL}/og-image.jpg`],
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
    canonical: SITE_URL,
  },
};

export const viewport = {
  themeColor: '#10B981',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Reacly',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Any',
  url: SITE_URL,
  description: 'Reacly asks leaving visitors why they hesitated, in one tap, then its AI reads your live page and emails the exact copy to change. Under 7 KB, no cookies, free plan.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD'
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-white text-gray-900 font-sans selection:bg-emerald-100 selection:text-emerald-900 min-h-screen flex flex-col" suppressHydrationWarning>
        <PostHogProvider>
          {children}
          {/* Reacly on Reacly: shows our own widget when NEXT_PUBLIC_REACLY_SITE_ID is set. */}
          {process.env.NEXT_PUBLIC_REACLY_SITE_ID && (
            <Script
              src={`${APP_URL}/widget.js`}
              data-site={process.env.NEXT_PUBLIC_REACLY_SITE_ID}
              strategy="afterInteractive"
            />
          )}
        </PostHogProvider>
      </body>
    </html>
  );
}
