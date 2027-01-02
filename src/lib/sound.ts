import { getMasterBus } from '@web-kits/audio';
import { playArchiveSound, type ArchiveSound } from './sound-palette';

const key = 'janvi:sound';
const volume = .8;
let preference: boolean | undefined;
let engine: { ctx: AudioContext; bus: GainNode } | undefined;
let lastPlayed = -Infinity;
let lastBackgroundCue = -Infinity;

export function soundEnabled() {
  if (preference !== undefined) return preference;
  try {
    const saved = localStorage.getItem(key);
    if (saved === 'on' || saved === 'off') return saved === 'on';
  } catch {}
  return typeof window === 'undefined' || !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function soundPlaying() {
  return soundEnabled() && engine?.ctx.state === 'running';
}

export function subscribeToSound(update: () => void) {
  const sync = (event: StorageEvent) => {
    if (event.key !== key && event.key !== null) return;
    preference = undefined;
    applyVolume();
    update();
  };
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const syncMotion = () => {
    applyVolume();
    update();
  };
  motion.addEventListener('change', syncMotion);
  window.addEventListener('storage', sync);
  window.addEventListener('sound:change', update);
  return () => {
    motion.removeEventListener('change', syncMotion);
    window.removeEventListener('storage', sync);
    window.removeEventListener('sound:change', update);
  };
}

function applyVolume() {
  if (engine) {
    engine.bus.gain.setTargetAtTime(soundEnabled() ? volume : 0, engine.ctx.currentTime, .018);
  }
}

export function setSoundEnabled(enabled: boolean) {
  try {
    localStorage.setItem(key, enabled ? 'on' : 'off');
    preference = undefined;
  } catch {
    preference = enabled;
  }
  applyVolume();
  window.dispatchEvent(new Event('sound:change'));
  if (enabled) playSound('chime');
}

export type EntranceSound = 'reveal' | 'ink' | 'pixels' | 'window' | 'paperSlide' | 'settle';

export function playEntrance(effect: EntranceSound) {
  const now = performance.now();
  if (window.self !== window.top || now - lastBackgroundCue < 1400 || now - lastPlayed < 450) return;
  if (document.documentElement.classList.contains('ct-intro-active')) return;
  if (!soundPlaying() || document.hidden) return;
  lastBackgroundCue = now;
  void playSound(effect);
}

export function soundEngine() {
  if (!soundEnabled() || !window.AudioContext || document.hidden) return;
  if (!engine || engine.ctx.state === 'closed') {
    try {
      const bus = getMasterBus();
      const ctx = bus.context as AudioContext;
      bus.gain.value = volume;
      engine = { ctx, bus };
      const notify = () => window.dispatchEvent(new Event('sound:change'));
      ctx.addEventListener('statechange', notify);
      if (ctx.state === 'running') queueMicrotask(notify);
    } catch {
      return;
    }
  }
  return engine;
}

export function unlockSound(event: Event) {
  if (event.target instanceof Element && event.target.closest('.ct-sound')) return;
  const audio = soundEngine()?.ctx;
  if (audio && audio.state !== 'running') void audio.resume().catch(() => {});
}

export async function playSound(effect: ArchiveSound) {
  if (effect === 'arrival' && (window.self !== window.top || !soundPlaying())) return;
  const audio = soundEngine();
  if (!audio) return;
  const { ctx } = audio;
  const now = performance.now();
  if (now - lastPlayed < 65) return;

  try {
    if (ctx.state !== 'running') {
      await ctx.resume();
      const resumed = performance.now();
      if (resumed - now > 250 || resumed - lastPlayed < 65 || !soundEnabled() || document.hidden) return;
    }
    if (effect === 'arrival') {
      if (performance.now() - lastBackgroundCue < 850 || performance.now() - lastPlayed < 350) return;
      lastBackgroundCue = performance.now();
    }
    lastPlayed = performance.now();
    playArchiveSound(effect);
  } catch {
    return;
  }
}
