'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { useTranslations } from 'next-intl';
import { X } from 'lucide-react';
import { GalleryCarousel, type GalleryImage } from './gallery-carousel';
import { AuthCompare } from '@/components/viz/auth-compare';
import { MetricChips, TestBoard } from '@/components/viz/test-board';
import { PROJECT_KEYS, type ProjectKey } from '@/lib/site';

type ProjectDetail = {
  title: string;
  description: string;
  role: string;
  period: string;
  teamSize?: string;
  tech: string[];
  github?: string;
  demo?: string;
  video?: { src: string; poster: string; label: string };
  gallery?: GalleryImage[];
  stats?: { value: string; label: string; detail?: string }[];
  detail: {
    overview: string;
    tasks: string[];
    achievements?: string[];
    problemSolving?: {
      problem: string;
      analysis: string;
      solution: string;
      result: string;
    };
  };
};

/** "#olive_you-tasks" → { key: 'olive_you', section: 'tasks' } */
function parseHash(hash: string): { key: ProjectKey; section?: string } | null {
  const value = decodeURIComponent(hash.replace(/^#/, ''));
  const key = [...PROJECT_KEYS]
    .sort((a, b) => b.length - a.length)
    .find((k) => value === k || value.startsWith(`${k}-`));
  if (!key) return null;
  const section = value.slice(key.length + 1) || undefined;
  return { key, section };
}

/**
 * Project detail sheet. Any link to #<project> or #<project>-<section> opens it
 * (project rows, the hero flow rows), so the detail is also deep-linkable.
 */
export function ProjectDialog() {
  const projects = useTranslations('projects');
  const side = useTranslations('personalProjects');
  const labels = useTranslations('projects.labels');
  const modal = useTranslations('projects.modal');
  const tests = useTranslations('viz.tests');

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<ProjectKey | null>(null);
  const pendingSection = useRef<string | undefined>(undefined);
  const returnFocus = useRef<HTMLElement | null>(null);

  const readHash = useCallback(() => {
    const parsed = parseHash(window.location.hash);
    if (!parsed) return;
    returnFocus.current = document.activeElement as HTMLElement | null;
    pendingSection.current = parsed.section;
    setActive(parsed.key);
    setOpen(true);
  }, []);

  useEffect(() => {
    // a deep link (#hospin-solving) opens the sheet once the page has mounted
    const initial = window.setTimeout(readHash, 0);
    window.addEventListener('hashchange', readHash);
    return () => {
      window.clearTimeout(initial);
      window.removeEventListener('hashchange', readHash);
    };
  }, [readHash]);

  // after the sheet slides in, bring the requested section into view
  useEffect(() => {
    if (!open || !active || !pendingSection.current) return;
    const id = `${active}-${pendingSection.current}`;
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      pendingSection.current = undefined;
    }, 420);
    return () => window.clearTimeout(timer);
  }, [open, active]);

  const close = () => {
    setOpen(false);
    const { pathname, search } = window.location;
    window.history.replaceState(null, '', `${pathname}${search}`);
  };

  if (!active) return null;

  const isSide = active === 'festival-test';
  const project = (
    isSide ? side.raw(`items.${active}`) : projects.raw(`items.${active}`)
  ) as ProjectDetail;
  const solving = project.detail.problemSolving;
  const images = project.gallery ?? [];

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && close()}>
      <Dialog.Portal>
        <Dialog.Overlay className='dialog__overlay' />
        <Dialog.Content
          className='dialog'
          aria-describedby={`${active}-desc`}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            returnFocus.current?.focus();
          }}
        >
          <div className='dialog__bar'>
            <span className='dialog__eyebrowless'>{project.period}</span>
            <Dialog.Close className='dialog__close'>
              {labels('close')}
              <X aria-hidden />
            </Dialog.Close>
          </div>

          <div className='dialog__scroll'>
            <Dialog.Title className='dialog__title'>{project.title}</Dialog.Title>
            <p id={`${active}-desc`} className='dialog__desc'>
              {project.description}
            </p>

            {project.stats && (
              <dl className='stats'>
                {project.stats.map((stat) => (
                  <div key={stat.label}>
                    <dd className='stats__value'>{stat.value}</dd>
                    <dt className='stats__label'>{stat.label}</dt>
                    {stat.detail && (
                      <dd className='stats__detail'>{stat.detail}</dd>
                    )}
                  </div>
                ))}
              </dl>
            )}

            <dl className='facts'>
              <div>
                <dt>{labels('period')}</dt>
                <dd>{project.period}</dd>
              </div>
              <div>
                <dt>{labels('role')}</dt>
                <dd>{project.role}</dd>
              </div>
              {project.teamSize && (
                <div>
                  <dt>{labels('team')}</dt>
                  <dd>{project.teamSize}</dd>
                </div>
              )}
            </dl>

            <div className='dialog__tech'>
              <span className='dialog__tech-label'>{labels('tech')}</span>
              <ul className='chips-list'>
                {project.tech.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <section className='block' aria-labelledby={`${active}-overview-title`}>
              <h3 id={`${active}-overview-title`} className='block__title'>
                {modal('overview')}
              </h3>
              <p className='prose'>{project.detail.overview}</p>
            </section>

            {solving && (
              <section
                id={`${active}-solving`}
                className='block'
                aria-labelledby={`${active}-solving-title`}
              >
                <h3 id={`${active}-solving-title`} className='block__title'>
                  {modal('problemSolving')}
                </h3>
                <dl className='solving'>
                  <div className='solving__row'>
                    <dt className='solving__key'>{modal('problem')}</dt>
                    <dd>{solving.problem}</dd>
                  </div>
                  <div className='solving__row'>
                    <dt className='solving__key'>{modal('analysis')}</dt>
                    <dd>{solving.analysis}</dd>
                  </div>
                  <div className='solving__row'>
                    <dt className='solving__key'>{modal('solution')}</dt>
                    <dd>{solving.solution}</dd>
                  </div>
                  <div className='solving__row solving__row--result on-field'>
                    <dt className='solving__key'>{modal('result')}</dt>
                    <dd>
                      {active === 'hospin' && (
                        <span className='solving__figure'>0.7s → 0.5s</span>
                      )}
                      {solving.result}
                    </dd>
                  </div>
                </dl>
                {active === 'hospin' && <AuthCompare />}
              </section>
            )}

            {active === 'olive_you' && (
              <section
                id={`${active}-tests`}
                className='block'
                aria-labelledby={`${active}-tests-title`}
              >
                <h3 id={`${active}-tests-title`} className='block__title'>
                  {tests('title')}
                </h3>
                <TestBoard revealed />
                <MetricChips revealed />
              </section>
            )}

            <section
              id={`${active}-tasks`}
              className='block'
              aria-labelledby={`${active}-tasks-title`}
            >
              <h3 id={`${active}-tasks-title`} className='block__title'>
                {modal('tasks')}
              </h3>
              <ul className='tasks'>
                {project.detail.tasks.map((task) => (
                  <li key={task}>{task}</li>
                ))}
              </ul>
            </section>

            {project.detail.achievements && (
              <section className='block' aria-labelledby={`${active}-achievements-title`}>
                <h3 id={`${active}-achievements-title`} className='block__title'>
                  {modal('achievements')}
                </h3>
                <ul className='tasks'>
                  {project.detail.achievements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {project.video && (
              <section
                id={`${active}-video`}
                className='block'
                aria-labelledby={`${active}-video-title`}
              >
                <h3 id={`${active}-video-title`} className='block__title'>
                  {labels('video')}
                </h3>
                <video
                  key={active}
                  className='dialog__video'
                  controls
                  playsInline
                  preload='none'
                  poster={project.video.poster}
                  aria-label={project.video.label}
                >
                  <source src={project.video.src} type='video/mp4' />
                </video>
              </section>
            )}

            {images.length > 0 && (
              <section
                id={`${active}-gallery`}
                className='block'
                aria-labelledby={`${active}-gallery-title`}
              >
                <h3 id={`${active}-gallery-title`} className='block__title'>
                  {labels('gallery')}
                </h3>
                <GalleryCarousel
                  key={active}
                  images={images}
                  labels={{
                    prev: labels('prev'),
                    next: labels('next'),
                    slide: (current, total) =>
                      labels('slide', { current, total }),
                  }}
                />
              </section>
            )}

            {(project.demo || project.github) && (
              <p className='block dialog__links'>
                {project.demo && (
                  <a
                    className='btn'
                    href={project.demo}
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    {modal('viewDemo')}
                  </a>
                )}
                {project.github && (
                  <a
                    className='btn'
                    href={project.github}
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    {modal('viewGithub')}
                  </a>
                )}
              </p>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
