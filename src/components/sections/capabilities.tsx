'use client';

import { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { DotField } from '@/components/viz/dot-field';

type Arch = {
  client: string;
  filter: string;
  controllers: string;
  controllerNames: string[];
  service: string;
  db: string;
  host: string;
  dbHost: string;
};
type Ruler = {
  before: string;
  after: string;
  saved: string;
  unit: string;
  steps: string[];
  duplicateIndex: number;
};
type Tool = {
  inputLabel: string;
  input: string;
  model: string;
  callLabel: string;
  call: string;
  api: string;
  data: string[];
  outputLabel: string;
  output: string;
};
type Evidence = { title: string; desc: string; tag: string; target: string };
type Capability = {
  key: string;
  title: string;
  sub: string;
  viz: 'arch' | 'ruler' | 'toolcall' | 'dots';
  vizCaption: string;
  arch?: Arch;
  ruler?: Ruler;
  tool?: Tool;
  figure: string;
  figureLabel: string;
  evidence: Evidence[];
};

/**
 * Three aligned columns: pick a strength on the left, see it measured in the
 * middle, and read the work that proves it on the right.
 */
export function Capabilities() {
  const t = useTranslations('capabilities');
  const items = t.raw('items') as Capability[];
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = items[active];

  const select = (index: number) => {
    const next = (index + items.length) % items.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id='capabilities' className='section' aria-labelledby='capabilities-title'>
      <div className='frame grid12'>
        <div className='section__head' data-reveal>
          <h2 id='capabilities-title' className='section__title'>
            {t('title')}
          </h2>
          <p className='section__lead'>{t('lead')}</p>
        </div>

        <div className='cap' data-reveal>
          <div className='cap__tabs' role='tablist' aria-label={t('tabsLabel')}>
            {items.map((item, index) => (
              <button
                key={item.key}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type='button'
                role='tab'
                id={`cap-tab-${item.key}`}
                aria-selected={index === active}
                aria-controls={`cap-panel-${item.key}`}
                tabIndex={index === active ? 0 : -1}
                className='cap__tab'
                onClick={(event) => {
                  setActive(index);
                  // on small screens the tabs scroll sideways; keep the chosen one in view
                  event.currentTarget.scrollIntoView({
                    block: 'nearest',
                    inline: 'center',
                    behavior: 'smooth',
                  });
                }}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
                    event.preventDefault();
                    select(index + 1);
                  }
                  if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
                    event.preventDefault();
                    select(index - 1);
                  }
                }}
              >
                <span className='cap__num' aria-hidden='true'>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className='cap__tab-text'>
                  <span className='cap__tab-title'>{item.title}</span>
                  <span className='cap__tab-sub'>{item.sub}</span>
                </span>
              </button>
            ))}
          </div>

          <div
            key={current.key}
            id={`cap-panel-${current.key}`}
            role='tabpanel'
            aria-labelledby={`cap-tab-${current.key}`}
            className='cap__panel'
          >
            <figure className='cap__viz'>
              <p className='cap__figure'>
                <span className='cap__figure-value'>{current.figure}</span>
                <span className='cap__figure-label'>{current.figureLabel}</span>
              </p>
              <div className='cap__viz-body'>
                {current.viz === 'arch' && current.arch && (
                  <ArchFlow arch={current.arch} />
                )}
                {current.viz === 'ruler' && current.ruler && (
                  <TimeRuler ruler={current.ruler} />
                )}
                {current.viz === 'toolcall' && current.tool && (
                  <ToolCall tool={current.tool} />
                )}
                {current.viz === 'dots' && (
                  <DotField count={300} legend={current.vizCaption} revealed />
                )}
              </div>
              {current.viz !== 'dots' && (
                <figcaption className='source-tag'>{current.vizCaption}</figcaption>
              )}
            </figure>

            <ul className='cap__evidence'>
              {current.evidence.map((item, index) => (
                <li
                  key={item.title}
                  style={{ '--i': index } as React.CSSProperties}
                >
                  <a href={`#${item.target}`} className='cap__ev'>
                    <span className='cap__ev-title'>{item.title}</span>
                    <span className='cap__ev-desc'>{item.desc}</span>
                    <span className='cap__ev-tag'>{item.tag}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * The path a HOSPIN request takes, top to bottom. The rail draws itself and a
 * pulse keeps travelling it, so the diagram reads as a live request.
 */
function ArchFlow({ arch }: { arch: Arch }) {
  return (
    <div className='arch' aria-hidden='true'>
      <span className='arch__rail'>
        <span className='arch__pulse' />
      </span>
      <ol className='arch__nodes'>
        <li style={{ '--i': 0 } as React.CSSProperties}>
          <span className='arch__node arch__node--edge'>{arch.client}</span>
        </li>
        <li className='arch__host' style={{ '--i': 1 } as React.CSSProperties}>
          <span className='arch__host-label'>{arch.host}</span>
          <span className='arch__node'>{arch.filter}</span>
          <span className='arch__node arch__node--wide'>
            {arch.controllers}
            <span className='arch__chips'>
              {arch.controllerNames.map((name) => (
                <span key={name}>{name}</span>
              ))}
            </span>
          </span>
          <span className='arch__node'>{arch.service}</span>
        </li>
        <li style={{ '--i': 2 } as React.CSSProperties}>
          <span className='arch__node arch__node--db'>
            {arch.db}
            <small>{arch.dbHost}</small>
          </span>
        </li>
      </ol>
    </div>
  );
}

const RULER_TICKS = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7];

/**
 * A 0–0.7s ruler: the fill stops at 0.5s and the cut 0.2s is hatched out,
 * with the traced request flow underneath (the duplicate lookup struck out).
 */
function TimeRuler({ ruler }: { ruler: Ruler }) {
  return (
    <div className='ruler' aria-hidden='true'>
      <div className='ruler__bar'>
        <span className='ruler__fill' />
        <span className='ruler__cut'>
          <span>{ruler.saved}</span>
        </span>
        <span className='ruler__mark ruler__mark--after'>
          {ruler.after} 0.5{ruler.unit}
        </span>
        <span className='ruler__mark ruler__mark--before'>
          {ruler.before} 0.7{ruler.unit}
        </span>
      </div>
      <div className='ruler__ticks'>
        {RULER_TICKS.map((tick) => (
          <span key={tick} style={{ left: `${(tick / 0.7) * 100}%` }}>
            {tick}
          </span>
        ))}
      </div>
      <ol className='ruler__steps'>
        {ruler.steps.map((step, i) => (
          <li
            key={step}
            className={i === ruler.duplicateIndex ? 'is-cut' : undefined}
            style={{ '--i': i } as React.CSSProperties}
          >
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Free text → model → function call → weather API → routine, step by step. */
function ToolCall({ tool }: { tool: Tool }) {
  return (
    <ol className='tc' aria-hidden='true'>
      <li className='tc__step' style={{ '--i': 0 } as React.CSSProperties}>
        <span className='tc__label'>{tool.inputLabel}</span>
        <span className='tc__bubble'>
          <span className='tc__typed'>{tool.input}</span>
        </span>
      </li>
      <li className='tc__step' style={{ '--i': 1 } as React.CSSProperties}>
        <span className='tc__label'>{tool.model}</span>
        <code className='tc__code'>
          <span className='tc__muted'>{tool.callLabel} →</span> {tool.call}
        </code>
      </li>
      <li className='tc__step' style={{ '--i': 2 } as React.CSSProperties}>
        <span className='tc__label'>{tool.api}</span>
        <span className='tc__data'>
          {tool.data.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </span>
      </li>
      <li className='tc__step tc__step--out' style={{ '--i': 3 } as React.CSSProperties}>
        <span className='tc__label'>{tool.outputLabel}</span>
        <span className='tc__out'>{tool.output}</span>
      </li>
    </ol>
  );
}
