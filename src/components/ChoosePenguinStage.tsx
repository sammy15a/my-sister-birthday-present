import { Check, Sparkles } from 'lucide-react';
import { PENGUIN_CHOICES, type PenguinId } from '../utils/tributeData';
import { areAllPenguinsOpened } from '../utils/tributeLogic';
import { GiftPenguin } from './KawaiiIllustrations';

interface ChoosePenguinStageProps {
  openedPenguins: PenguinId[];
  onSelectPenguin: (id: PenguinId) => void;
  onOpenCamera: () => void;
}

export function ChoosePenguinStage({
  openedPenguins,
  onSelectPenguin,
  onOpenCamera,
}: ChoosePenguinStageProps) {
  const allDone = areAllPenguinsOpened(openedPenguins);

  return (
    <section
      aria-label="Choose a penguin gift"
      className="animate-pop-in flex min-h-[460px] flex-col items-center justify-center rounded-3xl border-4 border-[#F2D5DC] bg-[#FFFDFB] px-5 py-8 text-center shadow-[0_18px_50px_rgba(145,70,84,0.12)] sm:min-h-[540px] sm:px-10 sm:py-10"
    >
      <h1 className="font-kawaii text-3xl font-bold text-[#B33926] sm:text-5xl">
        Choose a penguin
      </h1>
      <p className="font-handwriting mt-2 flex items-center justify-center gap-1.5 text-xl font-bold text-[#C4432D] sm:text-2xl">
        <span>Each one has something special to say</span>
        <Sparkles className="h-5 w-5 text-[#F6B84B]" aria-hidden="true" />
      </p>

      <div className="mt-8 grid w-full max-w-3xl grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
        {PENGUIN_CHOICES.map((choice, idx) => {
          const opened = openedPenguins.includes(choice.id);
          return (
            <button
              key={choice.id}
              type="button"
              onClick={() => onSelectPenguin(choice.id)}
              className="group relative flex flex-col items-center rounded-2xl border-2 border-transparent bg-[#FFF8F6] px-4 py-5 transition hover:-translate-y-1.5 hover:border-[#F4C4CE] hover:bg-[#FFF0F3] hover:shadow-md focus-visible:outline-2 focus-visible:outline-[#E65336]"
            >
              {opened && (
                <span className="font-handwriting absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-[#E65336]/12 px-2.5 py-0.5 text-xs font-bold text-[#B33926]">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  Opened
                </span>
              )}

              <div className="transition-transform duration-300 group-hover:scale-105">
                <GiftPenguin
                  bowColor={choice.bowColor}
                  boxColor={choice.boxColor}
                  opened={opened}
                  variant={idx}
                  className="h-40 w-36 sm:h-44 sm:w-40"
                />
              </div>

              <span className="font-kawaii mt-2 text-lg font-bold text-[#2E2624]">
                {choice.name}
              </span>
              <span className="font-handwriting text-sm text-[#7A5E58]">{choice.hint}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-4 text-sm text-[#7A5E58]">
        <span className="font-handwriting text-base font-bold text-[#9E3422]">
          {openedPenguins.length} of 3 gifts unwrapped
          {allDone ? ' — all surprises unlocked!' : ''}
        </span>
        <span aria-hidden="true" className="text-[#D9B8BF]">
          ·
        </span>
        <button
          type="button"
          onClick={onOpenCamera}
          className="font-handwriting min-h-[40px] rounded-xl border border-[#F2C7D0] bg-white px-3.5 py-1.5 text-base font-bold text-[#9E3422] shadow-sm transition hover:bg-[#FFF0F3]"
        >
          Open Memory Camera (14 photos)
        </button>
      </div>
    </section>
  );
}
