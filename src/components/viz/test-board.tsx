import { useTranslations } from 'next-intl';
import { Check } from 'lucide-react';

/** OLIVE YOU: 10 weather-condition routine tests, each cell checks off in turn. */
export function TestBoard({
  total = 10,
  passed = 10,
  compact = false,
  revealed = false,
}: {
  total?: number;
  passed?: number;
  compact?: boolean;
  /** true inside the dialog, which mounts after the page observer has run */
  revealed?: boolean;
}) {
  const t = useTranslations('viz.tests');

  return (
    <div
      className={`tests${compact ? ' tests--compact' : ''}${revealed ? ' is-in' : ''}`}
      data-reveal={revealed ? undefined : ''}
    >
      <ol
        className='tests__grid'
        aria-label={`${t('title')} · ${t('passed', { passed, total })}`}
      >
        {Array.from({ length: total }, (_, i) => (
          <li
            key={i}
            className={`tests__cell${i < passed ? ' is-pass' : ''}`}
            style={{ '--i': i } as React.CSSProperties}
          >
            <Check aria-hidden />
            {!compact && (
              <span className='tests__label'>{t('cell', { n: i + 1 })}</span>
            )}
          </li>
        ))}
      </ol>
      {!compact && (
        <p className='tests__summary'>{t('passed', { passed, total })}</p>
      )}
    </div>
  );
}

/** The 7 skin metrics the analysis reads from a face photo. */
export function MetricChips({ revealed = false }: { revealed?: boolean }) {
  const t = useTranslations('viz.tests');
  const metrics = t.raw('metrics') as string[];

  return (
    <div
      className={`metric-chips${revealed ? ' is-in' : ''}`}
      data-reveal={revealed ? undefined : ''}
    >
      <p className='metric-chips__title'>{t('metricsTitle')}</p>
      <ul>
        {metrics.map((metric, i) => (
          <li key={metric} style={{ '--i': i } as React.CSSProperties}>
            {metric}
          </li>
        ))}
      </ul>
    </div>
  );
}
