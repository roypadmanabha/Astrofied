/**
 * Central Festival & Event Branding Configuration for Astrofied.
 *
 * Easily extensible: add new recurring annual windows or specific lunar-calendar
 * date ranges to `FESTIVAL_SCHEDULE`, then add matching vector artwork in
 * `FestiveBrandLogo.jsx`.
 *
 * Supports URL preview override via `?festival=<id>` (e.g. `?festival=christmas`,
 * `?festival=new-year`, `?festival=janmashtami`, `?festival=durga-puja`, or
 * `?festival=default` to force the standard logo).
 */

export const FESTIVAL_IDS = {
  CHRISTMAS: 'christmas',
  NEW_YEAR: 'new-year',
  JANMASHTAMI: 'janmashtami',
  DURGA_PUJA: 'durga-puja',
};

export const FESTIVAL_SCHEDULE = [
  {
    id: FESTIVAL_IDS.CHRISTMAS,
    name: 'Christmas',
    type: 'annual-range',
    // Active up through 27 Dec every year
    startMonth: 12,
    startDay: 20,
    endMonth: 12,
    endDay: 27,
  },
  {
    id: FESTIVAL_IDS.NEW_YEAR,
    name: 'New Year',
    type: 'annual-wrap-range',
    // Active 28 Dec through 5 Jan every year (e.g. 28 Dec 2026 -> 5 Jan 2027)
    startMonth: 12,
    startDay: 28,
    endMonth: 1,
    endDay: 5,
  },
  {
    id: FESTIVAL_IDS.JANMASHTAMI,
    name: 'Krishna Janmashtami',
    type: 'exact-ranges',
    ranges: [
      { start: '2026-09-03', end: '2026-09-05' },
      { start: '2027-08-24', end: '2027-08-26' },
    ],
  },
  {
    id: FESTIVAL_IDS.DURGA_PUJA,
    name: 'Durga Puja',
    type: 'exact-ranges',
    ranges: [
      { start: '2026-10-17', end: '2026-10-21' },
      { start: '2027-10-05', end: '2027-10-10' },
    ],
  },
];

/**
 * Returns YYYY, MM, DD in IST (Asia/Kolkata) so festival rollovers match India time cleanly.
 */
export function getIstDateParts(now = new Date()) {
  try {
    const formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
    const parts = formatter.formatToParts(now);
    const map = {};
    for (const p of parts) {
      if (p.type !== 'literal') map[p.type] = p.value;
    }
    const year = Number(map.year);
    const month = Number(map.month);
    const day = Number(map.day);
    return {
      year,
      month,
      day,
      iso: `${map.year}-${map.month}-${map.day}`,
    };
  } catch {
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const day = now.getDate();
    const mm = String(month).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    return { year, month, day, iso: `${year}-${mm}-${dd}` };
  }
}

function getPreviewOverride() {
  if (typeof window === 'undefined') return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const raw = (params.get('festival') || '').trim().toLowerCase();
    if (!raw) return null;
    if (raw === 'default' || raw === 'none' || raw === 'off') {
      return { id: null, label: 'Default', yearTag: null };
    }
    const valid = FESTIVAL_SCHEDULE.find((item) => item.id === raw);
    if (valid) {
      const { year, month } = getIstDateParts();
      const nyYear = month === 12 ? year + 1 : month === 1 ? year : year + 1;
      return {
        id: valid.id,
        name: valid.name,
        yearTag: valid.id === FESTIVAL_IDS.NEW_YEAR ? String(nyYear) : null,
      };
    }
  } catch {
    // Ignore malformed query string
  }
  return null;
}

function matchesEntry(entry, { month, day, iso }) {
  if (entry.type === 'annual-range') {
    const mmdd = month * 100 + day;
    const start = entry.startMonth * 100 + entry.startDay;
    const end = entry.endMonth * 100 + entry.endDay;
    return mmdd >= start && mmdd <= end;
  }
  if (entry.type === 'annual-wrap-range') {
    const mmdd = month * 100 + day;
    const start = entry.startMonth * 100 + entry.startDay;
    const end = entry.endMonth * 100 + entry.endDay;
    return mmdd >= start || mmdd <= end;
  }
  if (entry.type === 'exact-ranges' && Array.isArray(entry.ranges)) {
    return entry.ranges.some((r) => iso >= r.start && iso <= r.end);
  }
  return false;
}

/**
 * Resolves the active festival metadata for the current date (or preview override).
 * Returns `null` outside scheduled festivals/events.
 */
export function getActiveFestival(now = new Date()) {
  const override = getPreviewOverride();
  if (override) {
    return override.id ? override : null;
  }

  const parts = getIstDateParts(now);
  const match = FESTIVAL_SCHEDULE.find((entry) => matchesEntry(entry, parts));
  if (!match) return null;

  const celebrationYear = parts.month === 12 ? parts.year + 1 : parts.year;

  return {
    id: match.id,
    name: match.name,
    yearTag: match.id === FESTIVAL_IDS.NEW_YEAR ? String(celebrationYear) : null,
  };
}
