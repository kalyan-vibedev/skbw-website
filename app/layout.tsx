import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Sri Krishna Binding Works — Quality Notebooks & Binding Since 1996',
  description: 'Sri Krishna Binding Works (SKBW) — founded in 1996 by Yeggina Lakshmi Kantha Rao — is a notebook & binding manufacturer based in Vijayawada serving Andhra Pradesh & Telangana.',
  openGraph: {
    title: 'Sri Krishna Binding Works — Quality Notebooks & Binding Since 1996',
    description: 'Sri Krishna Binding Works (SKBW) — founded in 1996 by Yeggina Lakshmi Kantha Rao — is a notebook & binding manufacturer based in Vijayawada serving Andhra Pradesh & Telangana.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Sri Krishna Binding Works',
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
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
