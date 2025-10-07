import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'DivineFlow',
  description: 'A comprehensive management suite for modern temples.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light" style={{
      scrollBehavior: 'smooth'
    }}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-cormorant antialiased bg-gradient-to-br from-temple-bg-primary via-sandalwood-cream to-ivory-white min-h-screen">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
