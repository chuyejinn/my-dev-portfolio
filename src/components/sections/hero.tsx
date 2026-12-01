'use client';

import { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { StatCard } from '@/components/common/stat-card';
import { Check, Github, Mail } from 'lucide-react';

const EMAIL = 'chuyejin0403@naver.com';

// 첫 진입 시 위에서부터 하나씩 떠오르는 등장 애니메이션
// (헤더가 먼저 나온 뒤 BASE_DELAY부터 STAGGER 간격으로 순서대로)
const BASE_DELAY = 0.35;
const STAGGER = 0.22;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function reveal(order: number) {
  return {
    initial: { opacity: 0, y: 40, filter: 'blur(8px)' },
    animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
    transition: {
      duration: 0.8,
      delay: BASE_DELAY + order * STAGGER,
      ease: EASE_OUT,
    },
  };
}

export function Hero() {
  const t = useTranslations('hero');
  const [copied, setCopied] = useState(false);
  const stats = t.raw('stats') as {
    value: string;
    label: string;
    detail: string;
  }[];
  const copiedTimer = useRef<number | null>(null);

  // 메일 앱을 여는 것과 동시에 주소를 복사 (메일 앱이 설정되지 않은 PC 대비)
  const copyEmail = () => {
    navigator.clipboard
      ?.writeText(EMAIL)
      .then(() => {
        setCopied(true);
        if (copiedTimer.current) window.clearTimeout(copiedTimer.current);
        copiedTimer.current = window.setTimeout(() => setCopied(false), 2500);
      })
      .catch(() => {
        // 복사가 막힌 환경에서는 메일 앱 열기만 진행
      });
  };

  return (
    <MotionConfig reducedMotion='user'>
      <section className='relative min-h-screen flex items-start lg:items-center justify-center overflow-hidden pt-28 pb-24 lg:py-16'>
        <div className='container mx-auto px-4'>
          {/* 왼쪽: 소개 / 오른쪽: 수치 카드 (좁은 화면에서는 위아래로 쌓고 가운데 정렬) */}
          <div className='mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16'>
            <div className='text-center lg:text-left'>
              {/* Name */}
              <motion.h1
                {...reveal(0)}
                className='text-5xl md:text-7xl lg:text-8xl font-bold mb-4 tracking-tight'
              >
                {t('name')}
              </motion.h1>

              {/* Role */}
              <motion.h2
                {...reveal(1)}
                className='text-3xl md:text-4xl lg:text-[2.6rem] lg:whitespace-nowrap font-bold gradient-text mb-6'
              >
                {t('role')}
              </motion.h2>

              {/* Description */}
              <motion.p
                {...reveal(2)}
                // whitespace-pre-line: 문구의 줄바꿈 유지 / break-keep: 단어 단위 줄바꿈
                className='text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 mb-8 text-balance break-keep whitespace-pre-line'
              >
                {t('description')}
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                {...reveal(3)}
                className='relative flex flex-row flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4'
              >
                <Button
                  size='lg'
                  variant='glass'
                  className='glass-glow'
                  asChild
                >
                  <a
                    href='https://github.com/chuyejinn'
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    <Github className='mr-2 h-4 w-4' />
                    {t('viewGithub')}
                  </a>
                </Button>

                <Button size='lg' variant='glass' asChild>
                  <a href={`mailto:${EMAIL}`} onClick={copyEmail}>
                    <Mail className='mr-2 h-4 w-4' />
                    {t('sendEmail')}
                  </a>
                </Button>

                {/* 주소 복사 안내 */}
                <div
                  aria-live='polite'
                  className='pointer-events-none absolute left-1/2 top-full mt-3 -translate-x-1/2 lg:left-0 lg:translate-x-0'
                >
                  <AnimatePresence>
                    {copied && (
                      <motion.p
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className='flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs text-foreground liquid-glass-elevated'
                      >
                        <Check aria-hidden className='h-3.5 w-3.5 text-point' />
                        {t('emailCopied', { email: EMAIL })}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>

            {/* 수치 카드 */}
            <div className='grid grid-cols-2 gap-4'>
              {stats.map((stat, i) => (
                <motion.div key={stat.label} {...reveal(1 + i * 0.6)}>
                  <StatCard
                    value={stat.value}
                    label={stat.label}
                    detail={stat.detail}
                    delay={BASE_DELAY + (1 + i * 0.6) * STAGGER + 0.3}
                    className='h-full'
                  />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: BASE_DELAY + 5 * STAGGER }}
            className='hidden md:block absolute bottom-8 left-1/2 -translate-x-1/2'
          >
            <div className='flex flex-col items-center gap-2'>
              <span className='text-xs text-muted-foreground'>Scroll</span>

              <div className='w-6 h-10 rounded-full border-2 border-muted-foreground/50 flex justify-center pt-2'>
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                  }}
                  className='w-1.5 h-1.5 rounded-full bg-muted-foreground'
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}
