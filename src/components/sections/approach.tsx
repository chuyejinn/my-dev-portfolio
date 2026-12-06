import { useTranslations } from 'next-intl';

type ApproachItem = {
  key: string;
  title: string;
  description: string;
  examples: string[];
};

export function Approach() {
  const t = useTranslations('about.approach');
  const items = t.raw('items') as ApproachItem[];

  return (
    <section id='about' className='section' aria-labelledby='approach-title'>
      <div className='frame grid12'>
        <div className='section__head' data-reveal>
          <h2 id='approach-title' className='section__title'>
            {t('title')}
          </h2>
          <p className='section__lead'>{t('lead')}</p>
        </div>
        {items.map((item, index) => (
          <article
            key={item.key}
            className='approach__item'
            data-reveal
            style={{ '--reveal-delay': `${index * 140}ms` } as React.CSSProperties}
          >
            <h3 className='approach__title'>{item.title}</h3>
            <p className='approach__desc'>{item.description}</p>
            <ul className='approach__examples'>
              {item.examples.map((example) => (
                <li key={example}>{example}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
