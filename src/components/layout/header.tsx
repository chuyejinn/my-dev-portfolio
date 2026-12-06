'use client';

import { useState, useSyncExternalStore } from 'react';
import { useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import { CodeXml, Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { useLocaleSwitch } from '@/lib/use-locale-switch';
import { useFocusMode } from '@/lib/focus-mode';
import { RESUME_AVAILABLE, RESUME_PATH } from '@/lib/site';

const noopSubscribe = () => () => {};

export function Header() {
  const t = useTranslations('nav');
  const tTheme = useTranslations('theme');
  const hero = useTranslations('hero');
  const { resolvedTheme, setTheme } = useTheme();
  const [focusMode, setFocusMode] = useFocusMode();
  const [menuOpen, setMenuOpen] = useState(false);
  const { nextLocale, switchLocale, isSwitching } = useLocaleSwitch();

  // the stored theme is only known in the browser; render the dark default until mounted
  const mounted = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
  const isDark = mounted ? resolvedTheme !== 'light' : true;

  const links = [
    { href: '#capabilities', label: t('capabilities') },
    { href: '#projects', label: t('projects') },
    { href: '#experience', label: t('experience') },
    { href: '#skills', label: t('skillsEducation') },
    { href: '#contact', label: t('contact') },
  ];

  return (
    <header className='site-header'>
      <a className='skip-link' href='#main'>
        {t('skip')}
      </a>
      <div className='frame site-header__inner'>
        <a href='#top' className='site-header__name' aria-label={t('home')}>
          {hero('name')}
          <span>{hero('role')}</span>
        </a>

        <nav className='site-nav' aria-label={t('menu')}>
          <div className='site-nav site-nav__links'>
            {links.map((link) => (
              <a key={link.href} className='site-nav__link' href={link.href}>
                {link.label}
              </a>
            ))}
          </div>

          <div className='tools'>
            <Link
              href='/ide'
              className='tool tool--wide-only'
              aria-label={t('ideView')}
              title={t('ideView')}
            >
              <CodeXml aria-hidden />
            </Link>

            <button
              type='button'
              className='tool'
              onClick={() => switchLocale()}
              disabled={isSwitching}
              aria-label={t('switchLanguage')}
              title={t('switchLanguage')}
            >
              <Globe aria-hidden />
              <span lang={nextLocale}>{nextLocale.toUpperCase()}</span>
            </button>

            <button
              type='button'
              role='switch'
              className='tool'
              aria-checked={focusMode}
              aria-label={tTheme('focusMode')}
              title={tTheme('focusMode')}
              onClick={() => setFocusMode(!focusMode)}
            >
              <span>Blur</span>
              <span className='switch' aria-hidden />
            </button>

            <button
              type='button'
              className='tool'
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              aria-label={isDark ? t('lightMode') : t('darkMode')}
              title={isDark ? t('lightMode') : t('darkMode')}
            >
              {isDark ? <Sun aria-hidden /> : <Moon aria-hidden />}
            </button>

            <button
              type='button'
              className='tool menu-button'
              aria-expanded={menuOpen}
              aria-controls='mobile-menu'
              aria-label={t('menu')}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X aria-hidden /> : <Menu aria-hidden />}
            </button>
          </div>

          {RESUME_AVAILABLE && (
            <a className='btn btn--sm' href={RESUME_PATH} download>
              {t('resume')}
            </a>
          )}
        </nav>
      </div>

      <div
        id='mobile-menu'
        className='mobile-menu frame'
        data-open={menuOpen}
        hidden={!menuOpen}
      >
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
          {RESUME_AVAILABLE && (
            <li>
              <a href={RESUME_PATH} download onClick={() => setMenuOpen(false)}>
                {t('resume')}
              </a>
            </li>
          )}
        </ul>
      </div>
    </header>
  );
}
