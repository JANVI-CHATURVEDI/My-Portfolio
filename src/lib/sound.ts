const key = 'janvi:sound';
let preference: boolean | undefined;
let engine: { ctx: AudioContext; bus: GainNode } | undefined;
let lastPlayed = -Infinity;
let lastBackgroundCue = -Infinity;
let lastEntrance: EntranceSound | 'arrival' | undefined;

export function soundEnabled() {
  if (preference !== undefined) return preference;
  try {
    return localStorage.getItem(key) !== 'off';
  } catch {
    return true;
  }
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
  window.addEventListener('storage', sync);
  window.addEventListener('sound:change', update);
  return () => {
    window.removeEventListener('storage', sync);
    window.removeEventListener('sound:change', update);
  };
}

function applyVolume() {
  if (engine) {
    engine.bus.gain.setTargetAtTime(soundEnabled() ? 1 : 0, engine.ctx.currentTime, .008);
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
type Effect = 'tap' | 'switch' | 'paper' | 'puff' | 'flutter' | 'chime' | 'arrival' | 'hover' | EntranceSound;

export function playEntrance(effect: EntranceSound) {
  const now = performance.now();
  const gap = lastEntrance === effect ? 380 : 145;
  if (now - lastBackgroundCue < gap || document.documentElement.classList.contains('ct-intro-active')) return;
  if (!soundPlaying() || document.hidden) return;
  lastEntrance = effect;
  lastBackgroundCue = now;
  void playSound(effect);
}

export function soundEngine() {
  if (!soundEnabled() || !window.AudioContext || document.hidden) return;
  if (!engine || engine.ctx.state === 'closed') {
    try {
      const ctx = new AudioContext({ latencyHint: 'interactive' });
      const bus = ctx.createGain();
      bus.connect(ctx.destination);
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
  if (audio && audio.state !== 'running') {
    const firstTouch = lastPlayed === -Infinity &&
      !document.documentElement.classList.contains('ct-intro-active') &&
      !(event.target instanceof Element && event.target.closest('button, a, input, textarea, [role="button"]'));
    void audio.resume().then(() => {
      if (firstTouch && lastPlayed === -Infinity && audio.state === 'running') void playSound('arrival');
    }).catch(() => {});
  }
}

export async function playSound(effect: Effect) {
  const audio = soundEngine();
  if (!audio) return;
  const { ctx, bus } = audio;
  const now = performance.now();
  if (effect === 'hover' && (ctx.state !== 'running' || now - lastPlayed < 260)) return;
  if (effect === 'tap' && now - lastPlayed < 65) return;

  try {
    if (ctx.state !== 'running') {
      await ctx.resume();
      if (performance.now() - now > 400 || !soundEnabled() || document.hidden) return;
    }
    if (effect === 'arrival') {
      if (lastEntrance === 'arrival' && performance.now() - lastBackgroundCue < 120) return;
      lastEntrance = effect;
      lastBackgroundCue = performance.now();
    }
    lastPlayed = performance.now();
    const start = ctx.currentTime;

    const tone = (from: number, to: number, length: number, volume: number, delay = 0, attack = .009) => {
      const at = start + delay;
      const osc = ctx.createOscillator();
      const amp = ctx.createGain();
      osc.frequency.setValueAtTime(from, at);
      osc.frequency.exponentialRampToValueAtTime(to, at + length * .7);
      amp.gain.setValueAtTime(0, at);
      amp.gain.linearRampToValueAtTime(volume, at + attack);
      amp.gain.exponentialRampToValueAtTime(.0001, at + length);
      osc.connect(amp).connect(bus);
      osc.start(at);
      osc.stop(at + length);
    };

    const rustle = (delay: number, length: number, frequency: number, volume: number) => {
      const at = start + delay;
      const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * length), ctx.sampleRate);
      const samples = buffer.getChannelData(0);
      for (let i = 0; i < samples.length; i++) {
        samples[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / samples.length) ** 2 * volume;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(frequency, at);
      filter.frequency.exponentialRampToValueAtTime(frequency / 3, at + length);
      noise.connect(filter).connect(bus);
      noise.start(at);
    };

    switch (effect) {
      case 'arrival':
        rustle(0, .5, 2100, .115);
        tone(517, 523, .85, .14, 0, .045);
        tone(786, 784, .75, .085, .105, .035);
        tone(1046, 1046, .65, .042, .17, .025);
        break;
      case 'reveal':
        tone(620, 659, .52, .128, 0, .019);
        tone(1318, 1318, .29, .035, .018);
        break;
      case 'ink':
        rustle(0, .18, 3200, .16);
        rustle(.14, .28, 2700, .14);
        tone(530, 385, .16, .061, .12);
        break;
      case 'pixels':
        tone(770, 785, .26, .089);
        tone(1046, 1046, .32, .066, .065);
        tone(1568, 1568, .26, .032, .145);
        break;
      case 'window':
        tone(355, 588, .28, .12, 0, .014);
        tone(847, 880, .3, .071, .085);
        break;
      case 'paperSlide':
        rustle(0, .26, 3100, .19);
        rustle(.09, .32, 1900, .19);
        tone(410, 238, .19, .086, .17);
        break;
      case 'settle':
        tone(510, 394, .23, .104);
        tone(788, 760, .19, .055, .048);
        break;
      case 'hover':
        tone(515, 410, .14, .078);
        break;
      case 'tap':
        tone(600, 290, .18, .165);
        tone(1200, 860, .085, .038);
        break;
      case 'switch':
        tone(480, 240, .14, .16);
        tone(780, 520, .21, .12, .063);
        break;
      case 'paper':
        rustle(0, .125, 3400, .2);
        rustle(.055, .24, 2450, .235);
        tone(370, 190, .17, .12, .14);
        break;
      case 'puff':
        tone(395, 935, .25, .175);
        tone(665, 1050, .22, .11, .095);
        break;
      case 'flutter':
        for (let i = 0; i < 4; i++) rustle(i * .075, .11, 2850 + i * 200, .21 - i * .027);
        break;
      case 'chime':
        tone(784, 784, .58, .145, 0, .015);
        tone(1046, 1046, .65, .09, .085, .018);
        break;
    }
  } catch {
    return;
  }
}
