import { useTranslations } from 'next-intl';
import { CoursesToggle } from './courses-toggle';

type SkillCategory = { title: string; items: string[] };
type Certification = { name: string; org: string; date: string; status?: string };

export function SkillsEducation() {
  const t = useTranslations('skillsEducation');
  const skills = useTranslations('skills');
  const edu = useTranslations('education');
  const cert = useTranslations('certifications');

  const categories = Object.values(
    skills.raw('categories') as Record<string, SkillCategory>,
  );
  const courses = edu.raw('courses.items') as string[];
  const certifications = cert.raw('items') as Certification[];

  return (
    <section id='skills' className='section' aria-labelledby='skills-title'>
      <div className='frame grid12'>
        <div className='section__head' data-reveal>
          <h2 id='skills-title' className='section__title'>
            {t('title')}
          </h2>
          <p className='section__lead'>{skills('subtitle')}</p>
        </div>

        <div className='ledger' data-reveal>
          <h3 className='ledger__heading'>{skills('title')}</h3>
          <dl>
            {categories.map((category) => (
              <div key={category.title} className='ledger__row'>
                <dt>{category.title}</dt>
                <dd>
                  <ul className='chips-list chips-list--skills'>
                    {category.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          id='education'
          className='ledger'
          data-reveal
          style={{ '--reveal-delay': '140ms' } as React.CSSProperties}
        >
          <h3 className='ledger__heading'>{edu('title')}</h3>
          <dl>
            <div className='ledger__row'>
              <dt>{edu('major')}</dt>
              <dd>
                {edu('status')}
                <span className='ledger__sub'>{edu('period')}</span>
              </dd>
            </div>
            <div className='ledger__row'>
              <dt>{edu('coursesTitle')}</dt>
              <dd>
                <span className='ledger__sub ledger__sub--lead'>
                  {edu('coursesDescription')}
                </span>
                <CoursesToggle
                  courses={courses}
                  showLabel={edu('viewCourses')}
                  hideLabel={edu('hideCourses')}
                />
              </dd>
            </div>
          </dl>
        </div>

        <div
          id='certifications'
          className='ledger'
          data-reveal
          style={{ '--reveal-delay': '140ms' } as React.CSSProperties}
        >
          <h3 className='ledger__heading'>{cert('title')}</h3>
          <dl>
            {certifications.map((item) => (
              <div key={item.name} className='ledger__row'>
                <dt>{item.name}</dt>
                <dd>
                  {item.status ?? item.date}
                  <span className='ledger__sub'>
                    {item.org}
                    {item.status ? ` · ${item.date}` : ''}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
