import type { Metadata } from 'next';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://vertex1brokers.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Vertex 1 Brokers | The Future of Trading',
    template: '%s | Vertex 1 Brokers',
  },
  description: 'Vertex 1 Brokers is a modern brokerage specializing in currency, stocks, and options trading. Currently upgrading our platform with ultra-low latency execution and institutional-grade security. Join our exclusive Introducing Broker network.',
  keywords: [
    'Vertex 1 Brokers',
    'forex trading',
    'stock trading',
    'options trading',
    'currency trading',
    'introducing broker',
    'IB programme',
    'institutional trading',
    'trading platform',
    'financial services',
  ],
  authors: [{ name: 'Vertex 1 Brokers' }],
  creator: 'Vertex 1 Brokers',
  publisher: 'Vertex 1 Brokers',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Vertex 1 Brokers',
    title: 'Vertex 1 Brokers | The Future of Trading',
    description: 'Vertex 1 Brokers is a modern brokerage specializing in currency, stocks, and options trading. Currently upgrading our platform with ultra-low latency execution and institutional-grade security.',
    images: [
      {
        url: 'https://res.cloudinary.com/elementary-media/image/upload/v1764179348/Vertex1_Logo_PRIMARY_WHITE_on_transparent_BG_rdudof.png',
        width: 1200,
        height: 630,
        alt: 'Vertex 1 Brokers Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vertex 1 Brokers | The Future of Trading',
    description: 'Vertex 1 Brokers is a modern brokerage specializing in currency, stocks, and options trading. Currently upgrading our platform with ultra-low latency execution.',
    images: ['https://res.cloudinary.com/elementary-media/image/upload/v1764179348/Vertex1_Logo_PRIMARY_WHITE_on_transparent_BG_rdudof.png'],
    creator: '@vertex1brokers',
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
  verification: {
    // Add your verification codes here when available
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
    // yahoo: 'your-yahoo-verification-code',
  },
  alternates: {
    canonical: siteUrl,
  },
  category: 'Finance',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <meta name="theme-color" content="#020617" />
        <meta name="color-scheme" content="dark" />
      </head>
      <body>{children}</body>
    </html>
  );
}

