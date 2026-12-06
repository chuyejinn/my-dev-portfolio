'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslations } from 'next-intl';
import { RESUME_AVAILABLE, RESUME_PATH } from '@/lib/site';

/**
 * Résumé download link. While no PDF is published (RESUME_AVAILABLE = false)
 * the button stays visible, and clicking it shows a short notice instead.
 */
export function ResumeButton({
  className,
  children,
  onNavigate,
}: {
  className?: string;
  children: React.ReactNode;
  onNavigate?: () => void;
}) {
  const t = useTranslations('nav');
  const [notice, setNotice] = useState(false);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(false), 2800);
    return () => window.clearTimeout(timer);
  }, [notice]);

  return (
    <>
      <a
        className={className}
        href={RESUME_PATH}
        download={RESUME_AVAILABLE || undefined}
        onClick={(event) => {
          if (!RESUME_AVAILABLE) {
            event.preventDefault();
            setNotice(true);
            return;
          }
          onNavigate?.();
        }}
      >
        {children}
      </a>
      {/* portalled to <body>: animated ancestors would otherwise trap position: fixed */}
      {notice &&
        createPortal(
          <span className='toast' role='status' aria-live='polite'>
            {t('resumeMissing')}
          </span>,
          document.body,
        )}
    </>
  );
}
