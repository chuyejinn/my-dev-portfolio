import { useTranslations } from 'next-intl';
import { EMAIL, GITHUB_URL, RESUME_AVAILABLE, RESUME_PATH } from '@/lib/site';

export function Contact() {
  const t = useTranslations('contact');

  return (
    <section
      id='contact'
      className='closing on-field'
      aria-labelledby='contact-title'
    >
      <div className='frame grid12'>
        <h2 id='contact-title' className='closing__title' data-reveal>
          {t('closing')}
        </h2>
        <p className='closing__lead' data-reveal>
          {t('subtitle')}
        </p>
        <div className='closing__actions'>
          {RESUME_AVAILABLE && (
            <a className='btn btn--on-field' href={RESUME_PATH} download>
              {t('resume')}
              <small>PDF</small>
            </a>
          )}
          <a className='closing__link' href={`mailto:${EMAIL}`}>
            <span>{t('emailLabel')}</span>
            <strong className='textlink'>{t('email')}</strong>
          </a>
          <a
            className='closing__link'
            href={GITHUB_URL}
            target='_blank'
            rel='noopener noreferrer'
          >
            <span>{t('githubLabel')}</span>
            <strong className='textlink'>{t('github')}</strong>
          </a>
        </div>
      </div>
    </section>
  );
}
