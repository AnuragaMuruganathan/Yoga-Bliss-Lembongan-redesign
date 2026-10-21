'use client';
import { useEffect, useState } from 'react';
import { site } from '@/content/site';

const islandClock = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Makassar' });
const fmtHour = (h: number) => (h === 12 ? '12pm' : h > 12 ? `${h - 12}pm` : `${h}am`);

/** Minutes until the next drop-in class, computed in island time (WITA, UTC+8). */
function nextClass(now: Date) {
  const island = new Date(now.getTime() + (site.utcOffset * 60 + now.getTimezoneOffset()) * 60_000);
  const mins = island.getHours() * 60 + island.getMinutes();
  for (const h of site.classTimes) {
    if (h * 60 > mins) return { hour: h, today: true, wait: h * 60 - mins, islandTime: island };
  }
  const h = site.classTimes[0];
  return { hour: h, today: false, wait: 24 * 60 - mins + h * 60, islandTime: island };
}

export function useNextClass() {
  const [state, setState] = useState<ReturnType<typeof nextClass> | null>(null);
  useEffect(() => {
    const update = () => setState(nextClass(new Date()));
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return state;
}

export function NextClassBig({ className = '' }: { className?: string }) {
  const n = useNextClass();
  return (
    <div className={className}>
      <p className="t-display tabular-nums">{n ? fmtHour(n.hour) : '8am'}</p>
      <p className="mt-2 font-medium">
        {n ? (
          <>
            {n.today ? 'Today' : 'Tomorrow'}, in{' '}
            <span className="tabular-nums">
              {Math.floor(n.wait / 60) > 0 ? `${Math.floor(n.wait / 60)}h ` : ''}
              {n.wait % 60}m
            </span>
          </>
        ) : (
          'and 5pm, every day'
        )}
      </p>
      <p className="t-small text-muted">Drop in, no booking needed.</p>
    </div>
  );
}

export function NextClass({ className = '' }: { className?: string }) {
  const n = useNextClass();
  if (!n) return <span className={className}>Daily classes at 8am & 5pm</span>;
  const h = Math.floor(n.wait / 60);
  const m = n.wait % 60;
  const time = islandClock.format(new Date());
  return (
    <span className={className}>
      Next class {n.today ? 'today' : 'tomorrow'} at {fmtHour(n.hour)}, in{' '}
      <span className="tabular-nums">
        {h > 0 ? `${h}h ` : ''}
        {m}m
      </span>
      <span> · island time {time}</span>
    </span>
  );
}
