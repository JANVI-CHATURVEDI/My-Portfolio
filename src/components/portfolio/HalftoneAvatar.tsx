const DISPLAY_SIZE = 220;
const REAL_IMAGE_SRC = '/images/hero-portrait.jpg';

export default function HalftoneAvatar() {
  return (
    <div className="v2-avatar-frame" role="img" aria-label="Portrait of Janvi">
      <div className="v2-avatar-circle">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={REAL_IMAGE_SRC}
          alt=""
          width={DISPLAY_SIZE}
          height={DISPLAY_SIZE}
          className="v2-avatar-img"
          draggable={false}
        />
      </div>
      <svg className="v2-avatar-orbit" viewBox="0 0 300 260" aria-hidden="true">
        <ellipse
          className="v2-avatar-orbit-line"
          cx="150"
          cy="130"
          rx="143"
          ry="58"
          transform="rotate(-17 150 130)"
          pathLength={1}
        />
      </svg>
      <svg className="v2-avatar-sparkle" viewBox="0 0 12 12" aria-hidden="true">
        <path d="M6 0.8c.6 3.1 1.5 4 4.8 5.2-3.3.8-4.2 1.9-4.8 5.2C5.4 7.9 4.5 6.8 1.2 6 4.5 4.8 5.4 3.9 6 .8Z" />
      </svg>
    </div>
  );
}
