import { duration, pull } from './zipper';
import { soundEnabled, soundEngine } from '../lib/sound';

let zipperBuffer: AudioBuffer | undefined;

function makeZipperBuffer(ctx: AudioContext) {
  const rate = 16000;
  const buffer = ctx.createBuffer(1, Math.ceil(rate * duration), rate);
  const samples = buffer.getChannelData(0);
  let tooth = 0;

  for (let i = 0; i < samples.length; i++) {
    const index = Math.floor(pull(i / rate) * 78);
    if (index === tooth) continue;
    tooth = index;
    const frequency = 490 + Math.random() * 220;
    const count = Math.min(Math.floor(.023 * rate), samples.length - i);
    let friction = 0;
    for (let j = 0; j < count; j++) {
      const dt = j / rate;
      friction += .18 * (Math.random() * 2 - 1 - friction);
      const tick = Math.sin(2 * Math.PI * frequency * dt);
      const envelope = Math.sin(Math.PI * j / count) ** 2 * Math.exp(-dt * 68);
      samples[i + j] += (.025 * tick + .09 * friction) * envelope;
    }
  }
  return buffer;
}

export function zipperSound() {
  const engine = soundEngine();
  if (!engine) return;
  const { ctx, bus } = engine;
  let source: AudioBufferSourceNode | undefined;
  let gain: GainNode | undefined;
  let stopped = false;
  return {
    async play(start: number) {
      if (ctx.state !== 'running') await ctx.resume();
      if (stopped || source || ctx.state !== 'running' || !soundEnabled() || document.hidden) return;
      zipperBuffer ??= makeZipperBuffer(ctx);
      const offset = Math.max(0, (performance.now() - start) / 1000);
      if (offset >= duration) return;
      source = ctx.createBufferSource();
      gain = ctx.createGain();
      source.buffer = zipperBuffer;
      const now = ctx.currentTime;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(1, now + .025);
      source.connect(gain).connect(bus);
      source.start(now, offset);
    },
    stop() {
      stopped = true;
      if (!source || !gain) return;
      gain.gain.setTargetAtTime(0, ctx.currentTime, .009);
      source.stop(ctx.currentTime + .06);
    },
  };
}
