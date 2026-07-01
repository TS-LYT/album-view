'use client';

import type { ClientAlbumMedia } from '@album-view/shared';
import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';

interface AlbumGalleryProps {
  media: ClientAlbumMedia[];
}

export function AlbumGallery({ media }: AlbumGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeItem = activeIndex === null ? null : media[activeIndex];

  const close = useCallback(() => setActiveIndex(null), []);
  const showPrevious = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return current;
      return current === 0 ? media.length - 1 : current - 1;
    });
  }, [media.length]);
  const showNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return current;
      return current === media.length - 1 ? 0 : current + 1;
    });
  }, [media.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowLeft') showPrevious();
      if (event.key === 'ArrowRight') showNext();
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, close, showNext, showPrevious]);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
        {media.map((item, index) => (
          <article
            key={item.id}
            className="group overflow-hidden rounded-md border border-neutral-200 bg-white shadow-sm"
          >
            <button
              type="button"
              aria-label={`查看 ${item.label} 大图`}
              className="relative block aspect-[4/3] w-full bg-neutral-100 text-left"
              onClick={() => setActiveIndex(index)}
            >
              <Image
                src={item.thumbnailUrl}
                alt={`${item.label} 预览图`}
                fill
                sizes="(min-width: 1280px) 25vw, (min-width: 640px) 33vw, 50vw"
                className="object-cover transition duration-300 group-hover:scale-[1.03]"
              />
            </button>
            <div className="flex items-center justify-between px-3 py-2">
              <span className="text-sm font-medium text-neutral-800">{item.label}</span>
              <span
                className={[
                  'rounded px-2 py-1 text-xs font-medium',
                  item.selected ? 'bg-neutral-950 text-white' : 'bg-neutral-100 text-neutral-600',
                ].join(' ')}
              >
                {item.selected ? '已选' : '未选'}
              </span>
            </div>
          </article>
        ))}
      </div>

      {activeItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeItem.label} 大图预览`}
          className="fixed inset-0 z-50 bg-neutral-950/95"
        >
          <div className="absolute left-0 right-0 top-0 z-10 flex items-center justify-between px-4 py-3 text-white">
            <div>
              <p className="text-sm font-medium">照片 {activeItem.label}</p>
              <p className="text-xs text-neutral-300">
                {activeIndex! + 1} / {media.length} · {activeItem.selected ? '已选' : '未选'}
              </p>
            </div>
            <button
              type="button"
              className="rounded border border-white/20 bg-white/10 px-3 py-2 text-sm font-medium hover:bg-white/20"
              onClick={close}
            >
              关闭
            </button>
          </div>

          <button
            type="button"
            aria-label="上一张"
            className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-xl text-white hover:bg-white/20"
            onClick={showPrevious}
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="下一张"
            className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-xl text-white hover:bg-white/20"
            onClick={showNext}
          >
            ›
          </button>

          <div className="flex h-full items-center justify-center px-4 py-16">
            <div className="relative h-full w-full max-w-6xl">
              <Image
                src={activeItem.previewUrl}
                alt={`${activeItem.label} 大图预览`}
                fill
                priority
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
