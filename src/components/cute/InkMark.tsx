import type { CSSProperties } from 'react';
import { tiltedStar, uprightStar } from './pixel-stars';

function PixelStar({ shape }: { shape: typeof uprightStar }) {
  return (
    <g className="ct-pixel-star">
      <path d={shape.outer} />
      <path d={shape.inner} fill="var(--ct-bg)" />
      <path
        className="ct-diamond-glint"
        d="M17 -3L18.4 4.6 25 6 18.4 7.4 17 15 15.6 7.4 9 6 15.6 4.6Z"
        fill="white"
        stroke="currentColor"
        strokeWidth=".8"
      />
    </g>
  );
}

const marks = {
  glint: <PixelStar shape={tiltedStar} />,
  twin: (
    <>
      <g transform="translate(0 7) scale(.7)"><PixelStar shape={uprightStar} /></g>
      <g transform="translate(14 0) scale(.42)"><PixelStar shape={tiltedStar} /></g>
    </>
  ),
  star: <PixelStar shape={uprightStar} />,
  rays: <path d="M2 14L3 1l4 1-3 12zm5 2L18 3l3 3L9 17zm3 4 13-5 .5 4-13 3Z" />,
  heart: <path d="M12 22C10 19 1 14 1 7.8C1 .7 9 1 12 7C15.4-.9 24 1.6 23 9C22.3 14 16.8 18 12 22Z" />,
  flash: <path d="M8 1h11l-7 9 8-1L5 24l5-12-7 2Z" />,
};

type MarkProps = {
  variant: keyof typeof marks;
  size: number;
  rotate?: number;
  className?: string;
  style?: CSSProperties;
};

export function InkMark({ variant, size, rotate = 0, className, style }: MarkProps) {
  return (
    <svg className={className} style={style} width={size} height={size}
      viewBox="0 0 24 24" fill="currentColor" overflow="visible" aria-hidden="true" focusable="false">
      <g transform={`rotate(${rotate} 12 12)`}>{marks[variant]}</g>
    </svg>
  );
}

export function CornerMarks() {
  return (
    <span className="ct-corners" aria-hidden="true">
      <InkMark className="ct-corner ct-corner--tl" variant="glint" size={14} />
      <InkMark className="ct-corner ct-corner--tr" variant="rays" size={18} />
      <InkMark className="ct-corner ct-corner--bl" variant="twin" size={18} rotate={180} />
      <InkMark className="ct-corner ct-corner--br" variant="glint" size={14} />
    </span>
  );
}

export function RuleMarks({ position }: { position: 'top' | 'bottom' }) {
  return (
    <span className={`ct-rule-marks ct-rule-marks--${position}`} aria-hidden="true">
      <InkMark className="ct-rule-mark ct-rule-mark--left" variant="glint" size={18} />
      <InkMark className="ct-rule-mark ct-rule-mark--right" variant="star" size={18} />
    </span>
  );
}

export function PortraitMarks({ set = 'hero' }: { set?: 'hero' | 'about' }) {
  return (
    <span className="ct-portrait-scatter" aria-hidden="true">
      <InkMark variant={set === 'hero' ? 'glint' : 'heart'} size={26} style={{ left: 0, bottom: 1 }} />
      <InkMark variant="star" size={19} style={{ left: 1, bottom: -19 }} />
      <InkMark variant="star" size={13} rotate={180} style={{ left: -14, bottom: 0 }} />
      <InkMark variant="rays" size={21} rotate={5} style={{ right: -11, top: -10 }} />
    </span>
  );
}
