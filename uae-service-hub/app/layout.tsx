import type { Metadata } from 'next'
import { Cairo, Josefin_Sans, Work_Sans } from 'next/font/google'
import Script from 'next/script'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { RequestCallProvider } from '@/components/RequestCallModal'
import Fab from '@/components/Fab'
import LeadTracker from '@/components/LeadTracker'
import './globals.css'

const josefin = Josefin_Sans({
  subsets: ['latin'],
  variable: '--font-josefin',
  weight: ['400', '700'],
  display: 'swap',
})

const workSans = Work_Sans({
  subsets: ['latin'],
  variable: '--font-work',
  weight: ['400', '600'],
  display: 'swap',
})

// Arabic pages only (see globals.css, html[lang="ar"]). Not preloaded, so
// English pages never download it.
const cairo = Cairo({
  subsets: ['arabic'],
  variable: '--font-ar',
  weight: ['400', '600', '700'],
  display: 'swap',
  preload: false,
})

export const metadata: Metadata = {
  title: 'Cleaning Services Dubai & UAE | Madinat Alhaya Building Cleaning Services',
  description:
    'Cleaning services Dubai, Abu Dhabi & Sharjah. Villa cleaning, sofa cleaning, carpet cleaning, marble polishing, office cleaning across 7 UAE Emirates. Same-day service. Call +971 55 127 5545.',
  keywords: [
    'cleaning services Dubai', 'cleaning company Dubai', 'cleaning services UAE',
    'deep cleaning Dubai', 'professional cleaning services Dubai', 'cleaning company in Dubai',
    'cleaning services Abu Dhabi', 'cleaning services Sharjah', 'home cleaning services Dubai',
    'villa deep cleaning Dubai', 'sofa cleaning Dubai', 'carpet cleaning Dubai',
    'marble polishing Dubai', 'office cleaning Dubai', 'apartment cleaning Dubai',
    'mattress cleaning Dubai', 'curtain cleaning Dubai',
    'house cleaning Dubai', 'move in move out cleaning Dubai', 'same-day cleaning Dubai',
    'cleaning services Ajman', 'cleaning services RAK', 'cleaning services Fujairah',
    'cleaning services Umm Al Quwain', 'eco-friendly cleaning Dubai', 'cleaning services UAE',
  ],
  verification: {
    google: 'kcRs3u_-iV5Ou0Op2OAvNBajnVhBwo3epUrUm0gEKCg',
  },
  // Geo targeting — UAE/Dubai
  other: {
    'geo.region': 'AE-DU',
    'geo.placename': 'Dubai, United Arab Emirates',
    'geo.position': '25.2048;55.2708',
    'ICBM': '25.2048, 55.2708',
    'language': 'en-AE',
    'content-language': 'en-AE',
  },
  alternates: {
    canonical: 'https://servedubai.ae',
    languages: {
      'en-AE': 'https://servedubai.ae',
      'x-default': 'https://servedubai.ae',
    },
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
  openGraph: {
    title: 'Cleaning Services Dubai & UAE | Madinat Alhaya Building Cleaning Services',
    description:
      'Cleaning services Dubai, Abu Dhabi & Sharjah. Villa cleaning, sofa cleaning, carpet cleaning, marble polishing, office cleaning across 7 UAE Emirates.',
    url: 'https://servedubai.ae',
    siteName: 'Madinat Alhaya Building Cleaning Services',
    locale: 'en_AE',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-AE" className={`${josefin.variable} ${workSans.variable} ${cairo.variable}`} data-theme="light" suppressHydrationWarning>
      <head />

      {/* GTM — head script */}
      <Script
        id="gtm-script"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-5MXKNSJ4');`,
        }}
      />

      {/* Metricool web analytics. lazyOnload: loads after the page is idle so it does not slow it down. */}
      <Script
        id="metricool-tracker"
        strategy="lazyOnload"
        dangerouslySetInnerHTML={{
          __html: `function loadScript(a){var b=document.getElementsByTagName("head")[0],c=document.createElement("script");c.type="text/javascript",c.src="https://tracker.metricool.com/resources/be.js",c.onreadystatechange=a,c.onload=a,b.appendChild(c)}loadScript(function(){beTracker.t({hash:"bfa12fed0c531c708128347dbbbfdffb"})});`,
        }}
      />

      <body className="min-h-screen flex flex-col theme-body">
        {/* GTM — noscript fallback (body start) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5MXKNSJ4"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>

        <RequestCallProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <Fab />
          <LeadTracker />
        </RequestCallProvider>
      </body>
    </html>
  )
}
