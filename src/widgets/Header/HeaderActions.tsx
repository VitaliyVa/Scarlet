'use client'

import { siteConfig } from "@/shared/config/site";
import { PhoneNumber } from "@/shared/assets/icons/PhoneNumber";
import { Calendar } from "@/shared/assets/icons/Calendar";
import { LanguageSwitcher } from "@/features/LanguageSwitcher";
import { useTranslation } from "@/shared/lib/i18n/client";
import type { Locale } from "@/shared/config/i18n";

interface HeaderActionsProps {
  className?: string;
  variant?: "desktop" | "mobile";
  locale: Locale;
}

export function HeaderActions({ className = "", locale }: HeaderActionsProps) {
  const { t } = useTranslation(locale, 'header');
  
  return (
    <div className={`flex items-center gap-4 border-[color:var(--header-fg)]/20 ${className}`}>
      <a
        href={`tel:${siteConfig?.contacts?.phone ?? ""}`}
        aria-label={t('ariaLabels.callUs')}
        className="group transition-all duration-300"
        suppressHydrationWarning
      >
        <PhoneNumber className="w-6 h-6 text-[var(--header-fg)]/80 transition-colors duration-300 group-hover:text-[#D5A23A]" />
      </a>
      <a href="#booking" aria-label={t('ariaLabels.openCalendar')} className="group transition-all duration-300" suppressHydrationWarning>
        <Calendar className="w-6 h-6 text-[var(--header-fg)]/80 transition-colors duration-300 group-hover:text-[#D5A23A]" />
      </a>
      <LanguageSwitcher currentLocale={locale} />
    </div>
  );
}
