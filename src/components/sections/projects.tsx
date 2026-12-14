import { useTranslations } from 'next-intl';
import { Plus } from 'lucide-react';
import { TestBoard } from '@/components/viz/test-board';

type ProjectRow = {
  title: string;
  description: string;
  role: string;
  period: string;
  teamSize: string;
  keyFigure: string;
  keyLabel: string;
};

const KEYS = ['hospin', 'olive_you', 'git_navigator', 'busmate'] as const;

export function Projects() {
  const t = useTranslations('projects');

  return (
    <section id='projects' className='section' aria-labelledby='projects-title'>
      <div className='frame grid12'>
        <div className='section__head' data-reveal>
          <h2 id='projects-title' className='section__title'>
            {t('title')}
          </h2>
          <p className='section__lead'>{t('subtitle')}</p>
        </div>

        <ul className='projects__list'>
          {KEYS.map((key, index) => {
            const project = t.raw(`items.${key}`) as ProjectRow;
            return (
              <li
                key={key}
                id={`project-${key}`}
                className='proj'
                data-reveal
                style={
                  { '--reveal-delay': `${index * 120}ms` } as React.CSSProperties
                }
              >
                <a
                  className='proj__open'
                  href={`#${key}`}
                  aria-haspopup='dialog'
                >
                  <h3 className='proj__title'>{project.title}</h3>
                  <span className='proj__body'>
                    <span className='proj__desc'>{project.description}</span>
                    <span className='proj__meta'>
                      <span>{project.period}</span>
                      <span>{project.role}</span>
                      <span>{project.teamSize}</span>
                    </span>
                  </span>
                  <span className='proj__key'>
                    {key === 'olive_you' && <TestBoard compact />}
                    <span className='proj__figure'>{project.keyFigure}</span>
                    <span className='proj__figure-label'>
                      {project.keyLabel}
                    </span>
                    <span className='proj__cta'>
                      {t('viewMore')}
                      <Plus aria-hidden />
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
