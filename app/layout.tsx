import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CURIO — Spatial Archive & Live Social Marketplace',
  description: 'A next-generation social cataloging, peer-to-peer marketplace, and live auction platform.',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'CURIO',
  },
};

export const viewport: Viewport = {
  themeColor: '#09090b',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#09090b] text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}
