'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Arrow } from '@/shared/assets/icons/Arrow';
import { cn } from '@/shared/lib/utils';
import { i18nConfig, type Locale } from '@/shared/config/i18n';

interface Language {
  code: Locale;
  label: string;
}

const languages: Language[] = i18nConfig.locales.map((locale) => ({
  code: locale,
  label: i18nConfig.localeLabels[locale],
}));

interface LanguageSwitcherProps {
  className?: string;
  currentLocale: Locale;
}

export function LanguageSwitcher({ className = '', currentLocale }: LanguageSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  const currentLang = languages.find((lang) => lang.code === currentLocale) || languages[0];
  const otherLanguages = languages.filter((lang) => lang.code !== currentLocale);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const handleLanguageSelect = (newLocale: Locale) => {
    setIsOpen(false);
    
    // Отримуємо поточний шлях без локалі
    const segments = pathname.split('/');
    const withoutLocale = segments.slice(2).join('/');
    
    // Створюємо новий шлях з новою локаллю
    const newPath = `/${newLocale}${withoutLocale ? `/${withoutLocale}` : ''}`;
    
    // Встановлюємо cookie для збереження вибору мови
    document.cookie = `i18next=${newLocale};path=/;max-age=31536000`;
    
    // Навігуємо на новий URL
    router.push(newPath);
  };

  return (
    <div ref={dropdownRef} className={cn('relative', className)}>
      <button
        type="button"
        onClick={handleToggle}
        aria-label="Change language"
        aria-expanded={isOpen}
        className="group flex items-center gap-1 text-base font-normal font-radio-canada leading-normal tracking-[0.34px] max-720:text-sm text-[var(--header-fg)]/90 transition-all duration-300 hover:[background-image:var(--gold)] hover:[-webkit-background-clip:text] hover:[background-clip:text] hover:[color:transparent]"
      >
        {currentLang.label}
        <Arrow 
          className={cn(
            'w-3 h-3 text-[var(--header-fg)]/70 transition-all duration-300 group-hover:text-[#D5A23A]',
            isOpen && 'rotate-180'
          )} 
        />
      </button>

      <div
        className={cn(
          'absolute top-full left-0 mt-2 overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out',
          isOpen 
            ? 'opacity-100 max-h-40 pointer-events-auto' 
            : 'opacity-0 max-h-0 pointer-events-none'
        )}
      >
        <div className="flex flex-col gap-1">
          {otherLanguages.map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => handleLanguageSelect(lang.code)}
              className="text-base font-normal font-radio-canada leading-normal tracking-[0.34px] max-720:text-sm text-[var(--header-fg)]/90 transition-colors duration-300 hover:[background-image:var(--gold)] hover:[-webkit-background-clip:text] hover:[background-clip:text] hover:[color:transparent] text-left"
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
