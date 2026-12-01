'use client';

import { useTransition } from 'react';
import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import type { Locale } from '@/i18n/config';

/** 현재 언어, 바꿀 언어, 언어 전환 함수 (스크롤 위치와 #해시는 유지) */
export function useLocaleSwitch() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [isSwitching, startTransition] = useTransition();

  const nextLocale: Locale = locale === 'ko' ? 'en' : 'ko';

  const switchLocale = (next: Locale = nextLocale) => {
    if (next === locale) return;
    const hash = window.location.hash;
    startTransition(() => {
      router.replace(`${pathname}${hash}`, { locale: next, scroll: false });
    });
  };

  return { locale, nextLocale, switchLocale, isSwitching };
}
