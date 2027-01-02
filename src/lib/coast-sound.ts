import { soundEnabled, soundEngine, subscribeToSound } from './sound';

let rollingSound: AudioBuffer | undefined;
let shoreline: AudioBuffer | undefined;

function surfBuffer(ctx: AudioContext) {
  const rate = 12000;
  const buffer = ctx.createBuffer(2, rate * 13, rate);
  for (let channel = 0; channel < 2; channel++) {
    const samples = buffer.getChannelData(channel);
    let water = 0;
    let foam = 0;
    for (let i = 0; i < samples.length; i++) {
      const phase = i / samples.length * Math.PI * 2 + channel * .09;
      const surge = .48 + .32 * Math.sin(phase * 3) + .18 * Math.sin(phase * 2);
      const noise = Math.random() * 2 - 1;
      water += .095 * (noise - water);
      foam += (.17 + .24 * surge) * (noise - foam);
      samples[i] = water * (.021 + .042 * surge) + (foam - water) * .034 * surge ** 2;
    }
  }
  return buffer;
}

function startSurf(ctx: AudioContext, bus: GainNode) {
  const waves = ctx.createBufferSource();
  shoreline ??= surfBuffer(ctx);
  waves.buffer = shoreline;
  waves.loop = true;
  const gain = ctx.createGain();
  gain.gain.value = 0;
  gain.gain.setTargetAtTime(.6, ctx.currentTime, .35);
  waves.connect(gain).connect(bus);
  waves.start();
  return () => {
    gain.gain.setTargetAtTime(0, ctx.currentTime, .045);
    waves.stop(ctx.currentTime + .28);
  };
}

function trainBuffer(ctx: AudioContext) {
  const rate = 12000;
  const buffer = ctx.createBuffer(1, rate * 4, rate);
  const samples = buffer.getChannelData(0);
  let rumble = 0;
  let air = 0;
  for (let i = 0; i < samples.length; i++) {
    const t = i / rate;
    const noise = Math.random() * 2 - 1;
    rumble += .056 * (noise - rumble);
    air += .24 * (noise - air);
    const beat = t % 1;
    const second = beat >= .185;
    const strike = second ? beat - .185 : beat;
    const envelope = (1 - Math.exp(-strike * 62)) * Math.exp(-strike * 16);
    const knock = Math.sin(2 * Math.PI * strike * (second ? 129 : 116));
    samples[i] = rumble * .062 + air * .005 + envelope * (.044 * knock + .035 * air) * (second ? .72 : 1);
  }
  return buffer;
}

function startTrain(ctx: AudioContext, bus: GainNode, scene: Element, train: Element) {
  const source = ctx.createBufferSource();
  rollingSound ??= trainBuffer(ctx);
  source.buffer = rollingSound;
  source.loop = true;
  const volume = ctx.createGain();
  volume.gain.value = 0;
  const pan = ctx.createStereoPanner();
  source.connect(volume).connect(pan).connect(bus);
  source.start();

  const update = () => {
    const frame = scene.getBoundingClientRect();
    const car = train.getBoundingClientRect();
    const progress = (car.right - frame.left) / (frame.width + car.width || 1);
    const position = Math.max(0, Math.min(1, progress));
    const moving = train.getAnimations().some(animation => animation.playState === 'running');
    const level = moving ? .65 * Math.sin(position * Math.PI) ** 2 : 0;
    volume.gain.setTargetAtTime(level, ctx.currentTime, .18);
    pan.pan.setTargetAtTime((position - .5) * 1.25, ctx.currentTime, .12);
  };
  update();
  const timer = window.setInterval(update, 150);
  return () => {
    window.clearInterval(timer);
    volume.gain.setTargetAtTime(0, ctx.currentTime, .008);
    source.stop(ctx.currentTime + .045);
  };
}

export function listenToCoast(scene: HTMLElement) {
  if (window.self !== window.top) return;
  const train = scene.querySelector('.coast-train');
  if (!train) return;
  const channel = typeof BroadcastChannel === 'function' ? new BroadcastChannel('janvi:coast') : null;
  let foreground = document.hasFocus();
  let sceneVisible = false;
  let trainVisible = false;
  let stopSurf: (() => void) | undefined;
  let stopTrain: (() => void) | undefined;
  let context: AudioContext | undefined;

  const sync = () => {
    const active = sceneVisible && foreground && !document.hidden && soundEnabled() &&
      !document.documentElement.classList.contains('ct-intro-active');
    const engine = active ? soundEngine() : undefined;
    if (context !== engine?.ctx) {
      context?.removeEventListener('statechange', sync);
      context = engine?.ctx;
      context?.addEventListener('statechange', sync);
    }
    if (engine && engine.ctx.state === 'running') {
      stopSurf ??= startSurf(engine.ctx, engine.bus);
      if (trainVisible) {
        stopTrain ??= startTrain(engine.ctx, engine.bus, scene, train);
        return;
      }
    } else {
      stopSurf?.();
      stopSurf = undefined;
    }
    stopTrain?.();
    stopTrain = undefined;
  };

  const activate = () => {
    if (foreground) return;
    foreground = true;
    channel?.postMessage('active');
    sync();
  };
  const deactivate = () => {
    foreground = false;
    sync();
  };
  if (channel) channel.onmessage = deactivate;
  if (foreground) channel?.postMessage('active');

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const visible = entry.isIntersecting && entry.intersectionRatio >= .02;
      if (entry.target === scene) sceneVisible = visible;
      if (entry.target === train) trainVisible = visible;
    }
    sync();
  }, { threshold: .02 });
  observer.observe(scene);
  observer.observe(train);
  const unsubscribe = subscribeToSound(sync);
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('intro:done', sync);
  window.addEventListener('focus', activate);
  window.addEventListener('blur', deactivate);
  window.addEventListener('pointerdown', activate, true);
  window.addEventListener('keydown', activate, true);
  return () => {
    stopSurf?.();
    stopTrain?.();
    unsubscribe();
    observer.disconnect();
    context?.removeEventListener('statechange', sync);
    document.removeEventListener('visibilitychange', sync);
    window.removeEventListener('intro:done', sync);
    window.removeEventListener('focus', activate);
    window.removeEventListener('blur', deactivate);
    window.removeEventListener('pointerdown', activate, true);
    window.removeEventListener('keydown', activate, true);
    channel?.close();
  };
}
