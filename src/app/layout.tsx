import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'LuxeThreads | Modern Fashion for Every Wardrobe',
  description:
    'Discover curated collections of contemporary clothing, accessories, and essentials for every style at LuxeThreads.',
  openGraph: {
    title: 'LuxeThreads | Modern Fashion for Every Wardrobe',
    description:
      'Discover curated collections of contemporary clothing, accessories, and essentials for every style at LuxeThreads.',
    url: 'https://agentic-9ee9b0b8.vercel.app',
    siteName: 'LuxeThreads',
    locale: 'en_US',
    type: 'website',
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="bg-stone-50">
      <body className={`${inter.className} antialiased text-stone-900`}>
        {children}
      </body>
    </html>
  );
}
