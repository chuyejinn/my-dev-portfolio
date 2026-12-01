'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { useLocaleSwitch } from '@/lib/use-locale-switch';
import { Button } from '@/components/ui/button';
import { Moon, Sun, Menu, X, Globe, CodeXml } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useFocusMode } from '@/lib/focus-mode';

export function Header() {
  const t = useTranslations('nav');
  const tTheme = useTranslations('theme');
  const { theme = 'dark', setTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [focusMode, setFocusMode] = useFocusMode();
  const {
    nextLocale,
    switchLocale,
    isSwitching: isSwitchingLocale,
  } = useLocaleSwitch();

  const navItems = [
    {
      href: '#about',
      label: t('about'),
    },
    {
      href: '#projects',
      label: t('projects'),
    },
    {
      href: '#personal-projects',
      label: t('personalProjects'),
    },
    {
      href: '#experience',
      label: t('experience'),
    },
    {
      href: '#skills',
      label: t('skills'),
    },
    {
      href: '#education',
      label: t('education'),
    },
    {
      href: '#contact',
      label: t('contact'),
    },
  ];

  return (
    <motion.header
      // 첫 진입 시 위에서 내려오며 등장 (히어로 요소들보다 먼저)
      initial={{ opacity: 0, y: -24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className='fixed top-0 left-0 right-0 z-50 p-4'
    >
      <div className='liquid-glass-elevated mx-auto max-w-7xl'>
        <div className='px-4'>
          <nav className='flex items-center justify-between h-14'>
            {/* Logo */}
            <Link
              href='/'
              className='text-xl font-bold gradient-text px-3 py-1 rounded-xl hover:liquid-glass-subtle transition-all whitespace-nowrap'
            >
              Yejin Chu
            </Link>

            {/* Desktop Navigation */}
            <div className='hidden md:flex items-center gap-1 p-1 rounded-xl liquid-glass-subtle'>
              {navItems.map((item) => (
                <Button
                  key={item.href}
                  variant='ghost'
                  size='sm'
                  asChild
                  className='text-muted-foreground hover:text-foreground rounded-lg'
                >
                  <a href={item.href}>{item.label}</a>
                </Button>
              ))}
            </div>

            {/* Actions */}
            <div className='flex items-center gap-2'>
              {/* View Switch: VS Code 형태로 보기 (/ide) */}
              <Link
                href='/ide'
                aria-label={t('ideView')}
                title={t('ideView')}
                className='hidden md:flex items-center rounded-xl p-2 text-muted-foreground transition-colors hover:text-foreground hover:liquid-glass-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
              >
                <CodeXml aria-hidden className='h-4 w-4' />
              </Link>

              {/* Language Switch: 지구본 + 바꿀 언어 */}
              <button
                type='button'
                onClick={() => switchLocale()}
                aria-label={t('switchLanguage')}
                title={t('switchLanguage')}
                disabled={isSwitchingLocale}
                className='flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground hover:liquid-glass-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60'
              >
                <Globe
                  aria-hidden
                  className={cn(
                    'h-4 w-4 transition-transform duration-500',
                    isSwitchingLocale && 'rotate-180'
                  )}
                />
                <span lang={nextLocale} className='uppercase'>
                  {nextLocale}
                </span>
              </button>

              {/* Focus Mode (Blur) Toggle */}
              <button
                type='button'
                role='switch'
                aria-checked={focusMode}
                aria-label={tTheme('focusMode')}
                title={tTheme('focusMode')}
                onClick={() => setFocusMode(!focusMode)}
                className='group flex items-center gap-2 rounded-xl px-2 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground hover:liquid-glass-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
              >
                <span className='hidden sm:inline'>Blur</span>
                <span
                  aria-hidden
                  className={cn(
                    'relative inline-flex h-5 w-9 shrink-0 items-center rounded-full border transition-colors duration-300',
                    focusMode
                      ? 'border-transparent bg-point shadow-[0_0_10px_color-mix(in_srgb,var(--gradient-mid)_55%,transparent)]'
                      : 'border-border bg-muted'
                  )}
                >
                  <span
                    className={cn(
                      'absolute left-0.5 h-3.5 w-3.5 rounded-full bg-white shadow-sm transition-transform duration-300',
                      focusMode ? 'translate-x-4' : 'translate-x-0'
                    )}
                  />
                </span>
              </button>

              {/* Theme Toggle */}
              <Button
                variant='ghost'
                size='icon'
                onClick={() => {
                  setTheme(theme === 'dark' ? 'light' : 'dark');
                }}
                className='text-muted-foreground hover:text-foreground rounded-xl hover:liquid-glass-subtle'
              >
                {theme === 'dark' ? (
                  <Sun className='h-4 w-4' />
                ) : (
                  <Moon className='h-4 w-4' />
                )}

                <span className='sr-only'>
                  {theme === 'dark' ? tTheme('light') : tTheme('dark')}
                </span>
              </Button>

              {/* Mobile Menu Toggle */}
              <Button
                variant='ghost'
                size='icon'
                className='md:hidden text-muted-foreground hover:text-foreground rounded-xl hover:liquid-glass-subtle'
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <X className='h-5 w-5' />
                ) : (
                  <Menu className='h-5 w-5' />
                )}
              </Button>
            </div>
          </nav>

          {/* Mobile Menu */}
          <div
            className={cn(
              'md:hidden overflow-hidden transition-all duration-300',
              mobileMenuOpen ? 'max-h-96 pb-4' : 'max-h-0'
            )}
          >
            <div className='flex flex-col gap-1 mt-2'>
              {navItems.map((item) => (
                <Button
                  key={item.href}
                  variant='ghost'
                  size='sm'
                  asChild
                  className='justify-start text-muted-foreground hover:text-foreground rounded-xl hover:liquid-glass-subtle'
                >
                  <a
                    href={item.href}
                    onClick={() => {
                      setMobileMenuOpen(false);
                    }}
                  >
                    {item.label}
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
