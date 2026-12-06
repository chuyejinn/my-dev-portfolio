import { useTranslations } from 'next-intl';
import { ArrowRight } from 'lucide-react';
import { DotField } from '@/components/viz/dot-field';

type SideProject = {
  title: string;
  description: string;
  role: string;
  period: string;
  tech: string[];
  features: string[];
};

export function PersonalProjects() {
  const t = useTranslations('personalProjects');
  const more = useTranslations('projects');
  const project = t.raw('items.festival-test') as SideProject;
  const viz = useTranslations('viz.festival');
  const facts = viz.raw('facts') as string[];

  return (
    <section
      id='personal-projects'
      className='section'
      aria-labelledby='side-project-title'
    >
      <div className='frame grid12'>
        <div className='section__head' data-reveal>
          <h2 id='side-project-title' className='section__title'>
            {t('title')}
          </h2>
          <p className='section__lead'>{t('subtitle')}</p>
        </div>
        <div className='side__figure' data-reveal>
          <p className='side__number' data-count>
            {t('figure')}
          </p>
          <p className='side__number-label'>{t('figureLabel')}</p>
          <p className='source-tag'>{t('figureSource')}</p>
          <DotField count={300} legend={viz('legend')} />
        </div>
        <article
          className='side__body'
          data-reveal
          style={{ '--reveal-delay': '140ms' } as React.CSSProperties}
        >
          <h3 className='side__title'>{project.title}</h3>
          <p className='side__meta'>
            <span>{project.period}</span>
            <span>{project.role}</span>
            <span>{project.tech.join(' · ')}</span>
          </p>
          <p className='side__desc'>{project.description}</p>
          <ul className='side__facts'>
            {facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          <a className='btn' href='#festival-test' aria-haspopup='dialog'>
            {more('viewMore')}
            <ArrowRight className='btn__arrow' aria-hidden size={18} />
          </a>
        </article>
      </div>
    </section>
  );
}
