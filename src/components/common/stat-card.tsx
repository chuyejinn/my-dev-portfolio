'use client';

import { useEffect, useRef } from 'react';
import { animate } from 'framer-motion';
import { cn } from '@/lib/utils';

type StatCardProps = {
  /** "300+", "30%", "4년"처럼 숫자로 시작하는 값 (숫자 부분만 올라감) */
  value: string;
  label: string;
  detail?: string;
  /** 숫자가 올라가기 시작하는 시점(초) */
  delay?: number;
  className?: string;
};

export function StatCard({
  value,
  label,
  detail,
  delay = 0,
  className,
}: StatCardProps) {
  const numberRef = useRef<HTMLSpanElement>(null);
  const match = /^(\d+)(.*)$/.exec(value);
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : '';

  // 카드가 나타날 때 0부터 목표 숫자까지 올라가는 효과 (서버 렌더링 값은 최종 숫자)
  useEffect(() => {
    const el = numberRef.current;
    if (!el || target === null) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    el.textContent = '0';
    const controls = animate(0, target, {
      duration: 1.4,
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        el.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [target, delay]);

  return (
    <div
      className={cn(
        'liquid-glass flex flex-col justify-between gap-3 p-5 text-left md:p-6',
        className
      )}
    >
      <p className='text-4xl font-bold tracking-tight md:text-5xl'>
        <span className='gradient-text tabular-nums'>
          {target === null ? (
            value
          ) : (
            <>
              <span ref={numberRef}>{target}</span>
              {suffix}
            </>
          )}
        </span>
      </p>
      <div>
        <p className='font-semibold text-foreground break-keep'>{label}</p>
        {detail && (
          <p className='mt-1 text-sm text-muted-foreground break-keep'>
            {detail}
          </p>
        )}
      </div>
    </div>
  );
}
