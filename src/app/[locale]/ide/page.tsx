import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { VSCodeLayout } from '@/components/vscode/vscode-layout';

type Props = {
  params: Promise<{ locale: string }>;
};

// 같은 내용을 다른 형태로 보여주는 화면이라 검색엔진에는 기본 화면을 대표로 알림
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return {
    alternates: { canonical: locale === 'ko' ? '/' : `/${locale}` },
    robots: { index: false, follow: true },
  };
}

// VS Code 형태로 포트폴리오 보기 (헤더의 </> 버튼으로 전환)
export default async function IdePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <VSCodeLayout />;
}
