import { useCallback, useEffect, useState } from 'react';
import { Music, Pause, Play, RotateCcw, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';
import { CameraAlbumModal } from './components/CameraAlbumModal';
import { ChoosePenguinStage } from './components/ChoosePenguinStage';
import { GiftCakeStage } from './components/GiftCakeStage';
import { GiftCollageStage } from './components/GiftCollageStage';
import { GiftLetterStage } from './components/GiftLetterStage';
import { GiftPromptStage } from './components/GiftPromptStage';
import { launchCelebrationConfetti } from './utils/confetti';
import {
  PHOTOGRAPH_TRACK,
  playBirthdayChime,
  playHappyBirthdayTune,
  playSoftTap,
  startPhotographTheme,
  stopPhotographTheme,
} from './utils/soundChime';
import { MEMORY_PHOTOS, type GiftStage, type PenguinId } from './utils/tributeData';
import {
  CANDLE_BLOWN_KEY,
  OPENED_PENGUINS_KEY,
  markPenguinOpened,
  stageForPenguin,
} from './utils/tributeLogic';

function readInitialStage(): GiftStage {
  if (typeof window === 'undefined') {
    return 'prompt';
  }
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1' ? 'choose' : 'prompt';
}

function readOpenedPenguins(): PenguinId[] {
  try {
    const raw = window.localStorage.getItem(OPENED_PENGUINS_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((x): x is PenguinId => x === 'cake' || x === 'letter' || x === 'collage')
      : [];
  } catch {
    return [];
  }
}

function readCandleLit(): boolean {
  try {
    const raw = window.localStorage.getItem(CANDLE_BLOWN_KEY);
    return raw === 'false' ? false : true;
  } catch {
    return true;
  }
}

export default function App() {
  const [stage, setStage] = useState<GiftStage>(readInitialStage);
  const [declineCount, setDeclineCount] = useState(0);
  const [openedPenguins, setOpenedPenguins] = useState<PenguinId[]>(readOpenedPenguins);
  const [candleLit, setCandleLit] = useState<boolean>(readCandleLit);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [songPlaying, setSongPlaying] = useState<boolean>(false);
  const [cameraOpen, setCameraOpen] = useState<boolean>(false);
  const [cameraPhotoId, setCameraPhotoId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(OPENED_PENGUINS_KEY, JSON.stringify(openedPenguins));
    } catch {
      // Ignore storage errors
    }
  }, [openedPenguins]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CANDLE_BLOWN_KEY, JSON.stringify(candleLit));
    } catch {
      // Ignore storage errors
    }
  }, [candleLit]);

  useEffect(() => {
    return () => {
      stopPhotographTheme();
    };
  }, []);

  const handleToggleSong = useCallback(() => {
    if (songPlaying) {
      stopPhotographTheme();
      setSongPlaying(false);
    } else {
      setSoundEnabled(true);
      const started = startPhotographTheme();
      setSongPlaying(started);
    }
  }, [songPlaying]);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (!next && songPlaying) {
        stopPhotographTheme();
        setSongPlaying(false);
      }
      return next;
    });
  }, [songPlaying]);

  const handleAcceptGift = useCallback(() => {
    setStage('choose');
    launchCelebrationConfetti();
    playBirthdayChime(soundEnabled);
    if (soundEnabled && !songPlaying) {
      const started = startPhotographTheme();
      setSongPlaying(started);
    }
  }, [soundEnabled, songPlaying]);

  const handleDeclineGift = useCallback(() => {
    playSoftTap(soundEnabled);
    setDeclineCount((c) => c + 1);
    setStage('rejected');
  }, [soundEnabled]);

  const handleRetryPrompt = useCallback(() => {
    playSoftTap(soundEnabled);
    setStage('prompt');
  }, [soundEnabled]);

  const handleSelectPenguin = useCallback(
    (id: PenguinId) => {
      playBirthdayChime(soundEnabled);
      setOpenedPenguins((prev) => markPenguinOpened(prev, id));
      setStage(stageForPenguin(id));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [soundEnabled],
  );

  const handleBlowCandle = useCallback(() => {
    setCandleLit(false);
    launchCelebrationConfetti();
    playHappyBirthdayTune(soundEnabled);
  }, [soundEnabled]);

  const handleRelightCandle = useCallback(() => {
    playSoftTap(soundEnabled);
    setCandleLit(true);
  }, [soundEnabled]);

  const handleOpenCamera = useCallback(
    (photoId?: string) => {
      playSoftTap(soundEnabled);
      setCameraPhotoId(photoId || null);
      setCameraOpen(true);
    },
    [soundEnabled],
  );

  const handleCelebrate = useCallback(() => {
    launchCelebrationConfetti();
    playBirthdayChime(soundEnabled);
  }, [soundEnabled]);

  const handleReplayAll = useCallback(() => {
    playSoftTap(soundEnabled);
    setDeclineCount(0);
    setStage('prompt');
  }, [soundEnabled]);

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-[#FDF4F5] px-3 py-4 sm:px-6 sm:py-8">
      {/* Minimal floating app utility & song controls */}
      <header className="mb-3 flex w-full max-w-4xl flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2.5">
          <span className="font-handwriting text-base font-bold text-[#9E3422] sm:text-lg">
            For My Big Sister ♡
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={handleToggleSong}
            aria-label={
              songPlaying
                ? `Pause ${PHOTOGRAPH_TRACK.title} by Ed Sheeran`
                : `Play ${PHOTOGRAPH_TRACK.title} by Ed Sheeran`
            }
            aria-pressed={songPlaying}
            className={`font-handwriting inline-flex min-h-[40px] items-center gap-2 rounded-full border px-3 py-1 text-sm font-bold shadow-xs transition focus-visible:outline-2 focus-visible:outline-[#E65336] ${
              songPlaying
                ? 'border-[#E65336]/40 bg-[#FFF0F3] text-[#9E3422]'
                : 'border-[#F2C7D0] bg-white text-[#7A5E58] hover:bg-[#FFF0F3]'
            }`}
          >
            {songPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5 shrink-0 text-[#E65336]" aria-hidden="true" />
                <span className="hidden xs:inline sm:inline">Photograph · Ed Sheeran</span>
                <span className="sm:hidden">Photograph</span>
                <span className="flex h-3 items-end gap-0.5" aria-hidden="true">
                  <span className="animate-eq-1 h-full w-0.5 rounded-full bg-[#E65336]" />
                  <span className="animate-eq-2 h-full w-0.5 rounded-full bg-[#E65336]" />
                  <span className="animate-eq-3 h-full w-0.5 rounded-full bg-[#E65336]" />
                </span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 shrink-0 text-[#E65336]" aria-hidden="true" />
                <Music className="h-3.5 w-3.5 shrink-0 text-[#C4432D] sm:hidden" aria-hidden="true" />
                <span className="hidden sm:inline">Play “Photograph”</span>
                <span className="sm:hidden">Photograph</span>
              </>
            )}
          </button>

          {stage !== 'prompt' && stage !== 'rejected' && (
            <button
              type="button"
              onClick={handleReplayAll}
              aria-label="Replay surprise from beginning"
              className="font-handwriting inline-flex min-h-[40px] items-center gap-1 rounded-full border border-[#F2C7D0] bg-white px-3 py-1 text-sm font-bold text-[#7A5E58] shadow-xs transition hover:bg-[#FFF0F3]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Start Over</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleCelebrate}
            aria-label="Launch celebration confetti"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F2C7D0] bg-white text-[#E65336] shadow-xs transition hover:bg-[#FFF0F3]"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
            aria-pressed={soundEnabled}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F2C7D0] bg-white text-[#7A5E58] shadow-xs transition hover:bg-[#FFF0F3]"
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Focused Stage Card */}
      <main className="w-full max-w-4xl">
        {(stage === 'prompt' || stage === 'rejected') && (
          <GiftPromptStage
            rejected={stage === 'rejected'}
            declineCount={declineCount}
            onAccept={handleAcceptGift}
            onDecline={handleDeclineGift}
            onRetry={handleRetryPrompt}
          />
        )}

        {stage === 'choose' && (
          <ChoosePenguinStage
            openedPenguins={openedPenguins}
            onSelectPenguin={handleSelectPenguin}
            onOpenCamera={() => handleOpenCamera()}
          />
        )}

        {stage === 'gift1' && (
          <GiftCakeStage
            candleLit={candleLit}
            onBlowCandle={handleBlowCandle}
            onRelightCandle={handleRelightCandle}
            onOpenCamera={() => handleOpenCamera()}
            onBack={() => {
              playSoftTap(soundEnabled);
              setStage('choose');
            }}
            onGoToNextGift={() => handleSelectPenguin('letter')}
          />
        )}

        {stage === 'gift2' && (
          <GiftLetterStage
            onOpenCamera={handleOpenCamera}
            onBack={() => {
              playSoftTap(soundEnabled);
              setStage('choose');
            }}
            onGoToNextGift={() => handleSelectPenguin('collage')}
          />
        )}

        {stage === 'gift3' && (
          <GiftCollageStage
            onOpenCamera={handleOpenCamera}
            onBackToPenguins={() => {
              playSoftTap(soundEnabled);
              setStage('choose');
            }}
            onReplayAll={handleReplayAll}
            onCelebrate={handleCelebrate}
          />
        )}
      </main>

      <CameraAlbumModal
        open={cameraOpen}
        photos={MEMORY_PHOTOS}
        initialPhotoId={cameraPhotoId}
        onClose={() => setCameraOpen(false)}
      />
      <Analytics />
    </div>
  );
}
