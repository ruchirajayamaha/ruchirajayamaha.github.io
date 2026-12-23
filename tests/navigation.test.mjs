import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { navItems } from '../src/data/navigation.js';
import { CASE_STUDY_SLUG, hashForRoute, parseRouteFromHash, routeKeyFor } from '../src/lib/routing.js';

const VALID_TABS = new Set(navItems.map((item) => item.id));
const read = (relPath) => readFileSync(new URL(`../${relPath}`, import.meta.url), 'utf8');

describe('hash routing', () => {
  it('parses all top-level tabs and falls back to home for unknown hashes', () => {
    for (const item of navItems) {
      const hash = item.id === 'home' ? '' : `#${item.id}`;
      assert.deepEqual(parseRouteFromHash(hash, VALID_TABS), { tab: item.id, slug: null });
      assert.deepEqual(parseRouteFromHash(`#/${item.id}`, VALID_TABS), { tab: item.id, slug: null });
    }
    assert.deepEqual(parseRouteFromHash('#does-not-exist', VALID_TABS), { tab: 'home', slug: null });
  });

  it('parses and serializes the QUANTFIN 360 case-study route', () => {
    const parsed = parseRouteFromHash(`#projects/${CASE_STUDY_SLUG}`, VALID_TABS);
    assert.deepEqual(parsed, { tab: 'projects', slug: CASE_STUDY_SLUG });
    assert.equal(hashForRoute(parsed.tab, parsed.slug), '#projects/quantfin-360');
    assert.equal(routeKeyFor(parsed), 'projects-quantfin-360');
    assert.equal(hashForRoute('home'), '');
  });
});

describe('404 page', () => {
  it('forwards every tab path, such as /projects, to its hash route', () => {
    const [, list] = read('public/404.html').match(/const TABS = (\[[^\]]*\])/);
    const expected = navItems.map((item) => item.id).filter((id) => id !== 'home');
    assert.deepEqual(JSON.parse(list.replaceAll("'", '"')), expected);
  });
});

describe('regression guards', () => {
  it('does not wrap lazy route views in AnimatePresence mode="wait"', () => {
    const appSource = read('src/App.jsx');
    assert.equal(/AnimatePresence\s+mode=["']wait["']/.test(appSource), false);
    assert.equal(appSource.includes("addEventListener('hashchange'"), true);
    assert.equal(appSource.includes("addEventListener('popstate'"), true);
  });

  it('offers the CV download only when public/resume.pdf exists', () => {
    const resumeSource = read('src/components/modals/ResumeModal.jsx');
    assert.equal(/fetch\s*\(/.test(resumeSource), false);
    const hasPdf = existsSync(new URL('../public/resume.pdf', import.meta.url));
    assert.equal(resumeSource.includes(`RESUME_PDF_AVAILABLE = ${hasPdf}`), true);
  });

  it('keeps profile-root GitHub links out of project methodology modals', () => {
    const modalSource = read('src/components/modals/ProjectMethodologyModal.jsx');
    const portfolioSource = read('src/data/portfolioData.js');
    assert.equal(modalSource.includes('project.githubUrl'), false);
    assert.equal(modalSource.includes('{project.repoUrl && ('), true);
    assert.equal(/githubUrl\s*:/.test(portfolioSource), false);
  });

  it('keeps wording and technical counts consistent', () => {
    const projectsView = read('src/views/ProjectsView.jsx');
    const quantfinData = read('src/data/quantfin360Data.js');
    const caseStudy = read('src/views/QuantfinCaseStudyView.jsx');
    const aboutView = read('src/views/AboutView.jsx');
    const homeView = read('src/views/HomeView.jsx');

    assert.equal(/vintage-dated macro indicators/i.test(projectsView), false);
    assert.equal(/no fabricated charts/i.test(projectsView), false);
    assert.equal(/plus 12 hidden/i.test(quantfinData), false);
    assert.equal(quantfinData.includes('94 visible across 10 display folders and 12 hidden'), true);
    assert.equal(/high-frequency/i.test(aboutView), false);
    assert.equal(/SHAP AI/.test(homeView), false);
    assert.equal(/Power BI Dashboard Case Study/.test(caseStudy), false);
    assert.equal(/Evidence Verified Against the Repository/.test(caseStudy), false);
    assert.equal(/Verification Controls & Honest Constraints/.test(caseStudy), false);

    for (const svg of [
      'public/projects/cse_volatility_methodology.svg',
      'public/projects/customer_churn_methodology.svg',
      'public/projects/yield_optimization_methodology.svg',
    ]) {
      assert.equal(/No simulated data|Verified specification/i.test(read(svg)), false);
    }
  });
});
