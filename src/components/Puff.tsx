'use client';
import { useId } from 'react';
const PUFF_CIRCLES: [
    number,
    number,
    number
][] = [
    [-62, 22, 28],
    [-24, 26, 30],
    [18, 26, 30],
    [56, 22, 28],
    [-78, 0, 26],
    [-44, -14, 34],
    [-4, -26, 40],
    [36, -14, 36],
    [72, 0, 26],
    [-20, 6, 34],
    [22, 4, 34],
    [-88, 18, 14],
    [88, 16, 14],
    [-26, -44, 18],
    [22, -42, 20],
    [0, 0, 40],
];
export default function Puff({ className = '', label = 'Puff the little cloud', }: {
    className?: string;
    label?: string;
}) {
    const raw = useId();
    const uid = raw.replace(/[^a-zA-Z0-9]/g, '');
    const goo = `puff-goo-${uid}`;
    const rim = `puff-rim-${uid}`;
    const body = `puff-body-${uid}`;
    return (<svg viewBox="-140 -102 280 205" className={`puff-svg ${className}`} role="img" aria-label={label}>
      <defs>
        <filter id={goo} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6"/>
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9"/>
        </filter>

        <filter id={rim} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6"/>
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9" result="g"/>
          <feMorphology in="g" operator="dilate" radius="1.8" result="d"/>
          <feFlood floodColor="#0f0e0d"/>
          <feComposite in2="d" operator="in"/>
        </filter>

        <g id={body}>
          {PUFF_CIRCLES.map(([cx, cy, r], i) => (<circle key={i} cx={cx} cy={cy} r={r}/>))}
        </g>
      </defs>

      <use href={`#${body}`} filter={`url(#${rim})`}/>
      <use href={`#${body}`} fill="#fff" filter={`url(#${goo})`}/>

      <g transform="translate(0 6)">
        <ellipse cx="-37" cy="12" rx="9" ry="5.5" fill="#e2a79c" opacity="0.85"/>
        <ellipse cx="37" cy="12" rx="9" ry="5.5" fill="#e2a79c" opacity="0.85"/>

        {[-22, 22].map((x) => (<g key={x} transform={`translate(${x} -2)`}>
            <g className="puff-eye">
              <ellipse rx="6.5" ry="8" fill="#151413"/>
              <circle cx="-2" cy="-3" r="2.6" fill="#fff"/>
              <circle cx="2.6" cy="3" r="1.2" fill="#fff"/>
            </g>
          </g>))}

        <g fill="none" stroke="#151413" strokeWidth="2.8" strokeLinecap="round">
          <path d="M-30 0Q-22 -10 -14 0"/>
          <path d="M14 0Q22 -10 30 0"/>
        </g>

        <path d="M-30 -19Q-22 -29 -14 -19" fill="none" stroke="#151413" strokeWidth="2.4" strokeLinecap="round"/>
        <path d="M14 -19Q22 -29 30 -19" fill="none" stroke="#151413" strokeWidth="2.4" strokeLinecap="round"/>

        <path d="M-9 6Q0 12 9 6Q0 10 -9 6Z" fill="rgba(214,69,107,0.9)"/>
      </g>
    </svg>);
}
