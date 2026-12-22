export const CASE_STUDY_SLUG = 'quantfin-360';

export function parseRouteFromHash(hash, validTabIds) {
  const raw = (hash || '').replace(/^#\/?/, '');
  if (raw === `projects/${CASE_STUDY_SLUG}`) {
    return { tab: 'projects', slug: CASE_STUDY_SLUG };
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
