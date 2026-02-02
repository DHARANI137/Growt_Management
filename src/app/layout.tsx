import type { Metadata } from 'next';
import './globals.css';

// Metadata must be in a server component
export const metadata: Metadata = {
  title: 'DivineFlow',
  description: 'A comprehensive management suite for modern temples.',
};

// This layout must render on client to avoid SSR errors with Firebase + localStorage
// The suppressHydrationWarning prevents warnings about SSR/hydration mismatches
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Don't render html/body - let client do it
  // This prevents jsdom from trying to initialize localStorage during SSR
  return (
    <html lang="en" className="light" style={{
      scrollBehavior: 'smooth'
    }} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="font-cormorant antialiased bg-gradient-to-br from-temple-bg-primary via-sandalwood-cream to-ivory-white min-h-screen" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
