import type { GiftStage, MemoryPhoto, PenguinId, PhotoCategory } from './tributeData';

export const OPENED_PENGUINS_KEY = 'sister_opened_penguins_v2';
export const CANDLE_BLOWN_KEY = 'sister_candle_blown_v2';
export const HUGS_COUNT_KEY = 'sister_hugs_count_v2';

export function filterPhotosByCategory(
  photos: MemoryPhoto[],
  category: PhotoCategory,
): MemoryPhoto[] {
  if (category === 'all') {
    return photos;
  }
  return photos.filter((photo) => photo.category === category);
}

export function getCategoryCounts(photos: MemoryPhoto[]): Record<PhotoCategory, number> {
  return {
    all: photos.length,
    together: photos.filter((p) => p.category === 'together').length,
    childhood: photos.filter((p) => p.category === 'childhood').length,
    milestones: photos.filter((p) => p.category === 'milestones').length,
  };
}

export function stepLightboxIndex(
  currentIndex: number,
  direction: 'prev' | 'next',
  total: number,
): number {
  if (total <= 0) {
    return -1;
  }
  const safeCurrent = ((currentIndex % total) + total) % total;
  if (direction === 'next') {
    return (safeCurrent + 1) % total;
  }
  return (safeCurrent - 1 + total) % total;
}

export function stageForPenguin(penguinId: PenguinId): Extract<GiftStage, 'gift1' | 'gift2' | 'gift3'> {
  if (penguinId === 'cake') {
    return 'gift1';
  }
  if (penguinId === 'letter') {
    return 'gift2';
  }
  return 'gift3';
}

export function markPenguinOpened(opened: PenguinId[], penguinId: PenguinId): PenguinId[] {
  if (opened.includes(penguinId)) {
    return opened;
  }
  return [...opened, penguinId];
}

export function areAllPenguinsOpened(opened: PenguinId[]): boolean {
  return opened.includes('cake') && opened.includes('letter') && opened.includes('collage');
}

export function stepGift3Slide(
  currentSlide: number,
  direction: 'prev' | 'next',
  totalSlides: number,
): number {
  if (totalSlides <= 0) {
    return 0;
  }
  if (direction === 'next') {
    return Math.min(totalSlides - 1, currentSlide + 1);
  }
  return Math.max(0, currentSlide - 1);
}

export function getNoScreenCopy(declineCount: number): {
  headline: string;
  subline: string;
} {
  if (declineCount <= 1) {
    return {
      headline: 'WHY DID YOU CLICK NO!',
      subline: 'Your little sister spent all week wrapping this for you...',
    };
  }
  if (declineCount === 2) {
    return {
      headline: 'AGAIN?! MY PENGUINS ARE CRYING!',
      subline: 'Please press Try Again and click YES this time!',
    };
  }
  return {
    headline: 'NO ESCAPING YOUR BIRTHDAY LOVE!',
    subline: 'That NO button is officially retired. Go accept your gift!',
  };
}
