import type { Metadata, Viewport } from 'next';
import { Archivo, Source_Sans_3 } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Effects from '@/components/Effects';
import BackToTop from '@/components/BackToTop';
import JsonLd from '@/components/JsonLd';
import { SITE } from '@/lib/site';

// Self-hosted at build time by Next.js: no request to Google from your visitors' browsers.
const archivo = Archivo({ subsets: ['latin'], weight: ['500', '600', '700', '800'], variable: '--font-archivo', display: 'swap' });
const source = Source_Sans_3({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-source', display: 'swap' });

const DESCRIPTION =
  'Engineering, infrastructure and EPC contractor building power substations, telecom and fibre networks, pump stations and roads across India and Thailand.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Power, telecom, mechanical and civil engineering contractor`,
    template: `%s | ${SITE.name}`,
  },
  description: DESCRIPTION,
  applicationName: SITE.name,
  keywords: [
    'power substation contractor',
    'EPC contractor India',
    '11 KV 33 KV substation',
    'OFC fibre installation',
    'geotechnical investigation',
    'electrical contractor Haryana',
    'Rohtak',
    'Lucknow',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    locale: 'en_IN',
    url: '/',
    title: `${SITE.name} | ${SITE.tagline}`,
    description: DESCRIPTION,
  },
  twitter: { card: 'summary_large_image', title: `${SITE.name} | ${SITE.tagline}`, description: DESCRIPTION },
  robots: { index: true, follow: true },
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
};

export const viewport: Viewport = { themeColor: '#8E1218', width: 'device-width', initialScale: 1 };

// Without JavaScript nothing should stay hidden waiting for a scroll animation.
const NO_JS_CSS =
  '[data-anim],[data-stagger]>*{opacity:1!important;transform:none!important;clip-path:none!important;translate:none!important}' +
  '[data-anim="wipe"] img{scale:1!important}.w>span{transform:none!important;animation:none!important}' +
  '.hero .lead,.hero .cta{opacity:1!important;transform:none!important;animation:none!important}';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${source.variable}`}>
      <head>
        <noscript>
          <style>{NO_JS_CSS}</style>
        </noscript>
        <JsonLd />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Effects />
        <BackToTop />
      </body>
    </html>
  );
}
