'use client';
import { useLanguage } from './language-provider';
import { Button } from './ui/button';

export function LanguageToggle() {
  const { language, toggle } = useLanguage();
  return (
    <Button variant="ghost" onClick={toggle} aria-label="Toggle language">
      {language === 'en' ? 'ES' : 'EN'}
    </Button>
  );
}
