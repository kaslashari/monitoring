'use client';
import Link from 'next/link';
import { SearchBar } from './search-bar';
import { ThemeToggle } from './theme-toggle';
import { LanguageToggle } from './language-toggle';
import { useLanguage } from './language-provider';

export function Header() {
  const { t } = useLanguage();
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b p-4">
      <div className="flex items-center gap-4">
        <div className="text-xl font-semibold">Agent Monitor</div>
        <nav className="hidden gap-4 md:flex">
          <Link href="/">{t('dashboard')}</Link>
          <Link href="/violations">{t('violations')}</Link>
          <Link href="/alerts">{t('alerts')}</Link>
        </nav>
      </div>
      <div className="flex flex-1 justify-center">
        <SearchBar />
      </div>
      <div className="flex items-center gap-2">
        <LanguageToggle />
        <ThemeToggle />
      </div>
    </header>
  );
}
