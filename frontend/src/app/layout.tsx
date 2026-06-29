import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import { ThemeProvider } from './ThemeProvider';

export const metadata: Metadata = {
  title: 'Voto Aberto - Transparência Política',
  description: 'Plataforma de transparência política: acompanhe o que seus representantes fizeram e deixaram de fazer',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" data-theme="dark">
      <body className="flex min-h-screen flex-col">
        <ThemeProvider>
          <Navbar />
          <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6">
            {children}
          </main>
          <footer className="border-t py-6 text-center text-sm" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg)' }}>
            <p className="font-semibold" style={{ color: 'var(--link)' }}>Voto Aberto</p>
            <p style={{ color: 'var(--muted)' }}>Dados públicos baseados em informações oficiais do governo brasileiro.</p>
            <p style={{ color: 'var(--muted)' }}>Plataforma de transparência política — 2026</p>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
