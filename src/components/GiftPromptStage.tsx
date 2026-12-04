import { CryingPenguin, PleadingPenguin } from './KawaiiIllustrations';
import { getNoScreenCopy } from '../utils/tributeLogic';

interface GiftPromptStageProps {
  rejected: boolean;
  declineCount: number;
  onAccept: () => void;
  onDecline: () => void;
  onRetry: () => void;
}

export function GiftPromptStage({
  rejected,
  declineCount,
  onAccept,
  onDecline,
  onRetry,
}: GiftPromptStageProps) {
  if (rejected) {
    const copy = getNoScreenCopy(declineCount);
    return (
      <section
        aria-label="Gift declined reaction"
        className="animate-pop-in flex min-h-[460px] flex-col items-center justify-center rounded-3xl border-4 border-[#F2D5DC] bg-[#FFFDFB] px-6 py-10 text-center shadow-[0_18px_50px_rgba(145,70,84,0.12)] sm:min-h-[540px] sm:px-12"
      >
        <h1 className="font-kawaii text-3xl font-bold tracking-tight text-[#2E2624] sm:text-5xl">
          {copy.headline}
        </h1>

        <p className="font-handwriting mt-2 max-w-md text-lg text-[#7A5E58] sm:text-xl">
          {copy.subline}
        </p>

        <div className="animate-kawaii-wiggle my-6">
          <CryingPenguin className="h-44 w-44 sm:h-52 sm:w-52" />
        </div>

        <button
          type="button"
          onClick={onRetry}
          className="font-kawaii relative min-h-[54px] min-w-[210px] rounded-full bg-[#E65336] px-10 py-3.5 text-2xl font-bold tracking-wide text-white shadow-[0_6px_0_#B7371F] transition hover:-translate-y-0.5 hover:bg-[#D9472B] active:translate-y-1 active:shadow-[0_2px_0_#B7371F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E65336]"
        >
          <span className="pointer-events-none absolute top-1.5 left-5 h-2.5 w-10 rounded-full bg-white/35" />
          TRY AGAIN
        </button>
      </section>
    );
  }

  return (
    <section
      aria-label="Accept birthday gift prompt"
      className="animate-pop-in flex min-h-[460px] flex-col items-center justify-center rounded-3xl border-4 border-[#F2D5DC] bg-[#FFFDFB] px-6 py-10 text-center shadow-[0_18px_50px_rgba(145,70,84,0.12)] sm:min-h-[540px] sm:px-12"
    >
      <p className="font-handwriting text-lg font-bold tracking-wide text-[#C4432D] sm:text-xl">
        A birthday surprise from your little sister
      </p>

      <h1 className="font-kawaii mt-2 text-3xl font-bold tracking-tight text-[#2E2624] sm:text-5xl">
        PLS ACCEPT THE GIFT
      </h1>

      <div className="animate-kawaii-bob my-6">
        <PleadingPenguin className="h-44 w-44 sm:h-52 sm:w-52" />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-8">
        <button
          type="button"
          onClick={onAccept}
          className="font-kawaii relative min-h-[54px] min-w-[140px] -rotate-2 rounded-full bg-[#E65336] px-8 py-3.5 text-2xl font-bold tracking-wide text-white shadow-[0_6px_0_#B7371F] transition hover:-translate-y-0.5 hover:rotate-0 hover:bg-[#D9472B] active:translate-y-1 active:shadow-[0_2px_0_#B7371F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E65336]"
        >
          <span className="pointer-events-none absolute top-1.5 left-4 h-2 w-8 rounded-full bg-white/35" />
          YES
        </button>

        <button
          type="button"
          onClick={onDecline}
          className="font-kawaii relative min-h-[54px] min-w-[140px] rotate-2 rounded-full bg-[#E65336] px-8 py-3.5 text-2xl font-bold tracking-wide text-white shadow-[0_6px_0_#B7371F] transition hover:-translate-y-0.5 hover:rotate-0 hover:bg-[#D9472B] active:translate-y-1 active:shadow-[0_2px_0_#B7371F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E65336]"
        >
          <span className="pointer-events-none absolute top-1.5 left-4 h-2 w-8 rounded-full bg-white/35" />
          NO
        </button>
      </div>
    </section>
  );
}
