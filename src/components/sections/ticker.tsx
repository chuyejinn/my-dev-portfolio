import { useTranslations } from 'next-intl';

type SkillCategory = { title: string; items: string[] };

/** A slow band of the stack between the hero and the body; pauses on hover. */
export function Ticker() {
  const t = useTranslations('skills');
  const items = Object.values(
    t.raw('categories') as Record<string, SkillCategory>,
  ).flatMap((category) => category.items);

  const list = (hidden: boolean) => (
    <ul className='ticker__list' aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );

  return (
    <div className='ticker' role='region' aria-label={t('title')}>
      <div className='ticker__track'>
        {list(false)}
        {list(true)}
      </div>
    </div>
  );
}
