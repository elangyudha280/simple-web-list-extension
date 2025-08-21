import type { Metadata } from 'next';
import { metadataConfig } from '@/config/metadata-config';
import { Noto_Sans } from 'next/font/google';
import './globals.css';

const notoSans = Noto_Sans({
  variable: '--font-notosans',
  subsets: ['latin'],
});

export const metadata: Metadata = metadataConfig;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${notoSans.variable} antialiased`}>{children}</body>
    </html>
  );
}
