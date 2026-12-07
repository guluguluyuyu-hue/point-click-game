// Little sounds, made on the spot with WebAudio — no files, no network.
// A soft chime for a pickup, a low thunk for a lock, a rising arpeggio for the win.
let context = null;
let muted = false;

function audio() {
  if (context === null) {
    const AudioContext = window.AudioContext ?? window.webkitAudioContext;
    if (!AudioContext) return null;
    context = new AudioContext();
  }
  if (context.state === 'suspended') void context.resume();
  return context;
}

function tone(when, frequency, duration, type, gain) {
  const ctx = audio();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.value = frequency;
  amp.gain.setValueAtTime(0, when);
  amp.gain.linearRampToValueAtTime(gain, when + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, when + duration);
  osc.connect(amp).connect(ctx.destination);
  osc.start(when);
  osc.stop(when + duration + 0.05);
}

const SCORES = {
  pickup: [[523, 0, .18, 'sine', .12], [784, .09, .22, 'sine', .1]],
  talk: [[392, 0, .14, 'triangle', .08], [330, .1, .16, 'triangle', .07]],
  unlock: [[196, 0, .12, 'square', .06], [294, .1, .2, 'square', .06]],
  step: [[262, 0, .1, 'triangle', .05]],
  crank: [[220, 0, .1, 'square', .05], [262, .09, .1, 'square', .05], [311, .18, .14, 'square', .05]],
  clean: [[660, 0, .12, 'sine', .07], [880, .08, .16, 'sine', .06]],
  oil: [[330, 0, .16, 'sine', .07], [262, .12, .2, 'sine', .06]],
  error: [[147, 0, .18, 'sawtooth', .05]],
  win: [[523, 0, .25, 'sine', .12], [659, .14, .25, 'sine', .12], [784, .28, .3, 'sine', .12], [1047, .42, .5, 'sine', .12]],
};

/** Play the named cue. Safe to call before any user gesture: it stays silent until one. */
export function playSound(name) {
  if (muted) return;
  const score = SCORES[name];
  if (!score) return;
  const ctx = audio();
  if (!ctx) return;
  const start = ctx.currentTime + 0.01;
  for (const [frequency, offset, duration, type, gain] of score) {
    tone(start + offset, frequency, duration, type, gain);
  }
}

export function toggleMute() {
  muted = !muted;
  return muted;
}
