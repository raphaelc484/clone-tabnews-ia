import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-family',
});

export const metadata = {
  title: {
    default: 'clone-tabnews-ia',
    template: '%s | clone-tabnews-ia',
  },
  description:
    'Clone do TabNews - Um lugar na internet para quem trabalha com tecnologia e precisa consumir conteúdos com valor concreto.',
  metadataBase: new URL('http://localhost:3000'),
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'clone-tabnews-ia',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
