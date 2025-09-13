import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Navigation from '@/components/Navigation';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Mi Aplicación Simple',
  description: 'Una aplicación simple con Next.js',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        {/* Navegación en todas las páginas */}
        <Navigation />
        
        {/* Contenido principal */}
        <main className="min-h-screen bg-gray-50">
          {children}
        </main>
        
        {/* Footer simple */}
        <footer className="bg-blue-600 text-white py-4 text-center">
          <p>© 2024 Mi Aplicación Simple</p>
        </footer>
      </body>
    </html>
  );
}