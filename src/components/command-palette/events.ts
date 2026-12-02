/** Event name used by docks/buttons to ask the mounted palette to open. */
export const COMMAND_PALETTE_OPEN_EVENT = 'portfolio:open-command-palette';

/** Dispatch the shared open event. Safe to call during SSR. */
export function openCommandPalette() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(COMMAND_PALETTE_OPEN_EVENT));
  }
}
