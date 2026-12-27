import { ACADEMY_COURSE_CARDS, findAcademyCourseBySlug } from '../data/academyCatalog.js';

export const SITE_ORIGIN = 'https://myastrofied.com';
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/logo.png`;

export const HOME_SEO = {
  path: '/',
  title: 'Astrofied | Astrologer in Tripura for Kundali & Horoscope',
  description:
    'Vedic astrology consultations in Tripura: birth chart (kundali) readings, matchmaking, Sade Sati and planetary transit analysis.',
  canonical: `${SITE_ORIGIN}/`,
  ogTitle: 'Astrofied | Online Astrology Services',
  ogDescription: 'Kundali readings, matchmaking and Vedic astrology consultations.',
  ogUrl: `${SITE_ORIGIN}/`,
  ogImage: DEFAULT_OG_IMAGE,
  robots: 'index, follow',
};

export const STATIC_ROUTE_SEO = {
  '/': HOME_SEO,
  '/explore': {
    path: '/explore',
    title: 'Explore Astrofied | Political Analysis & Planetary Transits',
    description:
      'Explore verified Indian political predictions, annual Gochara planetary transits, and Vedic astrology insights from Astrofied.',
    canonical: `${SITE_ORIGIN}/explore`,
    ogTitle: 'Explore Astrofied | Predictions & Transits',
    ogDescription:
      'Verified political predictions and annual Gochara planetary transit calendars by Astrofied.',
    ogUrl: `${SITE_ORIGIN}/explore`,
    ogImage: DEFAULT_OG_IMAGE,
    robots: 'index, follow',
  },
  '/explore/political': {
    path: '/explore/political',
    title: 'Political Analysis & Predictions | Astrofied',
    description:
      'Chronological record of verified Indian election outcomes, leadership trajectories, and geopolitical predictions by Astrofied.',
    canonical: `${SITE_ORIGIN}/explore/political`,
    ogTitle: 'Political Analysis & Predictions | Astrofied',
    ogDescription:
      'Timestamped election outcomes and geopolitical astrology predictions documented by Astrofied.',
    ogUrl: `${SITE_ORIGIN}/explore/political`,
    ogImage: DEFAULT_OG_IMAGE,
    robots: 'index, follow',
  },
  '/explore/transits': {
    path: '/explore/transits',
    title: 'Planetary Transits (Gochara) | Astrofied',
    description:
      'Annual Gochara calendar detailing planetary sign shifts, direct and retrograde motions, eclipses, and Nakshatra transits.',
    canonical: `${SITE_ORIGIN}/explore/transits`,
    ogTitle: 'Planetary Transits (Gochara) | Astrofied',
    ogDescription:
      'Track annual Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu and Ketu Gochara transits.',
    ogUrl: `${SITE_ORIGIN}/explore/transits`,
    ogImage: DEFAULT_OG_IMAGE,
    robots: 'index, follow',
  },
  '/academy': {
    path: '/academy',
    title: 'Astrofied Academy | Learn Vedic, KP Astrology & Numerology',
    description:
      'Learn Vedic Parashari & Jaimini Astrology, KP Astrology, and Numerology step by step with Shri Prasanta Chakraborty at Astrofied Academy.',
    canonical: `${SITE_ORIGIN}/academy`,
    ogTitle: 'Astrofied Academy | Learn Authentic Astrology',
    ogDescription:
      'Structured live astrology courses including a free introductory General Astrology course with completion certificate.',
    ogUrl: `${SITE_ORIGIN}/academy`,
    ogImage: DEFAULT_OG_IMAGE,
    robots: 'index, follow',
  },
};

export const PUBLIC_PRERENDER_PATHS = [
  '/',
  '/explore',
  '/explore/political',
  '/explore/transits',
  '/academy',
  ...ACADEMY_COURSE_CARDS.map((course) => `/academy/${course.slug}`),
];

export function resolveSeoForRoute({ pathname = '/', hash = '' } = {}) {
  const cleanPath = (pathname || '/').toLowerCase().replace(/\/+$/, '') || '/';
  const cleanHash = (hash || '').toLowerCase().replace(/\/+$/, '');

  // Admin / login views are non-indexable
  if (
    cleanPath === '/admin' ||
    cleanPath.endsWith('/admin') ||
    cleanPath === '/newsfied-admin' ||
    cleanHash === '#admin' ||
    cleanHash === '#newsfied-admin'
  ) {
    return {
      path: '/admin',
      title: 'Admin Dashboard | Astrofied',
      description: 'Internal content management dashboard for Astrofied.',
      canonical: `${SITE_ORIGIN}/admin`,
      ogTitle: 'Admin Dashboard | Astrofied',
      ogDescription: 'Internal management area.',
      ogUrl: `${SITE_ORIGIN}/admin`,
      ogImage: DEFAULT_OG_IMAGE,
      robots: 'noindex, nofollow',
    };
  }

  // Academy course enrollment routes
  const enrollMatch = cleanPath.match(/\/academy\/(enroll-[a-z0-9-]+)$/);
  if (enrollMatch) {
    const course = findAcademyCourseBySlug(enrollMatch[1]);
    const slug = course ? course.slug : enrollMatch[1];
    const courseUrl = `${SITE_ORIGIN}/academy/${slug}`;
    if (course) {
      return {
        path: `/academy/${slug}`,
        title: `${course.title} Enrollment | Astrofied Academy`,
        description: `${course.description} ${course.enrollTagline}`,
        canonical: courseUrl,
        ogTitle: `${course.title} | Astrofied Academy`,
        ogDescription: course.description,
        ogUrl: courseUrl,
        ogImage: DEFAULT_OG_IMAGE,
        robots: 'index, follow',
      };
    }
    return {
      path: `/academy/${slug}`,
      title: 'Course Enrollment | Astrofied Academy',
      description: 'Enroll in authentic Vedic, KP, and Numerology courses at Astrofied Academy.',
      canonical: courseUrl,
      ogTitle: 'Course Enrollment | Astrofied Academy',
      ogDescription: 'Enroll in Astrofied Academy live courses.',
      ogUrl: courseUrl,
      ogImage: DEFAULT_OG_IMAGE,
      robots: 'noindex, nofollow',
    };
  }

  if (cleanPath === '/academy' || cleanPath.endsWith('/academy')) {
    return STATIC_ROUTE_SEO['/academy'];
  }

  // Explore path or legacy hash routes
  if (
    cleanPath === '/explore/political' ||
    cleanHash === '#explore/political' ||
    cleanHash === '#political-analysis' ||
    cleanHash === '#political'
  ) {
    return STATIC_ROUTE_SEO['/explore/political'];
  }

  if (
    cleanPath === '/explore/transits' ||
    cleanPath === '/explore/transit' ||
    cleanHash === '#explore/transits' ||
    cleanHash === '#explore/transit' ||
    cleanHash === '#transits' ||
    cleanHash === '#transit'
  ) {
    return STATIC_ROUTE_SEO['/explore/transits'];
  }

  if (cleanPath === '/explore' || cleanHash === '#explore') {
    return STATIC_ROUTE_SEO['/explore'];
  }

  return HOME_SEO;
}

function upsertMetaTag(attrName, attrValue, content) {
  if (typeof document === 'undefined' || !content) return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href) {
  if (typeof document === 'undefined' || !href) return;
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function applyDocumentSeo(seoMeta) {
  if (typeof document === 'undefined' || !seoMeta) return;
  document.title = seoMeta.title;
  upsertMetaTag('name', 'description', seoMeta.description);
  upsertMetaTag('name', 'robots', seoMeta.robots || 'index, follow');
  upsertCanonical(seoMeta.canonical);
  upsertMetaTag('property', 'og:title', seoMeta.ogTitle || seoMeta.title);
  upsertMetaTag('property', 'og:description', seoMeta.ogDescription || seoMeta.description);
  upsertMetaTag('property', 'og:url', seoMeta.ogUrl || seoMeta.canonical);
  upsertMetaTag('property', 'og:image', seoMeta.ogImage || DEFAULT_OG_IMAGE);
}
