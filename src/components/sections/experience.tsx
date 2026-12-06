import { useTranslations } from 'next-intl';
import { DotField } from '@/components/viz/dot-field';

type Position = { role: string; period: string };

export function Experience() {
  const t = useTranslations('experience');
  const positions = t.raw('studentCouncil.positions') as Position[];
  const activities = t.raw('studentCouncil.activities') as string[];
  const achievements = t.raw('studentCouncil.achievements') as string[];
  const ot = useTranslations('viz.ot');
  const course = useTranslations('experience.course');
  const study = course.raw('study') as string[];

  return (
    <section id='experience' className='section' aria-labelledby='experience-title'>
      <div className='frame grid12'>
        <div className='section__head' data-reveal>
          <h2 id='experience-title' className='section__title'>
            {t('title')}
          </h2>
          <p className='section__lead'>{t('subtitle')}</p>
        </div>

        <article className='course' data-reveal aria-labelledby='course-title'>
          <div className='course__head'>
            <h3 id='course-title' className='course__name'>
              {course('name')}
            </h3>
            <p className='course__program'>{course('program')}</p>
            <p className='course__status'>
              <span className='course__badge'>{course('status')}</span>
              {course('period')}
            </p>
          </div>
          <div className='course__body'>
            <p className='course__desc'>{course('desc')}</p>
            <dl className='course__rows'>
              <div className='ledger__row'>
                <dt>{course('studyLabel')}</dt>
                <dd>
                  <ul className='chips-list'>
                    {study.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div className='ledger__row'>
                <dt>{course('outputLabel')}</dt>
                <dd>
                  <a className='textlink' href={`#${course('outputTarget')}`}>
                    {course('output')}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </article>

        <div className='org org--council' data-reveal>
          <h3 className='org__name'>{t('studentCouncil.name')}</h3>
          <span className='org__meta'>{t('studentCouncil.period')}</span>
        </div>

        <ol className='ladder' data-reveal aria-label={t('labels.roles')}>
          {positions.map((position) => (
            <li key={position.period}>
              <span className='ladder__year'>{position.period}</span>
              <span className='ladder__role'>{position.role}</span>
            </li>
          ))}
        </ol>

        <div className='ot'>
          <div className='ot__head' data-reveal>
            <span className='ot__figure' data-count>
              320
            </span>
            <p className='ot__title'>{ot('title')}</p>
          </div>
          <DotField count={320} legend={ot('legend')} className='dots--wide' />
        </div>

        <div className='exp__block' data-reveal>
          <h4>{t('labels.activities')}</h4>
          <ul>
            {activities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div
          className='exp__block'
          data-reveal
          style={{ '--reveal-delay': '140ms' } as React.CSSProperties}
        >
          <h4>{t('labels.achievements')}</h4>
          <ul>
            {achievements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
