export interface MusicNoteEvent {
  /** Beat offset in eighth-note steps (0..63) */
  step: number;
  freq: number;
  durationSteps: number;
  voice: 'bass' | 'arp' | 'melody';
}

export const PHOTOGRAPH_TRACK = {
  title: 'Photograph',
  artist: 'Ed Sheeran',
  durationSeconds: 260,
  audioUrl:
    'https://archive.org/download/edsheeranphotographomebeforeyou/Ed%20Sheeran%20-%20Photograph%20%E2%80%A2%20Me%20Before%20You.mp4',
  fallbackAudioUrl:
    'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/11/4f/6a/114f6ad0-165c-1e3c-8fbd-df4707d7ae26/mzaf_12480083080052535279.plus.aac.p.m4a',
  artworkUrl:
    'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/2d/36/f9/2d36f9a7-2c3e-ce0f-7fb6-036feecb221f/825646974450.jpg/100x100bb.jpg',
  bpm: 106,
  totalSteps: 64,
};

// Offline fallback felt-piano arrangement if streaming preview is blocked
export const PHOTOGRAPH_SEQUENCE: MusicNoteEvent[] = [
  { step: 0, freq: 164.81, durationSteps: 7, voice: 'bass' },
  { step: 0, freq: 246.94, durationSteps: 2, voice: 'arp' },
  { step: 2, freq: 329.63, durationSteps: 2, voice: 'arp' },
  { step: 4, freq: 246.94, durationSteps: 2, voice: 'arp' },
  { step: 6, freq: 329.63, durationSteps: 2, voice: 'arp' },
  { step: 0, freq: 415.3, durationSteps: 2, voice: 'melody' },
  { step: 2, freq: 415.3, durationSteps: 2, voice: 'melody' },
  { step: 4, freq: 369.99, durationSteps: 2, voice: 'melody' },
  { step: 6, freq: 329.63, durationSteps: 2, voice: 'melody' },

  { step: 8, freq: 138.59, durationSteps: 7, voice: 'bass' },
  { step: 8, freq: 207.65, durationSteps: 2, voice: 'arp' },
  { step: 10, freq: 329.63, durationSteps: 2, voice: 'arp' },
  { step: 12, freq: 207.65, durationSteps: 2, voice: 'arp' },
  { step: 14, freq: 329.63, durationSteps: 2, voice: 'arp' },
  { step: 8, freq: 415.3, durationSteps: 2, voice: 'melody' },
  { step: 10, freq: 369.99, durationSteps: 2, voice: 'melody' },
  { step: 12, freq: 329.63, durationSteps: 3, voice: 'melody' },

  { step: 16, freq: 123.47, durationSteps: 7, voice: 'bass' },
  { step: 16, freq: 185.0, durationSteps: 2, voice: 'arp' },
  { step: 18, freq: 311.13, durationSteps: 2, voice: 'arp' },
  { step: 20, freq: 185.0, durationSteps: 2, voice: 'arp' },
  { step: 22, freq: 311.13, durationSteps: 2, voice: 'arp' },
  { step: 16, freq: 369.99, durationSteps: 2, voice: 'melody' },
  { step: 18, freq: 369.99, durationSteps: 2, voice: 'melody' },
  { step: 20, freq: 329.63, durationSteps: 2, voice: 'melody' },
  { step: 22, freq: 311.13, durationSteps: 2, voice: 'melody' },

  { step: 24, freq: 110.0, durationSteps: 7, voice: 'bass' },
  { step: 24, freq: 164.81, durationSteps: 2, voice: 'arp' },
  { step: 26, freq: 277.18, durationSteps: 2, voice: 'arp' },
  { step: 28, freq: 164.81, durationSteps: 2, voice: 'arp' },
  { step: 30, freq: 277.18, durationSteps: 2, voice: 'arp' },
  { step: 24, freq: 329.63, durationSteps: 2, voice: 'melody' },
  { step: 26, freq: 369.99, durationSteps: 2, voice: 'melody' },
  { step: 28, freq: 415.3, durationSteps: 2, voice: 'melody' },
  { step: 30, freq: 369.99, durationSteps: 2, voice: 'melody' },

  { step: 32, freq: 164.81, durationSteps: 7, voice: 'bass' },
  { step: 32, freq: 246.94, durationSteps: 2, voice: 'arp' },
  { step: 34, freq: 329.63, durationSteps: 2, voice: 'arp' },
  { step: 36, freq: 246.94, durationSteps: 2, voice: 'arp' },
  { step: 38, freq: 329.63, durationSteps: 2, voice: 'arp' },
  { step: 32, freq: 493.88, durationSteps: 1.5, voice: 'melody' },
  { step: 33.5, freq: 554.37, durationSteps: 1.5, voice: 'melody' },
  { step: 35, freq: 493.88, durationSteps: 1.5, voice: 'melody' },
  { step: 36.5, freq: 415.3, durationSteps: 1.5, voice: 'melody' },
  { step: 38, freq: 369.99, durationSteps: 2, voice: 'melody' },

  { step: 40, freq: 138.59, durationSteps: 7, voice: 'bass' },
  { step: 40, freq: 207.65, durationSteps: 2, voice: 'arp' },
  { step: 42, freq: 329.63, durationSteps: 2, voice: 'arp' },
  { step: 44, freq: 207.65, durationSteps: 2, voice: 'arp' },
  { step: 46, freq: 329.63, durationSteps: 2, voice: 'arp' },
  { step: 40, freq: 493.88, durationSteps: 1.5, voice: 'melody' },
  { step: 41.5, freq: 554.37, durationSteps: 1.5, voice: 'melody' },
  { step: 43, freq: 493.88, durationSteps: 1.5, voice: 'melody' },
  { step: 44.5, freq: 415.3, durationSteps: 1.5, voice: 'melody' },
  { step: 46, freq: 329.63, durationSteps: 2, voice: 'melody' },

  { step: 48, freq: 110.0, durationSteps: 7, voice: 'bass' },
  { step: 48, freq: 164.81, durationSteps: 2, voice: 'arp' },
  { step: 50, freq: 277.18, durationSteps: 2, voice: 'arp' },
  { step: 52, freq: 164.81, durationSteps: 2, voice: 'arp' },
  { step: 54, freq: 277.18, durationSteps: 2, voice: 'arp' },
  { step: 48, freq: 329.63, durationSteps: 1.5, voice: 'melody' },
  { step: 49.5, freq: 369.99, durationSteps: 1.5, voice: 'melody' },
  { step: 51, freq: 415.3, durationSteps: 1.5, voice: 'melody' },
  { step: 52.5, freq: 440.0, durationSteps: 2, voice: 'melody' },
  { step: 54.5, freq: 415.3, durationSteps: 1.5, voice: 'melody' },

  { step: 56, freq: 123.47, durationSteps: 7, voice: 'bass' },
  { step: 56, freq: 185.0, durationSteps: 2, voice: 'arp' },
  { step: 58, freq: 311.13, durationSteps: 2, voice: 'arp' },
  { step: 60, freq: 185.0, durationSteps: 2, voice: 'arp' },
  { step: 62, freq: 246.94, durationSteps: 2, voice: 'arp' },
  { step: 56, freq: 369.99, durationSteps: 2, voice: 'melody' },
  { step: 58, freq: 415.3, durationSteps: 2, voice: 'melody' },
  { step: 60, freq: 369.99, durationSteps: 2, voice: 'melody' },
  { step: 62, freq: 329.63, durationSteps: 2, voice: 'melody' },
];

let sharedAudioCtx: AudioContext | null = null;
let originalAudioEl: HTMLAudioElement | null = null;
let audioStage: 'full' | 'preview' | 'failed' = 'full';
let songMasterGain: GainNode | null = null;
let songFilter: BiquadFilterNode | null = null;
let songSchedulerTimer: number | null = null;
let songPlaying = false;
let nextStepIndex = 0;
let nextStepTime = 0;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) {
    return null;
  }
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function getOriginalAudioElement(): HTMLAudioElement | null {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') {
    return null;
  }
  if (!originalAudioEl) {
    originalAudioEl = new Audio(PHOTOGRAPH_TRACK.audioUrl);
    originalAudioEl.loop = true;
    originalAudioEl.preload = 'auto';
    originalAudioEl.volume = 0.65;
    originalAudioEl.addEventListener('error', () => {
      if (!originalAudioEl) {
        return;
      }
      if (audioStage === 'full' && PHOTOGRAPH_TRACK.fallbackAudioUrl) {
        audioStage = 'preview';
        originalAudioEl.src = PHOTOGRAPH_TRACK.fallbackAudioUrl;
        if (songPlaying) {
          originalAudioEl.play().catch(() => {
            if (songPlaying && songSchedulerTimer === null) {
              startSynthFallback();
            }
          });
        }
        return;
      }
      audioStage = 'failed';
      if (songPlaying && songSchedulerTimer === null) {
        startSynthFallback();
      }
    });
  }
  return originalAudioEl;
}

function ensureSongBus(ctx: AudioContext): { gain: GainNode; filter: BiquadFilterNode } {
  if (!songMasterGain || !songFilter) {
    songMasterGain = ctx.createGain();
    songMasterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

    songFilter = ctx.createBiquadFilter();
    songFilter.type = 'lowpass';
    songFilter.frequency.setValueAtTime(1650, ctx.currentTime);
    songFilter.Q.setValueAtTime(0.6, ctx.currentTime);

    const delay = ctx.createDelay(0.5);
    delay.delayTime.setValueAtTime(0.21, ctx.currentTime);
    const echoGain = ctx.createGain();
    echoGain.gain.setValueAtTime(0.18, ctx.currentTime);

    songFilter.connect(songMasterGain);
    songFilter.connect(delay);
    delay.connect(echoGain);
    echoGain.connect(songMasterGain);
    songMasterGain.connect(ctx.destination);
  }
  return { gain: songMasterGain, filter: songFilter };
}

function scheduleMusicNote(
  ctx: AudioContext,
  dest: AudioNode,
  event: MusicNoteEvent,
  when: number,
  stepSec: number,
): void {
  const osc = ctx.createOscillator();
  const noteGain = ctx.createGain();
  const dur = Math.max(0.18, event.durationSteps * stepSec);

  osc.type = event.voice === 'arp' ? 'triangle' : 'sine';
  osc.frequency.setValueAtTime(event.freq, when);

  const peak =
    event.voice === 'melody' ? 0.14 : event.voice === 'bass' ? 0.12 : 0.065;

  noteGain.gain.setValueAtTime(0.0001, when);
  noteGain.gain.exponentialRampToValueAtTime(peak, when + 0.025);
  noteGain.gain.exponentialRampToValueAtTime(0.0001, when + dur);

  osc.connect(noteGain);
  noteGain.connect(dest);
  osc.start(when);
  osc.stop(when + dur + 0.04);
}

function startSynthFallback(): boolean {
  try {
    const ctx = getAudioContext();
    if (!ctx) {
      return false;
    }
    const { gain, filter } = ensureSongBus(ctx);
    const stepSec = 60 / PHOTOGRAPH_TRACK.bpm / 2;

    songPlaying = true;
    nextStepIndex = 0;
    nextStepTime = ctx.currentTime + 0.05;

    gain.gain.cancelScheduledValues(ctx.currentTime);
    gain.gain.setValueAtTime(Math.max(0.0001, gain.gain.value), ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.65, ctx.currentTime + 0.35);

    const scheduleAhead = () => {
      if (!songPlaying || !sharedAudioCtx) {
        return;
      }
      const lookAheadUntil = sharedAudioCtx.currentTime + 0.25;
      while (nextStepTime < lookAheadUntil) {
        const events = PHOTOGRAPH_SEQUENCE.filter(
          (n) => Math.floor(n.step) === nextStepIndex,
        );
        for (const evt of events) {
          const fracOffset = (evt.step - Math.floor(evt.step)) * stepSec;
          scheduleMusicNote(sharedAudioCtx, filter, evt, nextStepTime + fracOffset, stepSec);
        }
        nextStepTime += stepSec;
        nextStepIndex = (nextStepIndex + 1) % PHOTOGRAPH_TRACK.totalSteps;
      }
    };

    scheduleAhead();
    songSchedulerTimer = window.setInterval(scheduleAhead, 90);
    return true;
  } catch {
    songPlaying = false;
    return false;
  }
}

export function startPhotographTheme(): boolean {
  if (songPlaying) {
    return true;
  }
  songPlaying = true;
  if (audioStage !== 'failed') {
    const audio = getOriginalAudioElement();
    if (audio) {
      audio.volume = 0.65;
      audio.play().catch(() => {
        if (songPlaying && songSchedulerTimer === null) {
          startSynthFallback();
        }
      });
      return true;
    }
  }
  return startSynthFallback();
}

export function stopPhotographTheme(): void {
  songPlaying = false;
  if (originalAudioEl) {
    try {
      originalAudioEl.pause();
    } catch {
      // Ignore pause errors
    }
  }
  if (songSchedulerTimer !== null) {
    window.clearInterval(songSchedulerTimer);
    songSchedulerTimer = null;
  }
  if (sharedAudioCtx && songMasterGain) {
    try {
      const now = sharedAudioCtx.currentTime;
      songMasterGain.gain.cancelScheduledValues(now);
      songMasterGain.gain.setValueAtTime(Math.max(0.0001, songMasterGain.gain.value), now);
      songMasterGain.gain.linearRampToValueAtTime(0.0001, now + 0.18);
    } catch {
      // Ignore fade out errors
    }
  }
}

export function playBirthdayChime(enabled: boolean): void {
  if (!enabled) {
    return;
  }
  try {
    const ctx = getAudioContext();
    if (!ctx) {
      return;
    }

    const freqs = [523.25, 659.25, 783.99, 987.77, 1174.66];
    const now = ctx.currentTime;

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.1);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.075, now + idx * 0.1 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.1 + 0.75);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.1);
      osc.stop(now + idx * 0.1 + 0.8);
    });
  } catch {
    // Ignore audio errors on restricted devices
  }
}

export function playHappyBirthdayTune(enabled: boolean): void {
  if (!enabled) {
    return;
  }
  try {
    const ctx = getAudioContext();
    if (!ctx) {
      return;
    }

    const notes: Array<{ freq: number; delay: number; dur: number }> = [
      { freq: 523.25, delay: 0.0, dur: 0.24 },
      { freq: 523.25, delay: 0.26, dur: 0.18 },
      { freq: 587.33, delay: 0.46, dur: 0.4 },
      { freq: 523.25, delay: 0.9, dur: 0.4 },
      { freq: 698.46, delay: 1.34, dur: 0.4 },
      { freq: 659.25, delay: 1.78, dur: 0.75 },
    ];
    const now = ctx.currentTime;

    notes.forEach(({ freq, delay, dur }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + delay);
      gain.gain.setValueAtTime(0.0001, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.07, now + delay + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + dur + 0.05);
    });
  } catch {
    // Ignore audio errors
  }
}

export function playSoftTap(enabled: boolean): void {
  if (!enabled) {
    return;
  }
  try {
    const ctx = getAudioContext();
    if (!ctx) {
      return;
    }
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(660, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.035, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  } catch {
    // Ignore audio errors
  }
}
