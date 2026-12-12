'use client';

import { useEffect, useState } from 'react';

const PLACEHOLDER = '--:--';

/** Live India time used in the hero and footer. */
export default function LocalTime({
  className = '',
  withSeconds = false,
}: {
  className?: string;
  withSeconds?: boolean;
}) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      ...(withSeconds ? { second: '2-digit' as const } : {}),
      hour12: true,
    });

    const tick = () =>
      setTime(format.format(new Date()).replace(/[\u00a0\u202f]/g, ' ').trim());
    tick();
    const id = window.setInterval(tick, withSeconds ? 1000 : 30_000);
    return () => window.clearInterval(id);
  }, [withSeconds]);

  return (
    <span className={`ct-time ${className}`} aria-label="Current time in India">
      {time ?? PLACEHOLDER} <span className="ct-time-zone">IST</span>
    </span>
  );
}
