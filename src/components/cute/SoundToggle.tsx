'use client';

import { Volume2, VolumeX } from 'lucide-react';
import { useSyncExternalStore } from 'react';
import { setSoundEnabled, soundEnabled, subscribeToSound } from '../../lib/sound';

export default function SoundToggle() {
  const enabled = useSyncExternalStore<boolean | undefined>(subscribeToSound, soundEnabled, () => undefined);

  const Icon = enabled === false ? VolumeX : Volume2;

  return (
    <button
      className="ct-sound"
      type="button"
      aria-label="Sound effects"
      aria-pressed={enabled}
      title={enabled ? 'Mute sound effects' : 'Enable sound effects'}
      onClick={() => setSoundEnabled(!soundEnabled())}
    >
      <Icon aria-hidden="true" size={17} strokeWidth={2} />
    </button>
  );
}
