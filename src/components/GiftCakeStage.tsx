import { ArrowLeft, Flame, Sparkles } from 'lucide-react';
import {
  KawaiiCameraIcon,
  KawaiiChickSticker,
  PartyCakePenguin,
  ScrapbookCookieButton,
} from './KawaiiIllustrations';

interface GiftCakeStageProps {
  candleLit: boolean;
  onBlowCandle: () => void;
  onRelightCandle: () => void;
  onOpenCamera: () => void;
  onBack: () => void;
  onGoToNextGift: () => void;
}

export function GiftCakeStage({
  candleLit,
  onBlowCandle,
  onRelightCandle,
  onOpenCamera,
  onBack,
  onGoToNextGift,
}: GiftCakeStageProps) {
  return (
    <section
      aria-label="Birthday cake gift"
      className="bg-pink-gingham animate-pop-in relative overflow-hidden rounded-3xl border-4 border-[#F4C4CE] p-4 shadow-[0_18px_50px_rgba(145,70,84,0.14)] sm:p-8"
    >
      {/* Top scrapbook sticker controls */}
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
            onClick={onOpenCamera}
            aria-label="Open 14-photo memory camera"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl border-2 border-[#F4C4CE] bg-white px-2.5 py-1 shadow-sm transition hover:-translate-y-0.5 hover:bg-[#FFF0F3]"
          >
            <KawaiiCameraIcon className="h-8 w-8" />
            <span className="font-handwriting hidden text-sm font-bold text-[#9E3422] sm:inline">
              14 Photos
            </span>
          </button>
        </div>

        <ScrapbookCookieButton
          label="Next Gift"
          onClick={onGoToNextGift}
          ariaLabel="Open next penguin gift"
        />
      </div>

      {/* Main scrapbook cream sheet */}
      <div className="relative mx-auto mt-4 flex max-w-3xl flex-col items-center rounded-3xl border-2 border-[#F1D8DD] bg-[#FFFDFA]/95 px-5 py-8 text-center shadow-inner sm:px-10 sm:py-10">
        {/* Cute party chick sticker top-left */}
        <div className="pointer-events-none absolute top-3 left-3 hidden sm:block">
          <KawaiiChickSticker className="h-16 w-16 -rotate-6" />
        </div>

        {/* Doodle sparkles */}
        <Sparkles
          className="pointer-events-none absolute top-5 right-6 h-7 w-7 text-[#F6B84B]"
          aria-hidden="true"
        />

        <h1 className="font-kawaii text-4xl font-bold tracking-wide text-[#D95B72] sm:text-6xl">
          HAPPY BIRTHDAY
        </h1>

        <p className="font-handwriting mt-2 max-w-xl text-lg text-[#5D4C48] sm:text-xl">
          “Today the world celebrates the day you arrived, and I’m one of the luckiest people in
          it, because I have you as my big sister.”
        </p>

        {/* Interactive Cake Penguin */}
        <div className="relative mt-4 flex flex-col items-center">
          <span className="font-handwriting -mb-3 -translate-x-24 -rotate-12 text-lg font-bold text-[#7A625B] sm:-translate-x-28">
            {candleLit ? 'Make a wish...' : 'Wish sent!!'}
          </span>

          <button
            type="button"
            onClick={candleLit ? onBlowCandle : onRelightCandle}
            aria-label={candleLit ? 'Blow out the birthday candle' : 'Relight the birthday candle'}
            className="group cursor-pointer rounded-3xl p-2 transition hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-[#E65336]"
          >
            <PartyCakePenguin candleLit={candleLit} className="h-56 w-56 sm:h-64 sm:w-64" />
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
          {candleLit ? (
            <button
              type="button"
              onClick={onBlowCandle}
              className="font-kawaii inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#E65336] px-6 py-2.5 text-base font-bold text-white shadow-[0_5px_0_#B7371F] transition hover:-translate-y-0.5 hover:bg-[#D9472B] active:translate-y-0.5"
            >
              <Flame className="h-4 w-4" />
              Blow Out Candle &amp; Make a Wish
            </button>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="font-handwriting rounded-2xl bg-[#FFF3CD] px-4 py-2 text-lg font-bold text-[#8A5A12]">
                May this year hold more joy than you have room for!
              </span>
              <button
                type="button"
                onClick={onRelightCandle}
                className="font-handwriting min-h-[44px] rounded-full border-2 border-[#F2C7D0] bg-white px-4 py-1.5 text-base font-bold text-[#9E3422] hover:bg-[#FFF0F3]"
              >
                Relight Candle
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
