'use client';

import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';

/** "과목 보기" — the course list opens below the button. */
export function CoursesToggle({
  courses,
  showLabel,
  hideLabel,
}: {
  courses: string[];
  showLabel: string;
  hideLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className='courses' data-open={open}>
      <button
        type='button'
        className='courses__toggle'
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? hideLabel : showLabel}
        <ChevronDown aria-hidden />
      </button>
      <div id={panelId} className='courses__panel' aria-hidden={!open}>
        <ul className='chips-list'>
          {courses.map((course) => (
            <li key={course}>{course}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
