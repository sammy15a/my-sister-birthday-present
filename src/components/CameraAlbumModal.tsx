import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, X } from 'lucide-react';
import { SafeImage } from './SafeImage';
import { KawaiiCameraIcon } from './KawaiiIllustrations';
import type { MemoryPhoto, PhotoCategory } from '../utils/tributeData';
import {
  filterPhotosByCategory,
  getCategoryCounts,
  stepLightboxIndex,
} from '../utils/tributeLogic';

interface CameraAlbumModalProps {
  open: boolean;
  photos: MemoryPhoto[];
  initialPhotoId?: string | null;
  onClose: () => void;
}

const CATEGORY_TABS: Array<{ id: PhotoCategory; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'together', label: 'Us Together' },
  { id: 'childhood', label: 'Childhood' },
  { id: 'milestones', label: 'Big Sis Wins' },
];

export function CameraAlbumModal({
  open,
  photos,
  initialPhotoId = null,
  onClose,
}: CameraAlbumModalProps) {
  const [category, setCategory] = useState<PhotoCategory>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered = filterPhotosByCategory(photos, category);
  const counts = getCategoryCounts(photos);

  useEffect(() => {
    if (!open) {
      setLightboxIdx(null);
      return;
    }
    if (initialPhotoId) {
      setCategory('all');
      const idx = photos.findIndex((p) => p.id === initialPhotoId);
      setLightboxIdx(idx >= 0 ? idx : null);
    }
  }, [open, initialPhotoId, photos]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxIdx !== null) {
          setLightboxIdx(null);
        } else {
          onClose();
        }
      } else if (lightboxIdx !== null && e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : stepLightboxIndex(prev, 'next', filtered.length),
        );
      } else if (lightboxIdx !== null && e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : stepLightboxIndex(prev, 'prev', filtered.length),
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, lightboxIdx, filtered.length, onClose]);

  if (!open) {
    return null;
  }

  const activeLightboxPhoto =
    lightboxIdx !== null && filtered[lightboxIdx] ? filtered[lightboxIdx] : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Sister Memory Camera Roll"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E2624]/60 p-3 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="bg-pink-gingham relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border-4 border-[#F4C4CE] shadow-2xl">
        {/* Header bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#F4C4CE] bg-[#FFFDF9]/95 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <KawaiiCameraIcon className="h-9 w-9 shrink-0" />
            <div>
              <h2 className="font-kawaii text-xl font-bold text-[#9E3422] sm:text-2xl">
                Our Memory Camera Roll
              </h2>
              <p className="font-handwriting text-sm text-[#6B5752]">
                {photos.length} real moments from childhood to your biggest wins
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close camera roll"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#F4C4CE] bg-white text-[#9E3422] shadow-sm transition hover:bg-[#FFF0F3] focus-visible:outline-2 focus-visible:outline-[#E65336]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#F4C4CE]/70 bg-[#FFFDF9]/85 px-4 py-2.5 sm:px-6">
          {CATEGORY_TABS.map((tab) => {
            const active = category === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setCategory(tab.id);
                  setLightboxIdx(null);
                }}
                aria-pressed={active}
                className={`min-h-[40px] rounded-xl px-3.5 py-1.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-[#E65336] ${
                  active
                    ? 'bg-[#E65336] text-white shadow-[0_3px_0_#B83820]'
                    : 'border border-[#EBD2D7] bg-white text-[#5C4944] hover:bg-[#FFF0F3]'
                }`}
              >
                {tab.label} ({counts[tab.id]})
              </button>
            );
          })}
        </div>

        {/* Polaroid Grid or Single Lightbox */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {activeLightboxPhoto ? (
            <div className="mx-auto flex max-w-2xl flex-col items-center">
              <div className="w-full rounded-2xl border-2 border-[#F0D5DA] bg-white p-3 shadow-lg sm:p-4">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#FDF4F5]">
                  <SafeImage
                    src={activeLightboxPhoto.src}
                    alt={activeLightboxPhoto.title}
                    loading="eager"
                    className={`h-full w-full object-contain bg-[#2A201E]`}
                  />
                </div>
                <div className="mt-4 flex items-start justify-between gap-4 px-1">
                  <div>
                    <p className="font-handwriting text-sm font-bold uppercase tracking-wide text-[#C4432D]">
                      {activeLightboxPhoto.era}
                    </p>
                    <h3 className="font-kawaii text-xl font-bold text-[#2E2624]">
                      {activeLightboxPhoto.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#5D4C48]">
                      {activeLightboxPhoto.caption}
                    </p>
                  </div>
                  <Heart className="mt-1 h-5 w-5 shrink-0 fill-[#E97288] text-[#E97288]" />
                </div>
              </div>

              <div className="mt-4 flex w-full items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((prev) =>
                      prev === null ? 0 : stepLightboxIndex(prev, 'prev', filtered.length),
                    )
                  }
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border-2 border-[#EBD2D7] bg-white px-4 py-2 text-sm font-bold text-[#5C4944] shadow-sm hover:bg-[#FFF0F3]"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </button>

                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  className="min-h-[44px] rounded-xl bg-[#E65336] px-4 py-2 text-sm font-bold text-white shadow-[0_3px_0_#B83820] hover:bg-[#D44427]"
                >
                  All Photos ({(lightboxIdx ?? 0) + 1}/{filtered.length})
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((prev) =>
                      prev === null ? 0 : stepLightboxIndex(prev, 'next', filtered.length),
                    )
                  }
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border-2 border-[#EBD2D7] bg-white px-4 py-2 text-sm font-bold text-[#5C4944] shadow-sm hover:bg-[#FFF0F3]"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4">
              {filtered.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIdx(index)}
                  className="group flex flex-col rounded-xl border-2 border-[#F2DCE0] bg-white p-2 pb-3 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md focus-visible:outline-2 focus-visible:outline-[#E65336]"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#FDF4F5]">
                    <SafeImage
                      src={photo.src}
                      alt={photo.title}
                      loading="lazy"
                      className={`h-full w-full object-cover transition duration-300 group-hover:scale-105 ${
                        photo.focalPosition || 'object-[50%_20%]'
                      }`}
                    />
                  </div>
                  <p className="font-handwriting mt-2 truncate text-base font-bold text-[#3E2E27]">
                    {photo.shortLabel}
                  </p>
                  <p className="truncate text-xs text-[#7D6660]">{photo.era}</p>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
