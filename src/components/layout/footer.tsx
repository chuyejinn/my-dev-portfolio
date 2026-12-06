import { useTranslations } from 'next-intl';

export function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className='site-footer'>
      <div className='frame'>
        <p>
          © {new Date().getFullYear()} {t('copyright')}
        </p>
      </div>
    </footer>
  );
}
