'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  CarouselDots,
} from '@/components/ui/carousel';
import { Badge } from '@/components/ui/badge';
import { TechIcon } from '@/components/common/tech-icon';
import { Separator } from '@/components/ui/separator';
import { Calendar, Briefcase, Github, ExternalLink } from 'lucide-react';

interface PersonalProjectModalProps {
  projectKey: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function getAltFromFilename(imagePath: string, projectTitle: string): string {
  const filename =
    imagePath
      .split('/')
      .pop()
      ?.replace(/\.(gif|png|jpg|jpeg|webp)$/i, '') || '';

  const readable = filename.replace(/_/g, ' ').replace(/-/g, ' ');

  return `${projectTitle} - ${readable}`;
}

export function PersonalProjectModal({
  projectKey,
  open,
  onOpenChange,
}: PersonalProjectModalProps) {
  const t = useTranslations('personalProjects');

  if (!projectKey) return null;

  const title = t(`items.${projectKey}.title`);
  const role = t(`items.${projectKey}.role`);
  const period = t(`items.${projectKey}.period`);
  const description = t(`items.${projectKey}.description`);
  // 상세 소개가 없으면 카드 설명을 대신 사용
  const overview = t.has(`items.${projectKey}.detail.overview`)
    ? t(`items.${projectKey}.detail.overview`)
    : description;

  const tech = t.raw(`items.${projectKey}.tech`) as string[];

  const tasks = t.raw(`items.${projectKey}.detail.tasks`) as string[];

  const achievements = t.raw(
    `items.${projectKey}.detail.achievements`
  ) as string[];

  const images = t.raw(`items.${projectKey}.images`) as string[];
  const github = t.has(`items.${projectKey}.github`)
    ? t(`items.${projectKey}.github`)
    : null;

  const hasImages = images && images.length > 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className='max-w-4xl max-h-[90vh] overflow-y-auto'>
        <DialogHeader>
          <DialogTitle className='text-2xl font-bold'>{title}</DialogTitle>

          <div className='flex flex-wrap items-center gap-4 text-sm text-muted-foreground mt-2'>
            <div className='flex items-center gap-2'>
              <Briefcase className='h-4 w-4' />
              <span>{role}</span>
            </div>

            <div className='flex items-center gap-2'>
              <Calendar className='h-4 w-4' />
              <span>{period}</span>
            </div>
          </div>
        </DialogHeader>

        {/* Images */}
        {hasImages && (
          <div className='mt-4'>
            <Carousel className='w-full'>
              <CarouselContent>
                {images.map((image, index) => (
                  <CarouselItem key={index}>
                    <div className='relative aspect-video rounded-lg overflow-hidden bg-muted'>
                      <Image
                        src={image}
                        alt={getAltFromFilename(image, title)}
                        fill
                        sizes='(max-width: 768px) 100vw, 600px'
                        className='object-contain'
                        unoptimized={image.endsWith('.gif')}
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>

              <CarouselPrevious />
              <CarouselNext />
              <CarouselDots />
            </Carousel>
          </div>
        )}

        {/* Overview */}
        <div className='mt-6'>
          <h3 className='text-lg font-semibold mb-3 flex items-center gap-2'>
            <span className='w-1 h-5 bg-primary rounded-full' />
            {t('modal.overview')}
          </h3>

          <div className='space-y-3 text-muted-foreground leading-relaxed break-keep'>
            {/* 빈 줄(

)로 문단 구분 */}
            {overview.split('\n\n').map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>

        <Separator className='my-5' />

        {/* Tasks */}
        <div>
          <h3 className='text-lg font-semibold mb-3 flex items-center gap-2'>
            <span className='w-1 h-5 bg-primary rounded-full' />
            {t('modal.tasks')}
          </h3>

          <ul className='space-y-2'>
            {tasks.map((task, index) => (
              <li
                key={index}
                className='flex items-start gap-3 text-muted-foreground'
              >
                <span className='mt-2 w-1.5 h-1.5 rounded-full bg-point shrink-0' />
                <span>{task}</span>
              </li>
            ))}
          </ul>
        </div>

        <Separator className='my-5' />

        {/* Tech Stack */}
        <div>
          <h3 className='text-lg font-semibold mb-3 flex items-center gap-2'>
            <span className='w-1 h-5 bg-primary rounded-full' />
            {t('modal.techStack')}
          </h3>

          <div className='flex flex-wrap gap-2'>
            {tech.map((item) => (
              <Badge key={item} variant='secondary' className='gap-1.5 text-sm'>
                <TechIcon name={item} className='size-4' />
                {item}
              </Badge>
            ))}
          </div>
        </div>

        <Separator className='my-5' />

        {/* Achievements */}
        <div>
          <h3 className='text-lg font-semibold mb-3 flex items-center gap-2'>
            <span className='w-1 h-5 bg-primary rounded-full' />
            {t('modal.achievements')}
          </h3>

          <ul className='space-y-2'>
            {achievements.map((achievement, index) => (
              <li key={index} className='flex items-start gap-3'>
                <span className='mt-2 w-1.5 h-1.5 rounded-full bg-point shrink-0' />

                <span className='font-medium text-foreground'>
                  {achievement}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* GitHub */}
        {github && (
          <>
            <Separator className='my-5' />

            <a
              href={github}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium hover:bg-muted transition-colors'
            >
              <Github className='h-4 w-4' />
              {t('modal.viewGithub')}
              <ExternalLink className='h-3.5 w-3.5' />
            </a>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
