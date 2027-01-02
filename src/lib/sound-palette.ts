import { defineSound, type Layer, type SoundDefinition } from '@web-kits/audio';

function tone(start: number, end: number, gain: number, decay: number, attack = .006): Layer {
  return { source: { type: 'sine', frequency: { start, end } }, envelope: { attack, decay }, gain };
}

function felt(frequency: number, gain: number, decay: number): Layer {
  return {
    source: { type: 'noise', color: 'pink' },
    filter: { type: 'bandpass', frequency, resonance: .65 },
    envelope: { attack: .012, decay },
    gain,
  };
}

export const archiveSounds = {
  tap: tone(310, 270, .038, .042),
  switch: tone(315, 385, .047, .062, .008),
  paper: tone(410, 340, .037, .051),
  paperSlide: tone(315, 270, .038, .093, .014),
  openPanel: {
    layers: [
      tone(230, 285, .066, .12, .019),
      { ...tone(465, 480, .016, .082, .016), delay: .02 },
    ],
  },
  closePanel: tone(290, 205, .052, .098, .014),
  nextPage: tone(295, 405, .052, .064, .01),
  previousPage: tone(405, 295, .052, .064, .01),
  memo: tone(345, 260, .049, .093, .014),
  folder: {
    layers: [
      tone(190, 154, .061, .087, .012),
      { ...tone(276, 229, .03, .062), delay: .043 },
    ],
  },
  camera: {
    layers: [
      tone(448, 305, .049, .034),
      { ...tone(328, 252, .036, .038), delay: .041 },
    ],
  },
  envelope: {
    layers: [
      tone(265, 315, .055, .092, .021),
      { ...tone(466, 441, .021, .068, .014), delay: .04 },
    ],
  },
  ticket: {
    layers: [
      tone(485, 398, .039, .032),
      { ...tone(370, 318, .049, .048), delay: .058 },
    ],
  },
  palette: {
    layers: [
      tone(268, 330, .046, .09, .015),
      { ...tone(392, 455, .029, .12, .018), delay: .049 },
    ],
  },
  crossword: {
    layers: [
      tone(270, 320, .051, .045, .008),
      { ...tone(380, 429, .037, .065, .008), delay: .046 },
    ],
  },
  record: {
    layers: [
      felt(750, .041, .053),
      { ...tone(191, 290, .053, .131, .021), delay: .015 },
    ],
  },
  phone: {
    layers: [
      tone(346, 452, .052, .086, .013),
      { ...tone(575, 584, .024, .098, .021), delay: .055 },
    ],
  },
  cherries: {
    layers: [
      tone(424, 380, .044, .068, .012),
      { ...tone(516, 473, .04, .079, .014), delay: .047 },
    ],
  },
  buttercup: tone(520, 610, .036, .139, .028),
  violets: tone(455, 378, .042, .15, .030),
  bud: tone(395, 499, .033, .104, .023),
  bookNote: tone(305, 260, .037, .069, .01),
  animeNote: tone(290, 370, .039, .058, .012),
  diary: {
    layers: [
      tone(240, 281, .05, .117, .02),
      { ...tone(342, 352, .024, .104, .02), delay: .059 },
    ],
  },
  zip: {
    layers: [
      felt(980, .072, .074),
      { ...felt(810, .049, .09), delay: .05 },
    ],
  },
  settle: tone(218, 165, .063, .081, .012),
  puff: {
    layers: [
      tone(305, 395, .069, .16, .024),
      { ...tone(480, 500, .03, .17, .024), delay: .07 },
    ],
  },
  flutter: felt(1100, .076, .098),
  chime: {
    layers: [
      tone(495, 495, .055, .23, .026),
      { ...tone(594, 594, .034, .26, .029), delay: .077 },
    ],
  },
  arrival: tone(328, 355, .034, .18, .028),
  reveal: tone(355, 365, .029, .13, .026),
  ink: felt(1010, .064, .095),
  pixels: tone(395, 455, .039, .085, .012),
  window: tone(280, 325, .041, .12, .019),
} satisfies Record<string, SoundDefinition>;

export type ArchiveSound = keyof typeof archiveSounds;

const players = new Map<ArchiveSound, ReturnType<typeof defineSound>>();

export function playArchiveSound(effect: ArchiveSound) {
  let player = players.get(effect);
  if (!player) {
    player = defineSound(archiveSounds[effect]);
    players.set(effect, player);
  }
  player();
}
