import { useEffect, useState } from 'react';
import { getActiveFestival, isMainPageRoute } from './festivalTheme';

/**
 * Subscribes cleanly to the active festival schedule (IST midnight boundaries,
 * main-page route guard, and optional `?festival=...` URL preview changes).
 */
export function useActiveFestival(enabled = true) {
  const resolve = () => (enabled && isMainPageRoute() ? getActiveFestival() : null);
  const [festival, setFestival] = useState(resolve);

  useEffect(() => {
    const sync = () => setFestival(enabled && isMainPageRoute() ? getActiveFestival() : null);
    sync();

    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    const intervalId = window.setInterval(sync, 60_000);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
      window.clearInterval(intervalId);
    };
  }, [enabled]);

  return festival;
}
