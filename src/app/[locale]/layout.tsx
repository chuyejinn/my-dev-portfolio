import { NextIntlClientProvider } from 'next-intl';
import type { Metadata } from 'next';
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from 'next-intl/server';
import { notFound } from 'next/navigation';
import Script from 'next/script';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { isLocale, locales } from '@/i18n/config';
import { TooltipProvider } from '@/components/ui/tooltip';
import { FONT_STYLESHEET } from '@/lib/fonts';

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

// Marks the page as script-enabled before first paint, so scroll-reveal styles
// only hide content when the script that reveals it can actually run.
const JS_FLAG = "document.documentElement.classList.add('js')";

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <Script id='js-flag' strategy='beforeInteractive'>
          {JS_FLAG}
        </Script>
        <link rel='preconnect' href='https://cdn.jsdelivr.net' crossOrigin='' />
        <link rel='stylesheet' href={FONT_STYLESHEET} />
      </head>
      <body>
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider
            attribute='class'
            // 처음 방문은 다크 모드 (사용자가 바꾸면 그 선택을 기억)
            defaultTheme='dark'
            enableSystem={false}
            disableTransitionOnChange
          >
            <TooltipProvider>{children}</TooltipProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
