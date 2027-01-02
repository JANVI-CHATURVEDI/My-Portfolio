import { duration, pull } from './zipper';
import { soundEnabled } from '../lib/sound';

export function zipperSound() {
  if (!soundEnabled() || !window.AudioContext) return;
  const audio = new AudioContext();
  const buffer = audio.createBuffer(1, Math.ceil(audio.sampleRate * duration), audio.sampleRate);
  const samples = buffer.getChannelData(0);
  let tooth = 0;

  for (let i = 0; i < samples.length; i++) {
    const t = i / audio.sampleRate;
    const index = Math.floor(pull(t) * 92);
    if (index === tooth) continue;
    tooth = index;
    const frequency = 950 + Math.random() * 300;
    for (let j = 0; j < .027 * audio.sampleRate; j++) {
      const dt = j / audio.sampleRate;
      const tick = Math.sin(2 * Math.PI * frequency * dt);
      samples[i + j] += (.095 * tick + .21 * (Math.random() - .5)) * Math.exp(-dt * 145);
    }
  }

  let playing = false;
  return {
    async play(start: number) {
      if (audio.state === 'suspended') await audio.resume();
      const offset = (performance.now() - start) / 1000;
      if (playing || audio.state !== 'running' || offset >= duration) return;
      playing = true;
      const source = audio.createBufferSource();
      source.buffer = buffer;
      source.connect(audio.destination);
      source.start(0, offset);
    },
    stop() {
      void audio.close();
    },
  };
}
