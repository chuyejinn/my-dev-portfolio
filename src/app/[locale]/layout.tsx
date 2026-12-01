import { NextIntlClientProvider } from 'next-intl';
import type { Metadata } from 'next';
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from 'next-intl/server';
import { notFound } from 'next/navigation';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { isLocale, locales } from '@/i18n/config';
import { TooltipProvider } from '@/components/ui/tooltip';
import { CustomCursor } from '@/components/common/custom-cursor';
import { geistSans, geistMono } from '@/lib/fonts';

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const t = await getTranslations({ locale, namespace: 'meta' });
  const path = locale === 'ko' ? '/' : `/${locale}`;

  return {
    // absolute: 상위(루트) 레이아웃의 title template이 덧붙지 않도록
    title: {
      absolute: t('title'),
      template: t('titleTemplate'),
    },
    description: t('description'),
    keywords: t.raw('keywords') as string[],
    authors: [{ name: t('author') }],
    creator: t('author'),
    alternates: {
      canonical: path,
      languages: { ko: '/', en: '/en' },
    },
    openGraph: {
      type: 'website',
      locale: locale === 'ko' ? 'ko_KR' : 'en_US',
      siteName: t('siteName'),
      title: t('title'),
      description: t('description'),
      url: path,
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('shortDescription'),
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider
            attribute='class'
            // 처음 방문은 운영체제 설정과 관계없이 다크 모드 (사용자가 바꾸면 그 선택을 기억)
            defaultTheme='dark'
            enableSystem={false}
            disableTransitionOnChange
          >
            <TooltipProvider>
              <CustomCursor />
              <main>{children}</main>
            </TooltipProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}