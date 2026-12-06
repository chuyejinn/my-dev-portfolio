import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';

export default function NotFound() {
  const t = useTranslations('notFound');
  const locale = useLocale();

  return (
    <main className='frame lost'>
      <p className='lost__code' aria-hidden='true'>
        404
      </p>
      <h1 className='section__title'>{t('title')}</h1>
      <p>{t('description')}</p>
      <p>
        <Link className='btn' href={`/${locale}`}>
          {t('backHome')}
        </Link>
      </p>
    </main>
  );
}
