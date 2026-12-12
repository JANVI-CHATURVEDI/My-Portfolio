import { useId, type CSSProperties } from 'react';

/**
 * The six blooms used across the site. Each is drawn flat and vector-crisp
 * so it stays legible from a 12px title accent up to a 44px loading flower.
 */
export type FlowerVariant =
  | 'daisy'
  | 'sakura'
  | 'pink-layered'
  | 'sunflower'
  | 'lavender'
  | 'mint';

interface FlowerProps {
  /** Which bloom to draw. */
  variant?: FlowerVariant;
  /** Rendered width/height in px. */
  size?: number;
  /** Degrees of rotation applied to the whole bloom. */
  rotate?: number;
  className?: string;
  style?: CSSProperties;
  /** @deprecated Ignored — kept so existing call sites don't break. */
  petals?: number;
  /** @deprecated Use `variant` instead; a legacy colour still picks a bloom. */
  color?: string;
  /** @deprecated Ignored. */
  center?: string;
}

const indices = (count: number) => Array.from({ length: count }, (_, i) => i);

/** Map a legacy `--ct-flower-*` colour token onto the nearest bloom. */
function variantFromColor(color?: string): FlowerVariant {
  if (!color) return 'sakura';
  if (color.includes('peach')) return 'pink-layered';
  if (color.includes('lavender') || color.includes('blue')) return 'lavender';
  if (color.includes('mint')) return 'mint';
  if (color.includes('butter')) return 'sunflower';
  if (color.includes('cream')) return 'daisy';
  return 'sakura';
}

/* Petal shapes point "up" from the centre (50,50) and are rotated per petal. */

/** White daisy — many narrow petals, gold centre. */
function DaisyBloom() {
  return (
    <>
      {indices(15).map((i) => (
        <g key={i} transform={`rotate(${(360 / 15) * i} 50 50)`}>
          <path
            d="M50 40 C56 31 57 15 50 3.5 C43 15 44 31 50 40 Z"
            fill="#fff3d6"
            stroke="#c9a959"
            strokeWidth="2"
          />
          <path d="M50 37 L50 10" stroke="#d9b96a" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      ))}
      <circle cx="50" cy="50" r="12" fill="#ffc81e" />
      <circle cx="50" cy="50" r="12" fill="none" stroke="#e09a00" strokeWidth="1.4" opacity="0.8" />
      {[
        [45.5, 46.5],
        [54.5, 46.5],
        [50, 52.5],
        [45.5, 54.5],
        [54.5, 54.5],
        [50, 45],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="1.25" fill="#e89b00" opacity="0.75" />
      ))}
      <ellipse cx="46" cy="46" rx="3.4" ry="2.1" fill="#ffffff" opacity="0.45" transform="rotate(-24 46 46)" />
    </>
  );
}

/** Lavender daisy — many narrow purple petals, yellow centre. */
function LavenderBloom() {
  return (
    <>
      {indices(18).map((i) => (
        <g key={i} transform={`rotate(${(360 / 18) * i} 50 50)`}>
          <path
            d="M50 40 C55.5 31 56.5 15 50 3.5 C43.5 15 44.5 31 50 40 Z"
            fill="#d8b4f8"
            stroke="#bd8ae8"
            strokeWidth="1"
          />
          <path d="M50 37 L50 9" stroke="#a975d9" strokeWidth="1.3" strokeLinecap="round" />
        </g>
      ))}
      <circle cx="50" cy="50" r="10.5" fill="#ffd21f" />
      <circle cx="50" cy="50" r="10.5" fill="none" stroke="#e8a90c" strokeWidth="1" opacity="0.7" />
      {[
        [46, 46],
        [54, 46],
        [50, 52],
        [45.5, 53.5],
        [54.5, 53.5],
        [50, 44.5],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="1.2" fill="#dd9500" opacity="0.8" />
      ))}
    </>
  );
}

/** Sunflower — alternating yellow/orange pointed petals, brown centre. */
function SunflowerBloom() {
  return (
    <>
      {indices(13).map((i) => (
        <path
          key={i}
          d="M50 39 C57 28 57 13 50 3 C43 13 43 28 50 39 Z"
          fill={i % 2 === 0 ? '#ffb703' : '#ff9500'}
          stroke="#f59e0b"
          strokeWidth="0.8"
          transform={`rotate(${(360 / 13) * i} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="14.5" fill="#7c5a2e" stroke="#5f421f" strokeWidth="1.6" />
      <path
        d="M44 45.5 h3.5 V42 h5 v3.5 H56 v5 h-3.5 V54 h-5 v-3.5 H44 Z"
        fill="#5f421f"
        opacity="0.85"
      />
      {[
        [43, 50],
        [57, 50],
        [50, 43],
        [50, 57],
        [46, 46],
        [54, 54],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="1.4" fill="#54391a" opacity="0.8" />
      ))}
    </>
  );
}

/** Sakura — five broad pink petals with a small white flower inside. */
function SakuraBloom() {
  return (
    <>
      {indices(5).map((i) => (
        <g key={i} transform={`rotate(${72 * i} 50 50)`}>
          <path
            d="M50 43 C42 35 39 18 50 4.5 C61 18 58 35 50 43 Z"
            fill="#f9aec4"
            stroke="#f48fb1"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          <path
            d="M50 36 C49.2 29 49.2 20 50 12"
            fill="none"
            stroke="#ee7fa3"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      ))}
      <circle cx="50" cy="50" r="6.5" fill="#ffd1dd" />
      {indices(5).map((i) => (
        <circle
          key={i}
          cx="50"
          cy="46.5"
          r="1.2"
          fill="#fff5f7"
          transform={`rotate(${72 * i + 36} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="1.7" fill="#ff8fb0" />
    </>
  );
}

/** Pink layered bloom — pale petals, deep-pink accents and orange stamens. */
function PinkLayeredBloom() {
  return (
    <>
      {indices(5).map((i) => (
        <g key={i} transform={`rotate(${72 * i} 50 50)`}>
          <path
            d="M50 42 C41 34 37.5 18 50 4.5 C62.5 18 59 34 50 42 Z"
            fill="#fde3ec"
            stroke="#f9b8cc"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M50 34 C50.8 26 50.8 18 50 12"
            fill="none"
            stroke="#f79fbe"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>
      ))}
      {indices(5).map((i) => (
        <g key={i} transform={`rotate(${72 * i} 50 50)`}>
          <line x1="50" y1="43" x2="50" y2="35" stroke="#ff8a00" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="50" cy="32.5" r="1.9" fill="#ff9e1b" />
        </g>
      ))}
      <circle cx="50" cy="50" r="6" fill="#ffb3cd" />
      <circle cx="50" cy="50" r="3" fill="#ff7eb0" />
    </>
  );
}

/** Mint bloom — hand-drawn petals with a dark outline and sketch lines. */
function MintBloom() {
  return (
    <>
      {indices(5).map((i) => (
        <g key={i} transform={`rotate(${72 * i + 6} 50 50)`}>
          <path
            d="M50 44 C41 35 38.5 20 47.5 8 C48.8 6 51.2 6 52.5 8 C61.5 20 59 35 50 44 Z"
            fill="#d9f2e3"
            stroke="#20392b"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M50 40 C47.5 31 47.5 20 50.5 12"
            fill="none"
            stroke="#20392b"
            strokeWidth="1.3"
            strokeLinecap="round"
            opacity="0.55"
          />
          <path
            d="M53 38 C54.5 30 54.5 21 56 14"
            fill="none"
            stroke="#20392b"
            strokeWidth="1.1"
            strokeLinecap="round"
            opacity="0.35"
          />
        </g>
      ))}
      <circle cx="50" cy="50" r="7.5" fill="#ffc21c" stroke="#20392b" strokeWidth="1.8" />
      <circle cx="48" cy="48.5" r="1" fill="#c98a00" />
      <circle cx="52" cy="51.5" r="1" fill="#c98a00" />
    </>
  );
}

/**
 * Flat, vector blooms used for the corner markers and small accents.
 * Six hand-drawn styles, no gradients, so they stay crisp at 12px.
 */
export function Flower({
  variant,
  size = 18,
  rotate = 0,
  color,
  className,
  style,
}: FlowerProps) {
  const kind = variant ?? variantFromColor(color);

  return (
    <svg
      className={className}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g transform={`rotate(${rotate} 50 50)`}>
        {kind === 'daisy' ? <DaisyBloom /> : null}
        {kind === 'lavender' ? <LavenderBloom /> : null}
        {kind === 'sunflower' ? <SunflowerBloom /> : null}
        {kind === 'sakura' ? <SakuraBloom /> : null}
        {kind === 'pink-layered' ? <PinkLayeredBloom /> : null}
        {kind === 'mint' ? <MintBloom /> : null}
      </g>
    </svg>
  );
}

/**
 * The four blooms that sit on the corners of a card. The parent should be
 * `position: relative` and carry the `ct-host` class so hover can bounce them.
 */
export function CornerFlowers({ className = '' }: { className?: string }) {
  return (
    <span className={`ct-corners ${className}`} aria-hidden="true">
      <Flower className="ct-corner ct-corner--tl" variant="sakura" size={18} rotate={10} />
      <Flower className="ct-corner ct-corner--tr" variant="sunflower" size={18} rotate={-14} />
      <Flower className="ct-corner ct-corner--bl" variant="mint" size={18} rotate={16} />
      <Flower className="ct-corner ct-corner--br" variant="lavender" size={18} rotate={-8} />
    </span>
  );
}

/**
 * Two blooms that replace the little `+` markers where a full-width dashed
 * rule crosses the content column.
 */
/** Border pairs rotate per section so the same two blooms don't repeat everywhere. */
const RULE_PAIRS: [FlowerVariant, FlowerVariant][] = [
  ['pink-layered', 'daisy'],
  ['sakura', 'lavender'],
  ['daisy', 'sunflower'],
  ['lavender', 'mint'],
  ['sunflower', 'sakura'],
  ['mint', 'pink-layered'],
  ['sakura', 'sunflower'],
  ['lavender', 'daisy'],
];

export function RuleFlowers({
  position = 'top',
  className = '',
}: {
  position?: 'top' | 'bottom';
  className?: string;
}) {
  // useId is stable between server and client for the same tree position,
  // so each border deterministically gets its own pair without mismatch.
  const numericId = parseInt(useId().replace(/\D/g, ''), 10) || 0;
  const [left, right] = RULE_PAIRS[numericId % RULE_PAIRS.length];

  return (
    <span
      className={`ct-rule-flowers ct-rule-flowers--${position} ${className}`}
      aria-hidden="true"
    >
      <Flower className="ct-rule-flower ct-rule-flower--left" variant={left} size={22} rotate={8} />
      <Flower className="ct-rule-flower ct-rule-flower--right" variant={right} size={24} rotate={-12} />
    </span>
  );
}

/**
 * A few delicate blooms tucked behind the portrait's bottom-left edge,
 * as if gently growing from behind the frame. Bare flowers only — no
 * discs, circles, borders, or detached petals.
 */
const SCATTER_SLOTS: { size: number; rotate: number; style: CSSProperties }[] = [
  { size: 26, rotate: -12, style: { left: '-12px', bottom: '4px' } },
  { size: 22, rotate: 10, style: { left: '4px', bottom: '-11px' } },
  { size: 20, rotate: -20, style: { left: '25px', bottom: '-14px' } },
  { size: 15, rotate: 16, style: { left: '-18px', bottom: '22px' } },
];

const SCATTER_SETS: Record<'hero' | 'about', FlowerVariant[]> = {
  hero: ['sakura', 'lavender', 'daisy', 'sakura'],
  about: ['pink-layered', 'sunflower', 'lavender', 'daisy'],
};

export function PortraitScatterFlowers({
  set = 'hero',
}: {
  set?: keyof typeof SCATTER_SETS;
}) {
  const variants = SCATTER_SETS[set];
  return (
    <span className="ct-portrait-scatter" aria-hidden="true">
      {SCATTER_SLOTS.map((slot, i) => (
        <Flower
          key={i}
          variant={variants[i]}
          size={slot.size}
          rotate={slot.rotate}
          style={slot.style}
        />
      ))}
    </span>
  );
}

/** A tiny four-point sparkle for background confetti. */
export function Sparkle({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg
      className={className}
      style={style}
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M6 .7c.55 3.08 1.52 4.05 4.6 4.6-3.08.55-4.05 1.52-4.6 4.6C5.45 6.82 4.48 5.85 1.4 5.3 4.48 4.75 5.45 3.78 6 .7Z"
        fill="currentColor"
      />
    </svg>
  );
}
