export const CASE_STUDY_SLUG = 'quantfin-360';
export const POTATO_POLICY_SLUG = 'potato-import-policy';
export const GDP_STUDY_SLUG = 'sri-lanka-gdp';

// Every project case study: its slug forms the hash (#projects/<slug>) and `title` feeds document.title.
export const caseStudies = [
  { slug: CASE_STUDY_SLUG, title: 'QUANTFIN 360 Case Study | Ruchira Jayamaha' },
  { slug: POTATO_POLICY_SLUG, title: 'Potato Import Policy Case Study | Ruchira Jayamaha' },
  { slug: GDP_STUDY_SLUG, title: 'Sri Lanka GDP Case Study | Ruchira Jayamaha' },
];

export const findCaseStudy = (slug) => caseStudies.find((study) => study.slug === slug) ?? null;

// Sections of the Home page with their own link, such as #about.
export const HOME_SECTIONS = ['about', 'quant-lab'];

export function homeSectionFromHash(hash) {
  const raw = (hash || '').replace(/^#\/?/, '');
  return HOME_SECTIONS.includes(raw) ? raw : null;
}

export function parseRouteFromHash(hash, validTabIds) {
  const raw = (hash || '').replace(/^#\/?/, '');
  if (raw.startsWith('projects/')) {
    const study = findCaseStudy(raw.slice('projects/'.length));
    if (study) return { tab: 'projects', slug: study.slug };
  }
  return { tab: validTabIds.has(raw) ? raw : 'home', slug: null };
}

export function hashForRoute(tabId, slug = null) {
  if (slug) return `#${tabId}/${slug}`;
  return tabId === 'home' ? '' : `#${tabId}`;
}

export function routeKeyFor(route) {
  return route.slug ? `${route.tab}-${route.slug}` : route.tab;
}
