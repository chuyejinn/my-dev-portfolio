'use client';

import { useTranslations } from 'next-intl';
import { motion, MotionConfig } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Download, Github, Mail } from 'lucide-react';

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

  const socialLinks = [
    {
      icon: Github,
      href: 'https://github.com/chuyejinn',
      label: 'GitHub',
      external: true,
    },
    {
      icon: Mail,
      href: 'mailto:chuyejin0403@naver.com',
      label: 'Email',
      external: false,
    },
  ];

  return (
    <MotionConfig reducedMotion='user'>
      <section className='relative min-h-screen flex items-center justify-center overflow-hidden pt-16'>
        <div className='container mx-auto px-4'>
          <div className='max-w-4xl mx-auto text-center'>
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
              className='text-3xl md:text-4xl lg:text-5xl font-bold gradient-text mb-6'
            >
              {t('role')}
            </motion.h2>

            {/* Description */}
            <motion.p
              {...reveal(2)}
              // whitespace-pre-line: 문구의 줄바꿈 유지 / break-keep: 단어 단위 줄바꿈
              className='text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 text-balance break-keep whitespace-pre-line'
            >
              {t('description')}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              {...reveal(3)}
              className='flex flex-col sm:flex-row items-center justify-center gap-4 mb-12'
            >
              <Button size='lg' variant='glass' className='glass-glow' asChild>
                <a href='/resume/yejin-chu-resume.pdf' download>
                  <Download className='mr-2 h-4 w-4' />
                  {t('downloadResume')}
                </a>
              </Button>

              <Button size='lg' variant='glass' asChild>
                <a
                  href='https://github.com/chuyejinn'
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  <Github className='mr-2 h-4 w-4' />
                  {t('viewGithub')}
                </a>
              </Button>
            </motion.div>

            {/* Social Links */}
            <div className='flex items-center justify-center gap-4'>
              {socialLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  {...reveal(4 + index * 0.5)}
                  className='relative group p-3 rounded-full liquid-glass hover:liquid-glass-elevated hover:scale-110 transition-[scale,background-color,box-shadow]'
                  aria-label={link.label}
                >
                  <link.icon className='h-5 w-5' />

                  <span className='absolute -bottom-8 left-1/2 -translate-x-1/2 px-3 py-1.5 text-xs rounded-lg liquid-glass-elevated opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap'>
                    {link.label}
                  </span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: BASE_DELAY + 6 * STAGGER }}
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
