import type { Metadata } from 'next';
import './globals.css';

// 제목·설명·키워드 등 언어별 메타데이터는 src/app/[locale]/layout.tsx의 generateMetadata에서 설정
export const metadata: Metadata = {
  metadataBase: new URL('https://my-dev-portfolio-one-omega.vercel.app'),
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}