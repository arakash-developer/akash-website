import type { Metadata, Viewport } from 'next';
import { Albert_Sans } from 'next/font/google';
import { asset } from '@/lib/releases';
import './globals.css';

// Brand font from the Akash guide
const albert = Albert_Sans({ subsets: ['latin'], weight: ['300', '400', '500', '600', '700', '800'], variable: '--font-albert' });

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
    <html lang="en" className={albert.variable}>
      <body>{children}</body>
    </html>
  );
}
