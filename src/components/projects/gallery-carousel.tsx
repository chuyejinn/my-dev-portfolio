'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export type GalleryImage = { src: string; alt: string; caption: string };

type Labels = { prev: string; next: string; slide: (current: number, total: number) => string };

const SIZES: Record<string, { width: number; height: number }> = {
  hospin: { width: 2216, height: 1248 },
  olive_you: { width: 1920, height: 1080 },
  git_navigator: { width: 1920, height: 1080 },
  busmate: { width: 1920, height: 1200 },
};

function sizeFor(src: string) {
  if (src.includes('/olive_you/')) return SIZES.olive_you;
  if (src.includes('/git_navigator/')) return SIZES.git_navigator;
  if (src.includes('/busmate/')) return SIZES.busmate;
  return SIZES.hospin;
}

/** Swipe, drag, arrow buttons or ← → keys; one image at a time with its caption. */
export function GalleryCarousel({
  images,
  labels,
}: {
  images: GalleryImage[];
  labels: Labels;
}) {
  const [viewportRef, embla] = useEmblaCarousel({ align: 'start' });
  const [index, setIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(images.length > 1);

  const sync = useCallback(() => {
    if (!embla) return;
    setIndex(embla.selectedScrollSnap());
    setCanPrev(embla.canScrollPrev());
    setCanNext(embla.canScrollNext());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    embla.on('select', sync).on('reInit', sync);
    return () => {
      embla.off('select', sync).off('reInit', sync);
    };
  }, [embla, sync]);

  const current = images[index] ?? images[0];

  return (
    <div className='carousel'>
      <div
        className='carousel__viewport'
        ref={viewportRef}
        tabIndex={0}
        role='region'
        aria-roledescription='carousel'
        aria-label={labels.slide(index + 1, images.length)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') embla?.scrollPrev();
          if (event.key === 'ArrowRight') embla?.scrollNext();
        }}
      >
        <div className='carousel__container'>
          {images.map((image, i) => {
            const size = sizeFor(image.src);
            return (
              <div
                key={image.src}
                className='carousel__slide'
                role='group'
                aria-roledescription='slide'
                aria-label={labels.slide(i + 1, images.length)}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={size.width}
                  height={size.height}
                  sizes='(max-width: 1080px) 100vw, 1000px'
                  draggable={false}
                />
              </div>
            );
          })}
        </div>
      </div>

      <div className='carousel__controls'>
        <p className='carousel__caption' aria-live='polite'>
          {current.caption}
        </p>
        {images.length > 1 && (
          <div className='carousel__nav'>
            <button
              type='button'
              className='carousel__btn'
              onClick={() => embla?.scrollPrev()}
              disabled={!canPrev}
              aria-label={labels.prev}
            >
              <ArrowLeft aria-hidden />
            </button>
            <span className='carousel__count'>
              {labels.slide(index + 1, images.length)}
            </span>
            <button
              type='button'
              className='carousel__btn'
              onClick={() => embla?.scrollNext()}
              disabled={!canNext}
              aria-label={labels.next}
            >
              <ArrowRight aria-hidden />
            </button>
          </div>
        )}
      </div>
      {images.length > 1 && (
        <div className='carousel__progress' aria-hidden='true'>
          <span style={{ width: `${((index + 1) / images.length) * 100}%` }} />
        </div>
      )}
    </div>
  );
}
