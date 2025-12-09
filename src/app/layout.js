import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { Inter, Merriweather } from 'next/font/google';
import './globals.css';
import Providers from './providers';

const inter = Inter({ subsets: ['latin'] });

const merri_weather = Merriweather({
  variable: '--font-Merriweather',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata = {
  title: 'imaginary',
  description: 'Premium products at unbeatable prices',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <head>
        {/* from fontshare */}
        <link href="https://api.fontshare.com/v2/css?f[]=clash-display@200,300,400,500,600,700&display=swap" rel="stylesheet" />
      </head>
      <body className={`${inter.className} ${merri_weather.variable} min-h-screen bg-zinc-900 text-zinc-100`}>
        <Providers>
          <Navbar />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}