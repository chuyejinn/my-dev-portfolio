'use client';

import { getTechIcon } from '@/components/common/tech-icon';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';

type TechStackIconsProps = {
  items: string[];
  className?: string;
};

/** 기술 스택을 아이콘 타일로 표시하고, 마우스를 올리면 이름을 툴팁으로 보여줌 */
export function TechStackIcons({ items, className }: TechStackIconsProps) {
  return (
    <ul className={cn('flex flex-wrap gap-2', className)}>
      {items.map((tech) => {
        const def = getTechIcon(tech);
        const Icon = def?.icon;
        return (
          <li key={tech}>
            <Tooltip delayDuration={100}>
              <TooltipTrigger asChild>
                <span
                  tabIndex={0}
                  aria-label={tech}
                  data-cursor='hover'
                  className={cn(
                    'flex h-10 items-center justify-center rounded-lg border border-border/70 bg-card shadow-sm transition-all duration-200',
                    'hover:-translate-y-0.5 hover:border-point-50 hover:shadow-md',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    'dark:border-white/10 dark:bg-white/[0.06]',
                    Icon ? 'w-10' : 'px-3 text-xs font-medium'
                  )}
                >
                  {Icon ? (
                    <Icon
                      aria-hidden
                      className='size-5'
                      style={def.color ? { color: def.color } : undefined}
                    />
                  ) : (
                    tech
                  )}
                </span>
              </TooltipTrigger>
              <TooltipContent side='top'>{tech}</TooltipContent>
            </Tooltip>
          </li>
        );
      })}
    </ul>
  );
}
