'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { EMAIL } from '@/lib/site';

/** Copies the address and confirms it; still a real mailto link without JavaScript. */
export function EmailButton({ label }: { label: string }) {
  const t = useTranslations('hero');
  const [copied, setCopied] = useState(false);

  return (
    <>
      <a
        className='textlink'
        href={`mailto:${EMAIL}`}
        onClick={(event) => {
          if (!navigator.clipboard) return;
          event.preventDefault();
          navigator.clipboard.writeText(EMAIL).then(
            () => {
              setCopied(true);
              window.setTimeout(() => setCopied(false), 2600);
            },
            () => {
              window.location.href = `mailto:${EMAIL}`;
            },
          );
        }}
      >
        {label}
      </a>
      <span className='copy-toast' role='status' aria-live='polite'>
        {copied ? t('emailCopied', { email: EMAIL }) : ''}
      </span>
    </>
  );
}
