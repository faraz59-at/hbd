// Synthesized "Happy Birthday" melody using Web Audio API. Loops forever.
let ctx: AudioContext | null = null;
let masterGain: GainNode | null = null;
let timer: number | null = null;
let started = false;

const NOTE: Record<string, number> = {
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0,
  B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46,
};
// Happy Birthday melody [note, beats]
const SONG: Array<[string, number]> = [
  ["G4", 0.75], ["G4", 0.25], ["A4", 1], ["G4", 1], ["C5", 1], ["B4", 2],
  ["G4", 0.75], ["G4", 0.25], ["A4", 1], ["G4", 1], ["D5", 1], ["C5", 2],
  ["G4", 0.75], ["G4", 0.25], ["G5", 1], ["E5", 1], ["C5", 1], ["B4", 1], ["A4", 2],
  ["F5", 0.75], ["F5", 0.25], ["E5", 1], ["C5", 1], ["D5", 1], ["C5", 2],
];
const BPM = 120;
const BEAT = 60 / BPM;

function playNote(freq: number, start: number, dur: number) {
  if (!ctx || !masterGain) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(0.18, start + 0.02);
  gain.gain.linearRampToValueAtTime(0.12, start + dur * 0.7);
  gain.gain.linearRampToValueAtTime(0, start + dur);
  osc.connect(gain).connect(masterGain);
  osc.start(start);
  osc.stop(start + dur + 0.05);

  // soft harmony oscillator (octave below) for warmth
  const osc2 = ctx.createOscillator();
  const g2 = ctx.createGain();
  osc2.type = "sine";
  osc2.frequency.value = freq / 2;
  g2.gain.setValueAtTime(0, start);
  g2.gain.linearRampToValueAtTime(0.06, start + 0.02);
  g2.gain.linearRampToValueAtTime(0, start + dur);
  osc2.connect(g2).connect(masterGain);
  osc2.start(start);
  osc2.stop(start + dur + 0.05);
}

function scheduleLoop() {
  if (!ctx) return;
  let t = ctx.currentTime + 0.1;
  for (const [n, b] of SONG) {
    const dur = b * BEAT * 0.95;
    playNote(NOTE[n], t, dur);
    t += b * BEAT;
  }
  const totalMs = (t - ctx.currentTime) * 1000 + 800;
  timer = window.setTimeout(scheduleLoop, totalMs);
}

export function startMusic() {
  if (started || typeof window === "undefined") return;
  try {
    ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    masterGain = ctx.createGain();
    masterGain.gain.value = 0.5;
    masterGain.connect(ctx.destination);
    started = true;
    scheduleLoop();
  } catch (e) {
    console.warn("audio init failed", e);
  }
}

export function isMusicOn() { return started; }

export function setVolume(v: number) {
  if (masterGain) masterGain.gain.value = Math.max(0, Math.min(1, v));
}

export function playKnife() {
  if (!ctx || !masterGain) return;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(1200, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.25);
  g.gain.setValueAtTime(0.25, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
  osc.connect(g).connect(masterGain);
  osc.start();
  osc.stop(ctx.currentTime + 0.3);
}

export function playPop() {
  if (!ctx || !masterGain) return;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = "sine";
  osc.frequency.setValueAtTime(800, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.15);
  g.gain.setValueAtTime(0.3, ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
  osc.connect(g).connect(masterGain);
  osc.start();
  osc.stop(ctx.currentTime + 0.2);
}
