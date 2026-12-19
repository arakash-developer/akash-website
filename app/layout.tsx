import type { Metadata, Viewport } from 'next';
import { Figtree } from 'next/font/google';
import { asset } from '@/lib/releases';
import './globals.css';

// Geometric sans that matches the Revnar guide's type
const figtree = Figtree({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-figtree' });

export const metadata: Metadata = {
  title: 'Akash: YouTube TV on your PC, controlled from your phone',
  description:
    'Akash turns your Windows PC into a YouTube TV screen you control from your phone. Clipboard sync, file transfer, sound and display control, power buttons and automatic updates.',
  icons: { icon: asset('/favicon.ico'), apple: asset('/assets/icon.png') },
  openGraph: {
    title: 'Akash',
    description: 'YouTube TV on your PC, controlled from your phone.',
    images: [asset('/assets/icon.png')]
  }
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F9F1ED' },
    { media: '(prefers-color-scheme: dark)', color: '#121212' }
  ],
  width: 'device-width',
  initialScale: 1
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={figtree.variable}>
      <body>{children}</body>
    </html>
  );
}
