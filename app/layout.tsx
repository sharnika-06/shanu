import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import Navbar from '@/components/layout/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'MindCart - Smart Shopping',
  description: 'A mindful shopping experience with Focus and Explore modes.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'MindCart',
  },
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-gray-50 dark:bg-gray-950 transition-colors duration-300`}>
        <Providers>
          <Navbar />
          <main className="mx-auto max-w-7xl px-4 sm:px-6 pb-20 md:pb-8 pt-6">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
