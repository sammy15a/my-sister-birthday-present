import { useState } from 'react';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, RefreshCw } from 'lucide-react';
import { FULL_BIRTHDAY_LETTER, MEMORY_PHOTOS } from '../utils/tributeData';
import {
  CuteBunnySticker,
  HeartPhotoFrame,
  KawaiiCameraIcon,
  ScrapbookCookieButton,
} from './KawaiiIllustrations';

interface GiftLetterStageProps {
  onOpenCamera: (photoId?: string) => void;
  onBack: () => void;
  onGoToNextGift: () => void;
}

const FEATURED_PORTRAIT_IDS = ['studio-white', 'grad-hug', 'nysc-cert', 'gala-lanterns'];

export function GiftLetterStage({
  onOpenCamera,
  onBack,
  onGoToNextGift,
}: GiftLetterStageProps) {
  const [portraitStep, setPortraitStep] = useState(0);
  const [letterPage, setLetterPage] = useState<0 | 1>(0);

  const portraitPhoto =
    MEMORY_PHOTOS.find((p) => p.id === FEATURED_PORTRAIT_IDS[portraitStep]) || MEMORY_PHOTOS[1];

  const pageParagraphs =
    letterPage === 0
      ? FULL_BIRTHDAY_LETTER.slice(0, 3)
      : FULL_BIRTHDAY_LETTER.slice(3);

  return (
    <section
      aria-label="Birthday letter scrapbook spread"
      className="bg-pink-gingham animate-pop-in relative overflow-hidden rounded-3xl border-4 border-[#F4C4CE] p-4 shadow-[0_18px_50px_rgba(145,70,84,0.14)] sm:p-7"
    >
      {/* Top scrapbook navigation */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            className="font-handwriting inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl border-2 border-[#F4C4CE] bg-white px-3.5 py-1.5 text-base font-bold text-[#9E3422] shadow-sm transition hover:bg-[#FFF0F3]"
          >
            <ArrowLeft className="h-4 w-4" />
            Penguins
          </button>

          <button
            type="button"
            onClick={() => onOpenCamera()}
            aria-label="Open 14-photo memory camera"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl border-2 border-[#F4C4CE] bg-white px-2.5 py-1 shadow-sm transition hover:-translate-y-0.5 hover:bg-[#FFF0F3]"
          >
            <KawaiiCameraIcon className="h-8 w-8" />
            <span className="font-handwriting hidden text-sm font-bold text-[#9E3422] sm:inline">
              All 14 Photos
            </span>
          </button>
        </div>

        <ScrapbookCookieButton
          label="Next Gift"
          onClick={onGoToNextGift}
          ariaLabel="Open third penguin gift"
        />
      </div>

      {/* Open Notebook Spread */}
      <div className="relative mx-auto mt-4 grid max-w-4xl grid-cols-1 overflow-hidden rounded-3xl border-2 border-[#EED5DA] bg-[#FFFDF8] shadow-xl md:grid-cols-12">
        {/* Left page: Heart cutout portrait + Cute peeking bunny */}
        <div className="bg-notebook-lines relative flex flex-col items-center justify-center border-b-2 border-dashed border-[#E8CFD4] px-6 py-7 md:col-span-5 md:border-r-2 md:border-b-0">
          <HeartPhotoFrame
            src={portraitPhoto.src}
            alt={portraitPhoto.title}
            focalPosition={portraitPhoto.focalPosition}
            className="h-48 w-52 sm:h-52 sm:w-56"
            onClick={() => onOpenCamera(portraitPhoto.id)}
          />

          <p className="font-script-note mt-2 text-3xl font-bold text-[#4B3630]">
            Big Sis ♡
          </p>
          <p className="font-handwriting text-sm text-[#7D625C]">{portraitPhoto.title}</p>

          <button
            type="button"
            onClick={() => setPortraitStep((s) => (s + 1) % FEATURED_PORTRAIT_IDS.length)}
            className="font-handwriting mt-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#E8CFD4] bg-white/90 px-3.5 py-1 text-sm font-bold text-[#9E3422] shadow-sm transition hover:bg-[#FFF0F3]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Switch Heart Photo
          </button>

          <div className="pointer-events-none mt-2 -mb-7 self-start">
            <CuteBunnySticker className="h-16 w-14" />
          </div>
        </div>

        {/* Right page: Lined paper with clean 2-page sister birthday letter */}
        <div className="bg-notebook-lines relative flex flex-col justify-between px-6 py-6 sm:px-8 md:col-span-7">
          <div>
            <div className="border-b-2 border-[#F0D5DA] pb-2 text-center">
              <h1 className="font-kawaii text-3xl font-bold tracking-wide text-[#D95B72] sm:text-4xl">
                HAPPY BIRTHDAY
              </h1>
              <p className="font-handwriting text-base font-bold text-[#7A5E58]">
                Happy birthday, my sugar ❤️
              </p>
            </div>

            <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#3A2D29] sm:text-[15px] sm:leading-7">
              {pageParagraphs.map((paragraph, index) => {
                const isClosing =
                  letterPage === 1 && index === pageParagraphs.length - 1;
                return (
                  <p
                    key={`${letterPage}-${index}`}
                    className={isClosing ? 'font-semibold text-[#9E3422]' : ''}
                  >
                    {paragraph}
                  </p>
                );
              })}
            </div>
          </div>

          {/* Clean page flip control inside notebook */}
          <div className="mt-6 flex items-center justify-between gap-2 border-t border-[#F0D5DA] pt-3">
            <span className="font-handwriting inline-flex items-center gap-1.5 text-sm font-bold text-[#7A5E58]">
              <BookOpen className="h-4 w-4 text-[#D95B72]" aria-hidden="true" />
              Page {letterPage + 1} of 2
            </span>

            {letterPage === 0 ? (
              <button
                type="button"
                onClick={() => setLetterPage(1)}
                className="font-kawaii inline-flex min-h-[42px] items-center gap-1 rounded-full bg-[#E65336] px-4 py-1.5 text-sm font-bold text-white shadow-[0_3px_0_#B7371F] transition hover:-translate-y-0.5 hover:bg-[#D9472B]"
              >
                Turn to Page 2
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setLetterPage(0)}
                className="font-handwriting inline-flex min-h-[42px] items-center gap-1 rounded-full border-2 border-[#F4C4CE] bg-white px-4 py-1.5 text-base font-bold text-[#9E3422] transition hover:bg-[#FFF0F3]"
              >
                <ChevronLeft className="h-4 w-4" />
                Back to Page 1
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
