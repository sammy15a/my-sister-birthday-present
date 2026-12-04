import { useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, Heart, RotateCcw } from 'lucide-react';
import {
  GIFT3_COLLAGE_IDS,
  GIFT3_SISTERS_IDS,
  MEMORY_PHOTOS,
} from '../utils/tributeData';
import { stepGift3Slide } from '../utils/tributeLogic';
import {
  HeartPhotoFrame,
  KawaiiCameraIcon,
  ScrapbookCookieButton,
  VirtualHugBuddy,
} from './KawaiiIllustrations';

interface GiftCollageStageProps {
  onOpenCamera: (photoId?: string) => void;
  onBackToPenguins: () => void;
  onReplayAll: () => void;
  onCelebrate: () => void;
}

const TOTAL_SLIDES = 4;

export function GiftCollageStage({
  onOpenCamera,
  onBackToPenguins,
  onReplayAll,
  onCelebrate,
}: GiftCollageStageProps) {
  const [slide, setSlide] = useState(0);
  const [hugCount, setHugCount] = useState(1);
  const [squeezeKey, setSqueezeKey] = useState(0);
  const [floatingHearts, setFloatingHearts] = useState<number[]>([]);

  const collagePhotos = GIFT3_COLLAGE_IDS.map((id) =>
    MEMORY_PHOTOS.find((p) => p.id === id),
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const sisterPhotos = GIFT3_SISTERS_IDS.map((id) =>
    MEMORY_PHOTOS.find((p) => p.id === id),
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const goNext = () => {
    const next = stepGift3Slide(slide, 'next', TOTAL_SLIDES);
    setSlide(next);
    if (next === TOTAL_SLIDES - 1) {
      onCelebrate();
    }
  };

  const goPrev = () => {
    setSlide((s) => stepGift3Slide(s, 'prev', TOTAL_SLIDES));
  };

  const sendHug = () => {
    setHugCount((c) => c + 1);
    setSqueezeKey((k) => k + 1);
    const now = Date.now();
    setFloatingHearts((prev) => [...prev.slice(-8), now + 0.1, now + 0.2, now + 0.3]);
    onCelebrate();
  };

  return (
    <section
      aria-label="Scrapbook memory collage and finale"
      className={`animate-pop-in relative overflow-hidden rounded-3xl border-4 p-4 shadow-[0_18px_50px_rgba(145,70,84,0.14)] sm:p-7 ${
        slide === 3
          ? 'border-[#F06423] bg-[#F06423]'
          : 'bg-pink-gingham border-[#F4C4CE]'
      }`}
    >
      {/* Top scrapbook navigation */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBackToPenguins}
            className="font-handwriting inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl border-2 border-[#F4C4CE] bg-white px-3.5 py-1.5 text-base font-bold text-[#9E3422] shadow-sm transition hover:bg-[#FFF0F3]"
          >
            <ArrowLeft className="h-4 w-4" />
            Penguins
          </button>

          <button
            type="button"
            onClick={() => onOpenCamera()}
            aria-label="Open all 14 memory photos"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl border-2 border-[#F4C4CE] bg-white px-2.5 py-1 shadow-sm transition hover:-translate-y-0.5 hover:bg-[#FFF0F3]"
          >
            <KawaiiCameraIcon className="h-8 w-8" />
            <span className="font-handwriting text-sm font-bold text-[#9E3422]">
              All 14 Photos
            </span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          {slide > 0 && (
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous scrapbook slide"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#F4C4CE] bg-white text-[#9E3422] shadow-sm hover:bg-[#FFF0F3]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}
          <span className="font-handwriting rounded-full bg-white/90 px-3 py-1 text-sm font-bold text-[#9E3422]">
            {slide + 1} / {TOTAL_SLIDES}
          </span>
          {slide < TOTAL_SLIDES - 1 && (
            <ScrapbookCookieButton
              label="CLICK ME"
              onClick={goNext}
              ariaLabel="Next surprise slide"
            />
          )}
        </div>
      </div>

      {/* SLIDE 0: "My Big Sis" 5-Heart Photo Collage */}
      {slide === 0 && (
        <div className="bg-notebook-lines mx-auto mt-4 max-w-4xl rounded-3xl border-2 border-[#EED5DA] px-5 py-7 shadow-xl sm:px-8">
          <div className="text-center">
            <p className="font-script-note text-4xl font-bold text-[#3E2E27] sm:text-5xl">
              My Big Sis
            </p>
            <p className="font-handwriting text-lg font-bold text-[#C4432D]">
              = ♡ ♡ = tap any heart to zoom!
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 place-items-center gap-x-4 gap-y-6 sm:flex sm:flex-wrap sm:items-start sm:justify-center sm:gap-x-7 sm:gap-y-7 lg:grid lg:grid-cols-5 lg:gap-4">
            {collagePhotos.map((photo) => (
              <HeartPhotoFrame
                key={photo.id}
                src={photo.src}
                alt={photo.title}
                label={photo.shortLabel}
                focalPosition={photo.focalPosition}
                className="h-28 w-32 sm:h-34 sm:w-38 lg:h-32 lg:w-36"
                onClick={() => onOpenCamera(photo.id)}
              />
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#EED5DA] pt-4">
            <p className="font-script-note text-2xl font-bold text-[#7C3931] sm:text-3xl">
              My CEO · My Graduate · My Nail Tech ♡
            </p>
            <button
              type="button"
              onClick={goNext}
              className="font-kawaii inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#E65336] px-5 py-2 text-sm font-bold text-white shadow-[0_4px_0_#B7371F] transition hover:-translate-y-0.5 hover:bg-[#D9472B]"
            >
              Next Surprise
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* SLIDE 1: "Always Your #1 Fan?" Sisters Heart Montage */}
      {slide === 1 && (
        <div className="mx-auto mt-4 flex max-w-3xl flex-col items-center rounded-3xl border-2 border-[#F1D8DD] bg-[#FFF8F9]/95 px-6 py-8 text-center shadow-xl">
          <h2 className="font-kawaii text-3xl font-bold text-[#B33926] sm:text-4xl">
            Always Your #1 Fan?
          </h2>
          <p className="font-handwriting mt-1 text-lg text-[#6B524C]">
            Cheering the loudest &amp; ready to embarrass you at every opportunity!
          </p>

          <div className="my-6 grid grid-cols-2 place-items-center gap-x-4 gap-y-6 sm:grid-cols-4 sm:gap-5">
            {sisterPhotos.map((photo) => (
              <HeartPhotoFrame
                key={photo.id}
                src={photo.src}
                alt={photo.title}
                label={photo.shortLabel}
                focalPosition={photo.focalPosition}
                className="h-28 w-32 sm:h-32 sm:w-36"
                onClick={() => onOpenCamera(photo.id)}
              />
            ))}
          </div>

          <p className="font-script-note text-2xl font-bold text-[#C4432D] sm:text-3xl">
            Best Friends Since Day One ♡
          </p>

          <button
            type="button"
            onClick={goNext}
            className="font-kawaii mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#E65336] px-7 py-2.5 text-lg font-bold text-white shadow-[0_5px_0_#B7371F] transition hover:-translate-y-0.5 hover:bg-[#D9472B]"
          >
            Yes, Forever!
            <Heart className="h-4 w-4 fill-white" />
          </button>
        </div>
      )}

      {/* SLIDE 2: "Virtual hugs for ya!" */}
      {slide === 2 && (
        <div className="mx-auto mt-4 flex max-w-2xl flex-col items-center rounded-3xl border-2 border-[#F1D8DD] bg-[#FFFDFA]/95 px-6 py-8 text-center shadow-xl">
          <h2 className="font-kawaii text-3xl font-bold text-[#B33926] sm:text-4xl">
            Virtual hugs for ya!
          </h2>

          <div className="relative my-3">
            <button
              type="button"
              onClick={sendHug}
              aria-label="Send another big sister virtual hug"
              className="group cursor-pointer rounded-3xl p-2 transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-[#E65336]"
            >
              <VirtualHugBuddy
                key={squeezeKey}
                isSqueezing={squeezeKey > 0}
                className="h-44 w-52 sm:h-52 sm:w-60"
              />
            </button>

            {floatingHearts.map((id, i) => (
              <Heart
                key={id}
                className="animate-float-heart pointer-events-none absolute top-8 h-6 w-6 fill-[#E97288] text-[#E97288]"
                style={{ left: `${22 + (i % 5) * 14}%` }}
                aria-hidden="true"
              />
            ))}
          </div>

          <p className="font-kawaii text-xl font-bold tracking-wide text-[#C4432D] sm:text-3xl">
            BIGGEST SISTER HUG <span className="whitespace-nowrap">× {hugCount}</span>
          </p>
          {squeezeKey > 0 && (
            <p className="font-handwriting mt-1 text-base font-bold text-[#9E3422]">
              Sending a warm sister squeeze! ♡
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={sendHug}
              className="font-handwriting min-h-[46px] rounded-full border-2 border-[#F4C4CE] bg-[#FFF0F3] px-5 py-2 text-lg font-bold text-[#9E3422] transition hover:bg-[#FDE2E7]"
            >
              Tap for Another Squeeze ♡
            </button>

            <button
              type="button"
              onClick={goNext}
              className="font-kawaii inline-flex min-h-[46px] items-center gap-1.5 rounded-full bg-[#E65336] px-6 py-2 text-base font-bold text-white shadow-[0_4px_0_#B7371F] transition hover:-translate-y-0.5 hover:bg-[#D9472B]"
            >
              Final Surprise
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* SLIDE 3: Warm Tangerine-Orange Finale Card "I LOVE YOU" */}
      {slide === 3 && (
        <div className="mx-auto mt-4 flex max-w-2xl flex-col items-center rounded-3xl border-[10px] border-[#F6986E] bg-[#FFFDFB] px-6 py-10 text-center shadow-2xl sm:px-10">
          <h1 className="font-kawaii text-5xl leading-none font-bold tracking-wider text-[#EF7A54] sm:text-7xl">
            I LOVE YOU
          </h1>

          <p className="font-handwriting mt-5 max-w-lg text-xl leading-relaxed font-bold text-[#3E2E27] sm:text-2xl">
            More wins my CEO! 😍 My graduate, my nail tech, my babyyy, oh my girl! 😍❤️
          </p>
          <p className="font-handwriting mt-2 max-w-lg text-lg text-[#9E3422] sm:text-xl">
            Happy Birthday, my sugar 😍😍 I love you more than words can say, though I just tried
            anyway 😂
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenCamera()}
              className="font-kawaii min-h-[48px] rounded-full bg-[#E65336] px-6 py-2.5 text-base font-bold text-white shadow-[0_5px_0_#B7371F] transition hover:-translate-y-0.5 hover:bg-[#D9472B]"
            >
              Open Photo Album (14)
            </button>

            <button
              type="button"
              onClick={onBackToPenguins}
              className="font-handwriting min-h-[48px] rounded-full border-2 border-[#F4C4CE] bg-white px-5 py-2 text-lg font-bold text-[#9E3422] hover:bg-[#FFF0F3]"
            >
              Back to Penguins
            </button>

            <button
              type="button"
              onClick={onReplayAll}
              className="font-handwriting inline-flex min-h-[48px] items-center gap-1.5 rounded-full border-2 border-[#EED5DA] bg-[#FFF8F6] px-4 py-2 text-lg font-bold text-[#6B524C] hover:bg-white"
            >
              <RotateCcw className="h-4 w-4" />
              Replay
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
