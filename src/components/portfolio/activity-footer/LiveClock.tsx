'use client';

import { useEffect, useState } from 'react';

const PLACEHOLDER = '00:00:00 PM IST';

/** Live IST clock pill, ticking every second. Time renders only after mount. */
export default function LiveClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });

    const tick = () =>
      setTime(
        `${fmt.format(new Date()).replace(/[\u00a0\u202f]/g, ' ').replace(/\s+/g, ' ').trim()} IST`
      );
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="v2-af-clock" aria-label="Current time in India (IST)">
      <span
        className={time ? 'v2-af-clock-value' : 'v2-af-clock-value is-placeholder'}
        aria-hidden={time ? undefined : true}
      >
        {time ?? PLACEHOLDER}
      </span>
    </span>
  );
}
