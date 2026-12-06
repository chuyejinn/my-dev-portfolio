import { useTranslations } from 'next-intl';
import { ArrowDown } from 'lucide-react';
import { EmailButton } from '@/components/common/email-button';
import { GITHUB_URL, RESUME_AVAILABLE, RESUME_PATH } from '@/lib/site';

/**
 * Who she is, in one screen: name and role on the left, what she does and the
 * actions on the right. The proof lives in the strengths section right below.
 */
export function Hero() {
  const t = useTranslations('hero');
  const nav = useTranslations('nav');
  const [rolePrefix, roleSuffix] = t('role').split('×');

  return (
    <section id='top' className='hero' aria-labelledby='hero-name'>
      <div className='frame grid12 hero__grid'>
        <div className='hero__id'>
          <h1 id='hero-name' className='hero__name rise rise--1'>
            {t('name')}
          </h1>
          <p className='hero__role rise rise--2'>
            {rolePrefix}
            {roleSuffix !== undefined && <mark>× {roleSuffix.trim()}</mark>}
          </p>
        </div>

        <div className='hero__side'>
          <p className='hero__desc rise rise--3'>{t('description')}</p>
          <div className='hero__actions rise rise--4'>
            {RESUME_AVAILABLE && (
              <a className='btn' href={RESUME_PATH} download>
                {t('downloadResume')}
                <small>PDF</small>
              </a>
            )}
            <span className='hero__links'>
              <a
                className='textlink'
                href={GITHUB_URL}
                target='_blank'
                rel='noopener noreferrer'
              >
                {t('viewGithub')}
              </a>
              <EmailButton label={t('sendEmail')} />
            </span>
          </div>
        </div>

        <a className='hero__next rise rise--4' href='#capabilities'>
          {nav('capabilities')}
          <ArrowDown aria-hidden />
        </a>
      </div>
    </section>
  );
}
