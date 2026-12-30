import type { Metadata } from 'next';
import { Inter_Tight, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/context/ThemeContext';
import { LanguageProvider } from '@/context/LanguageContext';
import { AnalyticsLoader } from '@/components/AnalyticsLoader';
import { ConsentBanner } from '@/components/ConsentBanner';

const interTight = Inter_Tight({
  variable: '--font-inter-tight',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://mrminfotech.com'),
  title: {
    default: 'MRM InfoTech — Custom Websites, Booking Systems & Software Studio',
    template: '%s | MRM InfoTech',
  },
  description:
    'MRM InfoTech is an engineering studio in Sylhet, Bangladesh building custom websites, booking systems, e-commerce, and SaaS platforms for businesses in the US, UK, Canada, and Australia.',
  keywords: [
    'MRM InfoTech',
    'Custom Websites',
    'Booking Systems',
    'E-commerce Development',
    'Custom Software',
    'EduManage BD',
    'MediSheba BD',
    'Sylhet Bangladesh Software Studio',
  ],
  authors: [{ name: 'MRM InfoTech', url: 'https://mrminfotech.com' }],
  creator: 'MRM InfoTech',
  publisher: 'MRM InfoTech',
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
    type: 'website',
    locale: 'en_US',
    url: 'https://mrminfotech.com',
    siteName: 'MRM InfoTech',
    title: 'MRM InfoTech — Custom Websites, Booking Systems & Software Studio',
    description:
      'Hand-built websites, e-commerce, booking systems, and custom software from Sylhet, Bangladesh.',
    images: [{ url: '/banner.jpg', width: 1024, height: 390, alt: 'MRM InfoTech' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MRM InfoTech — Custom Websites, Booking Systems & Software Studio',
    description:
      'Hand-built websites, e-commerce, booking systems, and custom software from Sylhet, Bangladesh.',
    images: ['/banner.jpg'],
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    shortcut: '/favicon.svg',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="publisher" href="https://mrminfotech.com" />
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <link rel="preconnect" href="https://mrm-backend.vercel.app" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://mrm-backend.vercel.app" />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#0A1628] font-sans antialiased selection:bg-[#2563EB] selection:text-white"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <AnalyticsLoader />
        <ConsentBanner />
        <LanguageProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
