'use client';

import { useId, useState } from 'react';

const flight = 'M0 0 C30 -44 74 -30 97 1 C130 44 166 -24 122 -22 C86 -20 86 57 0 0';

function Wings() {
  return (
    <svg viewBox="0 0 44 36" fill="none" stroke="black" strokeWidth="1.3" strokeLinecap="round">
      {[false, true].map((right) => (
        <g key={String(right)} transform={right ? 'translate(44 0) scale(-1 1)' : undefined}>
          <g className="ct-wing">
            <path d="M22 19C9 14 4 24 9 30C15 37 21 29 22 19Z" fill="white" />
            <path d="M12 28L16 26" />
            <path d="M22 23C20 11 9 1 4 5C-1 9 4 20 9 22Q14 24 22 23Z" fill="black" />
            <path d="M7 10Q13 12 18 19" stroke="white" />
            <circle cx="7" cy="15" r="1.6" stroke="none" fill="white" />
            <circle cx="11" cy="18" r="1" stroke="none" fill="white" />
          </g>
          <path d="M22 16Q22 8 17 7" />
        </g>
      ))}
      <path d="M22 16V25" strokeWidth="3" />
    </svg>
  );
}

export default function Butterfly() {
  const maskId = useId();
  const [trip, setTrip] = useState(0);

  return (
    <button
      type="button"
      aria-label="Make the butterfly fly"
      className="ct-butterfly"
      onClick={() => setTrip((count) => count + 1)}
    >
      <span key={trip} className="ct-flight" aria-hidden="true">
        <svg className="ct-flight-trail" width="1" height="1" fill="none">
          <mask id={maskId} maskUnits="userSpaceOnUse" x="-5" y="-45" width="170" height="90">
            <path d={flight} pathLength="1" stroke="white" strokeWidth="5" strokeDasharray="1" />
          </mask>
          <path d={flight} mask={`url(#${maskId})`} stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 5" strokeLinecap="round" />
        </svg>
        <span className="ct-flier" style={{ offsetPath: `path('${flight}')` }}>
          <Wings />
        </span>
      </span>
    </button>
  );
}
