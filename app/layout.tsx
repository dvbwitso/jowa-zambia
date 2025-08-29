import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { AuthProvider } from '@/contexts/AuthContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'JOWA - Job Opportunities Worldwide in Africa | Zambia\'s Premier Job Marketplace',
  description: 'JOWA connects Zambian job seekers, recruiters, and consulting companies. Find jobs, hire talent, or offer consulting services with transparent ZMW pricing and local expertise.',
  keywords: ['jobs zambia', 'recruitment zambia', 'consulting zambia', 'zambian jobs', 'job marketplace africa', 'ZMW jobs', 'lusaka jobs'],
  authors: [{ name: 'JOWA Team' }],
  creator: 'JOWA',
  publisher: 'JOWA',
  metadataBase: new URL('https://jowa-zambia.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_ZM',
    url: 'https://jowa-zambia.com',
    title: 'JOWA - Zambia\'s Premier Job Marketplace',
    description: 'Connect with opportunities in Zambia. Whether you\'re seeking jobs, hiring talent, or offering consulting services, JOWA is your trusted platform.',
    siteName: 'JOWA',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'JOWA - Job Opportunities Worldwide in Africa',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JOWA - Zambia\'s Premier Job Marketplace',
    description: 'Connect with opportunities in Zambia. Jobs, talent, and consulting services.',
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
  manifest: '/manifest.json',
  other: {
    'msapplication-TileColor': '#f97316',
    'theme-color': '#f97316',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1 pt-16">
              {children}
            </main>
            <Footer />
          </div>
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}