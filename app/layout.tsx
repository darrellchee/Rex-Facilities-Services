import type { Metadata } from 'next';
import { Inter, Manrope } from 'next/font/google';
import './globals.css';
import { businessName } from './site-config';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap'
});

export const metadata: Metadata = {
  metadataBase: new URL('https://rexpestcontrolservices.com.au'),
  title: `${businessName} | Cleaning & Pest Control`,
  description:
    'Professional cleaning and pest control across Sydney. Trusted local team for homes, offices, end of lease cleaning, and safe, effective pest treatments.',
  openGraph: {
    title: `${businessName} | Cleaning & Pest Control`,
    description:
      'Spotless spaces and pest-free peace of mind for Sydney homes and businesses.',
    type: 'website',
    locale: 'en_AU'
  },
  alternates: {
    canonical: '/'
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${manrope.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}
