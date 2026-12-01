import type koMessages from '@/i18n/messages/ko.json';
import {
  ann,
  bold,
  com,
  ctrl,
  fn,
  heading,
  ind,
  key,
  kw,
  num,
  p,
  prop,
  q1,
  q2,
  str,
  strong,
  t,
  type,
  v,
  type CodeLine,
} from './tokens';

/** ko.json과 en.json은 구조가 같으므로 ko 타입을 공용으로 사용 */
export type Messages = typeof koMessages;

export const LINKS = {
  github: 'https://github.com/chuyejinn',
  email: 'chuyejin0403@naver.com',
  resume: '/resume/yejin-chu-resume.pdf',
};

const blank: CodeLine = [];

// ─────────────────────────── README.md (Hero) ───────────────────────────
function readme(m: Messages): CodeLine[] {
  const h = m.hero;
  return [
    [heading(`# ${h.name}`)],
    blank,
    [com('> '), bold(`**${h.role}**`)],
    blank,
    [t(h.description)],
    blank,
    [heading('## Links')],
    blank,
    [
      p('- '),
      p('['),
      t('GitHub'),
      p(']('),
      str(LINKS.github, LINKS.github),
      p(')'),
    ],
    [
      p('- '),
      p('['),
      t('Email'),
      p(']('),
      str(`mailto:${LINKS.email}`, `mailto:${LINKS.email}`),
      p(')'),
    ],
    [
      p('- '),
      p('['),
      t(h.downloadResume),
      p(']('),
      str(LINKS.resume, LINKS.resume),
      p(')'),
    ],
    blank,
    [heading('## Quick Start')],
    blank,
    [com('```bash')],
    [fn('git'), t(' clone '), str(`${LINKS.github}/my-dev-portfolio`)],
    [fn('pnpm'), t(' install '), p('&&'), t(' '), fn('pnpm'), t(' dev')],
    [com('```')],
  ];
}

// ─────────────────────────── src/about.ts ───────────────────────────
function about(m: Messages): CodeLine[] {
  const a = m.about;
  const lines: CodeLine[] = [
    [com('/**')],
    [com(` * ${a.title} — ${a.subtitle}`)],
    [com(' */')],
    [
      kw('import'),
      t(' '),
      kw('type'),
      t(' { '),
      type('Developer'),
      t(' } '),
      kw('from'),
      t(' '),
      str(q1('./types')),
      p(';'),
    ],
    blank,
    [
      kw('export'),
      t(' '),
      kw('const'),
      t(' '),
      v('developer'),
      p(': '),
      type('Developer'),
      t(' = {'),
    ],
    [ind(2), prop('name'), p(': '), str(q1(m.hero.name)), p(',')],
    [ind(2), prop('role'), p(': '), str(q1(m.hero.role)), p(',')],
    [ind(2), prop('strengths'), p(': [')],
  ];
  for (const h of Object.values(a.highlights)) {
    lines.push(
      [ind(4), p('{')],
      [ind(6), prop('title'), p(': '), strong(str(q1(h.title))), p(',')],
      [ind(6), prop('tag'), p(': '), str(q1(h.company)), p(',')],
      [ind(6), prop('summary'), p(': '), str(q1(h.description)), p(',')],
      [ind(6), prop('metrics'), p(': [')],
      ...h.metrics.map((x): CodeLine => [ind(8), str(q1(x)), p(',')]),
      [ind(6), p('],')],
      [ind(4), p('},')]
    );
  }
  lines.push(
    [ind(2), p('],')],
    blank,
    [ind(2), com(`// ${a.approach.title}`)],
    [ind(2), prop('approach'), p(': [')]
  );
  for (const item of a.approach.items) {
    lines.push(
      [ind(4), p('{')],
      [ind(6), prop('principle'), p(': '), strong(str(q1(item.title))), p(',')],
      [ind(6), prop('why'), p(': '), str(q1(item.description)), p(',')],
      [ind(6), prop('practice'), p(': [')],
      ...item.examples.map((x): CodeLine => [ind(8), str(q1(x)), p(',')]),
      [ind(6), p('],')],
      [ind(4), p('},')]
    );
  }
  lines.push(
    [ind(2), p('],')],
    [p('} '), kw('as'), t(' '), kw('const'), p(';')]
  );
  return lines;
}

// ─────────────────────────── src/projects.java ───────────────────────────
/** 프로젝트 이름 → Java 클래스 이름 (HOSPIN → Hospin, OLIVE YOU → OliveYou) */
function className(title: string) {
  return title
    .split(/[^A-Za-z0-9]+/)
    .filter(Boolean)
    .map((w) =>
      w === w.toUpperCase()
        ? w[0] + w.slice(1).toLowerCase()
        : w[0].toUpperCase() + w.slice(1)
    )
    .join('');
}

function javaStringList(name: string, items: string[]): CodeLine[] {
  return [
    [
      ind(4),
      kw('private static final'),
      t(' '),
      type('List'),
      p('<'),
      type('String'),
      p('> '),
      v(name),
      t(' = '),
      type('List'),
      p('.'),
      fn('of'),
      p('('),
    ],
    ...items.map(
      (x, i): CodeLine => [
        ind(8),
        str(q2(x)),
        p(i < items.length - 1 ? ',' : ''),
      ]
    ),
    [ind(4), p(');')],
  ];
}

function projects(m: Messages): CodeLine[] {
  const pr = m.projects;
  const lines: CodeLine[] = [
    [kw('package'), t(' dev.yejinchu.portfolio'), p(';')],
    blank,
    [kw('import'), t(' java.util.'), type('List'), p(';')],
    [kw('import'), t(' dev.yejinchu.annotation.'), p('*'), p(';')],
    blank,
    [com(`// ${pr.title}`)],
  ];
  for (const item of Object.values(pr.items)) {
    const detail = item.detail as {
      overview: string;
      tasks: string[];
      problemSolving?: Record<
        'problem' | 'analysis' | 'solution' | 'result',
        string
      >;
    };
    const github = 'github' in item ? (item.github as string) : undefined;
    lines.push(
      blank,
      [com('/**')],
      [com(` * ${item.description}`)],
      [com(' *')],
      [com(' * '), ann('@role'), com(` ${item.role}`)],
      [com(' * '), ann('@period'), com(` ${item.period}`)],
      [com(' */')],
      [
        ann('@Project'),
        p('('),
        v('name'),
        t(' = '),
        strong(str(q2(item.title))),
        p(', '),
        v('team'),
        t(' = '),
        str(q2(item.teamSize)),
        p(')'),
      ],
      [ann('@TechStack'), p('({')],
      [
        ind(4),
        ...item.tech.flatMap((x, i) => [
          str(q2(x)),
          p(i < item.tech.length - 1 ? ', ' : ''),
        ]),
      ],
      [p('})')],
      ...(github
        ? [
            [
              ann('@Repository'),
              p('('),
              str(q2(github), github),
              p(')'),
            ] as CodeLine,
          ]
        : []),
      [
        kw('public class'),
        t(' '),
        strong(type(className(item.title))),
        t(' {'),
      ],
      blank,
      [ind(4), com(`// ${pr.modal.overview}`)],
      ...detail.overview
        .split('\n\n')
        .flatMap((para, i): CodeLine[] => [
          ...(i > 0 ? [[ind(4), com('//')] as CodeLine] : []),
          [ind(4), com(`// ${para}`)],
        ]),
      blank,
      [ind(4), com(`// ${pr.modal.tasks}`)],
      ...javaStringList('TASKS', detail.tasks),
      blank,
      [ind(4), com(`// ${pr.modal.achievements}`)],
      ...javaStringList('RESULTS', item.achievements)
    );
    if (detail.problemSolving) {
      const ps = detail.problemSolving;
      lines.push(
        blank,
        [ind(4), com(`/** ${pr.modal.problemSolving} */`)],
        [
          ind(4),
          kw('public'),
          t(' '),
          type('Result'),
          t(' '),
          fn('troubleshoot'),
          p('() {'),
        ],
        [ind(8), com(`// ${pr.modal.problem}: ${ps.problem}`)],
        [ind(8), com(`// ${pr.modal.analysis}: ${ps.analysis}`)],
        [ind(8), com(`// ${pr.modal.solution}: ${ps.solution}`)],
        [
          ind(8),
          ctrl('return'),
          t(' '),
          type('Result'),
          p('.'),
          fn('of'),
          p('('),
          str(q2(ps.result)),
          p(');'),
        ],
        [ind(4), p('}')]
      );
    }
    lines.push([p('}')]);
  }
  return lines;
}

// ─────────────────────────── src/side-projects.js ───────────────────────────
function sideProjects(m: Messages): CodeLine[] {
  const sp = m.personalProjects;
  const lines: CodeLine[] = [
    [com(`// ${sp.title} — ${sp.subtitle}`)],
    blank,
    [kw('export'), t(' '), kw('const'), t(' '), v('sideProjects'), t(' = [')],
  ];
  for (const item of Object.values(sp.items)) {
    lines.push(
      [ind(2), p('{')],
      [ind(4), prop('title'), p(': '), strong(str(q1(item.title))), p(',')],
      [ind(4), prop('description'), p(': '), str(q1(item.description)), p(',')],
      [ind(4), prop('role'), p(': '), str(q1(item.role)), p(',')],
      [ind(4), prop('period'), p(': '), str(q1(item.period)), p(',')],
      [
        ind(4),
        prop('tech'),
        p(': ['),
        ...item.tech.flatMap((x, i) => [
          str(q1(x)),
          p(i < item.tech.length - 1 ? ', ' : ''),
        ]),
        p('],'),
      ],
      [ind(4), prop('features'), p(': [')],
      ...item.features.map((x): CodeLine => [ind(6), str(q1(x)), p(',')]),
      [ind(4), p('],')],
      [ind(4), com(`// ${sp.modal.tasks}`)],
      [ind(4), prop('tasks'), p(': [')],
      ...item.detail.tasks.map((x): CodeLine => [ind(6), str(q1(x)), p(',')]),
      [ind(4), p('],')],
      [ind(2), p('},')]
    );
  }
  lines.push(
    [p('];')],
    blank,
    [
      v('sideProjects'),
      p('.'),
      fn('forEach'),
      p('(('),
      v('project'),
      p(') '),
      kw('=>'),
      p(' {'),
    ],
    [
      ind(2),
      v('console'),
      p('.'),
      fn('log'),
      p('('),
      str('`🚀 ${'),
      v('project'),
      p('.'),
      prop('title'),
      str('}`'),
      p(');'),
    ],
    [p('});')]
  );
  return lines;
}

// ─────────────────────────── src/experience.yml ───────────────────────────
function experience(m: Messages): CodeLine[] {
  const e = m.experience;
  const sc = e.studentCouncil;
  return [
    [com(`# ${e.title}`)],
    [com(`# ${e.subtitle}`)],
    blank,
    [key('student_council'), p(':')],
    [ind(2), key('name'), p(': '), strong(str(sc.name))],
    [ind(2), key('organization'), p(': '), str(sc.organization)],
    [ind(2), key('period'), p(': '), str(sc.period)],
    blank,
    [ind(2), com(`# ${e.labels.roles}`)],
    [ind(2), key('positions'), p(':')],
    ...sc.positions.flatMap((pos): CodeLine[] => [
      [ind(4), p('- '), key('year'), p(': '), num(pos.period)],
      [ind(6), key('role'), p(': '), strong(str(pos.role))],
    ]),
    blank,
    [ind(2), com(`# ${e.labels.activities}`)],
    [ind(2), key('activities'), p(':')],
    ...sc.activities.map((x): CodeLine => [ind(4), p('- '), str(x)]),
    blank,
    [ind(2), com(`# ${e.labels.achievements}`)],
    [ind(2), key('achievements'), p(':')],
    ...sc.achievements.map((x): CodeLine => [ind(4), p('- '), str(x)]),
  ];
}

// ─────────────────────────── src/skills.json ───────────────────────────
function skills(m: Messages): CodeLine[] {
  const cats = Object.values(m.skills.categories);
  return [
    [p('{')],
    [ind(2), key(q2('$comment')), p(': '), str(q2(m.skills.subtitle)), p(',')],
    ...cats.map(
      (c, i): CodeLine => [
        ind(2),
        strong(key(q2(c.title))),
        p(': ['),
        ...c.items.flatMap((x, j) => [
          str(q2(x)),
          p(j < c.items.length - 1 ? ', ' : ''),
        ]),
        p(i < cats.length - 1 ? '],' : ']'),
      ]
    ),
    [p('}')],
  ];
}

// ─────────────────────────── src/education.md ───────────────────────────
function education(m: Messages): CodeLine[] {
  const e = m.education;
  return [
    [heading(`# ${e.title}`)],
    blank,
    [heading(`## ${e.university}`)],
    blank,
    [bold(`**${e.major}**`), t(` · ${e.period} · `), str(`\`${e.status}\``)],
    blank,
    [heading(`### ${e.coursesTitle}`)],
    blank,
    [com(`> ${e.coursesDescription}`)],
    blank,
    ...e.courses.items.map((x): CodeLine => [p('- '), t(x)]),
    blank,
    [heading(`## ${m.certifications.title}`)],
    blank,
    ...m.certifications.items.map(
      (c): CodeLine => [
        p('- '),
        bold(`**${c.name}**`),
        t(` — ${c.org} `),
        str(`\`${'status' in c ? `${c.date} ${c.status}` : c.date}\``),
      ]
    ),
    blank,
    [heading(`## ${m.language.title}`)],
    blank,
    ...m.language.items.map(
      (l): CodeLine => [p('- '), bold(`**${l.name}**`), t(` — ${l.level}`)]
    ),
  ];
}

// ─────────────────────────── src/contact.sh ───────────────────────────
function contact(m: Messages): CodeLine[] {
  const c = m.contact;
  return [
    [com('#!/usr/bin/env bash')],
    [com(`# ${c.title}`)],
    [com(`# ${c.subtitle}`)],
    blank,
    [v('EMAIL'), p('='), str(q2(LINKS.email), `mailto:${LINKS.email}`)],
    [v('GITHUB'), p('='), str(q2(LINKS.github), LINKS.github)],
    blank,
    [fn('contact'), p('() {')],
    [ind(2), fn('echo'), t(' '), str('"Email  → '), v('$EMAIL'), str('"')],
    [ind(2), fn('echo'), t(' '), str('"GitHub → '), v('$GITHUB'), str('"')],
    [p('}')],
    blank,
    [
      fn('contact'),
      t(' '),
      p('&&'),
      t(' '),
      fn('open'),
      t(' '),
      str('"mailto:'),
      v('$EMAIL'),
      str('"'),
    ],
  ];
}

const SOURCES: Record<string, (m: Messages) => CodeLine[]> = {
  readme,
  about,
  projects,
  'side-projects': sideProjects,
  experience,
  skills,
  education,
  contact,
};

export function getSource(fileId: string, messages: Messages): CodeLine[] {
  return SOURCES[fileId]?.(messages) ?? [];
}
