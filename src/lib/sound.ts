/**
 * Synthesized sound effects using the Web Audio API — no audio files to
 * bundle or load. Respects the user's sound setting via a getter passed
 * in at call time, since this module has no React state of its own.
 */

let audioCtx: AudioContext | null = null;

function ensureAudio(): AudioContext {
  if (!audioCtx) {
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new Ctor();
  }
  return audioCtx;
}

function tone(freq: number, dur: number, type: OscillatorType = "sine", gain = 0.06, delay = 0) {
  try {
    const ctx = ensureAudio();
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.value = gain;
    osc.connect(g);
    g.connect(ctx.destination);
    const t0 = ctx.currentTime + delay;
    osc.start(t0);
    g.gain.setValueAtTime(gain, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.stop(t0 + dur);
  } catch {
    // Audio can fail silently (autoplay policy, unsupported browser) — never throw.
  }
}

export const sfx = {
  correct: () => tone(700, 0.05, "sine", 0.04),
  wrong: () => tone(160, 0.15, "sawtooth", 0.06),
  success: () => {
    tone(523, 0.12, "sine", 0.06, 0);
    tone(659, 0.12, "sine", 0.06, 0.1);
    tone(784, 0.18, "sine", 0.06, 0.2);
  },
  achievement: () => {
    tone(392, 0.1, "square", 0.05, 0);
    tone(523, 0.1, "square", 0.05, 0.1);
    tone(659, 0.1, "square", 0.05, 0.2);
    tone(784, 0.25, "square", 0.06, 0.3);
  },
  levelup: () => {
    tone(440, 0.1, "triangle", 0.06, 0);
    tone(554, 0.1, "triangle", 0.06, 0.08);
    tone(659, 0.1, "triangle", 0.06, 0.16);
    tone(880, 0.3, "triangle", 0.07, 0.24);
  },
  boss: () => {
    tone(110, 0.3, "sawtooth", 0.08, 0);
    tone(146, 0.3, "sawtooth", 0.08, 0.15);
    tone(196, 0.4, "sawtooth", 0.09, 0.3);
  },
};

export type SfxName = keyof typeof sfx;

/** Plays a sound only if the user's sound setting is enabled. */
export function playIfEnabled(name: SfxName, soundEnabled: boolean) {
  if (!soundEnabled) return;
  sfx[name]();
}
