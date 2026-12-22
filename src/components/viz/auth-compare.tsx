'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

/**
 * HOSPIN: toggle the traced request flow between before and after the fix.
 */
export function AuthCompare() {
  const t = useTranslations('viz.compare');
  const steps = t.raw('steps') as string[];
  const duplicate = Number(t.raw('duplicateIndex'));
  const [after, setAfter] = useState(false);

  return (
    <div className='compare' data-state={after ? 'after' : 'before'}>
      <div className='compare__head'>
        <p className='compare__title'>{t('title')}</p>
        <div className='segmented' role='group' aria-label={t('title')}>
          <button
            type='button'
            aria-pressed={!after}
            onClick={() => setAfter(false)}
          >
            {t('before')}
          </button>
          <button
            type='button'
            aria-pressed={after}
            onClick={() => setAfter(true)}
          >
            {t('after')}
          </button>
        </div>
      </div>

      <ol className='compare__steps'>
        {steps.map((step, i) => (
          <li
            key={step}
            className={i === duplicate ? 'is-duplicate' : undefined}
            aria-hidden={after && i === duplicate ? true : undefined}
          >
            {step}
          </li>
        ))}
      </ol>
      <p className='compare__removed' aria-live='polite'>
        {after ? t('removed') : ' '}
      </p>

      <p className='source-tag'>{t('note')}</p>
    </div>
  );
}
