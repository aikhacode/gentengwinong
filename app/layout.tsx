import type {Metadata} from 'next';
import './globals.css'; // Global styles
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'UD. Genteng Mas Winong | Produsen Genteng Kualitas Super',
  description: 'Produsen Tangan Pertama Genteng Kualitas Super Asli Winong, Maospati, Magetan. Garansi 5 Tahun, Melayani COD (Bayar di Tempat), Pengrajin Langsung.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="id" className={`${inter.variable} ${plusJakarta.variable} scroll-smooth`}>
      <body suppressHydrationWarning className="bg-slate-50 text-slate-800 font-sans antialiased">{children}</body>
    </html>
  );
}
