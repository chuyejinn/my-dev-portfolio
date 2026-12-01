'use client';

import { useTheme } from 'next-themes';
import LiquidEther from '@/components/common/liquid-ether';

const LIGHT_COLORS = ['#1E5BB8', '#4A90D9', '#7CB5F7'];
const DARK_COLORS = ['#4A90D9', '#7CB5F7', '#A8D4FF'];

/**
 * 페이지 전체 뒤에 고정되는 유체 배경.
 * 화면에 고정(fixed)되어 스크롤해도 모든 섹션 뒤에 깔린다.
 * 마우스 이동은 엔진이 window에서 직접 받으므로 콘텐츠 위에서도 반응한다.
 */
export function SiteBackground() {
  const { resolvedTheme } = useTheme();
  const liquidColors = resolvedTheme === 'dark' ? DARK_COLORS : LIGHT_COLORS;

  return (
    <div
      aria-hidden
      // 산만하지 않도록 살짝 흐리게 (가장자리가 비지 않게 확대)
      className='pointer-events-none fixed inset-0 -z-10 scale-105 blur-[8px]'
    >
      <LiquidEther
        key={resolvedTheme}
        colors={liquidColors}
        mouseForce={8}
        autoDemo={true}
        autoSpeed={0.3}
        autoIntensity={1.4}
        resolution={0.5}
      />
    </div>
  );
}
