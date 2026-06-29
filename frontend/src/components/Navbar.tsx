'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useTheme } from '../app/ThemeProvider';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="sticky top-0 z-50 border-b-2 border-blue-600" style={{ backgroundColor: 'var(--bg)' }}>
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-lg font-bold" style={{ color: 'var(--text)' }}>
            <span className="text-blue-500">
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </span>
            Voto Aberto
          </Link>

          <button
            className="inline-flex items-center justify-center rounded-md p-2 md:hidden"
            style={{ color: 'var(--muted)' }}
            onClick={() => setOpen(!open)}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          <div className="hidden items-center gap-6 md:flex">
            <Link href="/presidentes" className="text-sm transition-colors hover:text-blue-400" style={{ color: 'var(--muted)' }}>
              Presidentes
            </Link>
            <Link href="/governadores" className="text-sm transition-colors hover:text-blue-400" style={{ color: 'var(--muted)' }}>
              Governadores
            </Link>
            <Link href="/deputados" className="text-sm transition-colors hover:text-blue-400" style={{ color: 'var(--muted)' }}>
              Deputados
            </Link>
            <Link href="/comparacao" className="text-sm transition-colors hover:text-blue-400" style={{ color: 'var(--muted)' }}>
              Comparar
            </Link>
            <button
              onClick={toggleTheme}
              className="rounded-lg p-2 transition-colors"
              style={{ color: 'var(--muted)' }}
              aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
            >
              {theme === 'dark' ? (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t pb-3 pt-2 md:hidden" style={{ borderColor: 'var(--border)' }}>
            <Link href="/presidentes" className="block rounded px-3 py-2 text-sm transition-colors" style={{ color: 'var(--muted)' }} onClick={() => setOpen(false)}>
              Presidentes
            </Link>
            <Link href="/governadores" className="block rounded px-3 py-2 text-sm transition-colors" style={{ color: 'var(--muted)' }} onClick={() => setOpen(false)}>
              Governadores
            </Link>
            <Link href="/deputados" className="block rounded px-3 py-2 text-sm transition-colors" style={{ color: 'var(--muted)' }} onClick={() => setOpen(false)}>
              Deputados
            </Link>
            <Link href="/comparacao" className="block rounded px-3 py-2 text-sm transition-colors" style={{ color: 'var(--muted)' }} onClick={() => setOpen(false)}>
              Comparar
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
