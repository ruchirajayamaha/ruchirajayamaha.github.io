import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { describe, it } from 'node:test';
import { navItems } from '../src/data/navigation.js';
import {
  CASE_STUDY_SLUG,
  GDP_STUDY_SLUG,
  POTATO_POLICY_SLUG,
  caseStudies,
  findCaseStudy,
  hashForRoute,
  HOME_SECTIONS,
  homeSectionFromHash,
  parseRouteFromHash,
  routeKeyFor,
} from '../src/lib/routing.js';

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

  it('parses and serializes the potato import policy case-study route', () => {
    for (const hash of ['#projects/potato-import-policy', '#/projects/potato-import-policy']) {
      assert.deepEqual(parseRouteFromHash(hash, VALID_TABS), { tab: 'projects', slug: POTATO_POLICY_SLUG });
    }
    assert.equal(hashForRoute('projects', POTATO_POLICY_SLUG), '#projects/potato-import-policy');
    assert.equal(routeKeyFor({ tab: 'projects', slug: POTATO_POLICY_SLUG }), 'projects-potato-import-policy');
  });

  it('sends unknown case-study hashes home', () => {
    for (const hash of ['#projects/unknown', '#projects/', '#projects/potato-import-policy/extra', '#about/quantfin-360', '#projects/constructor']) {
      assert.deepEqual(parseRouteFromHash(hash, VALID_TABS), { tab: 'home', slug: null }, hash);
    }
  });

  it('opens Home sections, such as the old #about page, on the Home tab', () => {
    const sources = read('src/components/home/AboutSection.jsx') + read('src/components/ui/QuantCanvas.jsx');
    for (const id of HOME_SECTIONS) {
      assert.deepEqual(parseRouteFromHash(`#${id}`, VALID_TABS), { tab: 'home', slug: null });
      assert.equal(homeSectionFromHash(`#${id}`), id);
      assert.equal(homeSectionFromHash(`#/${id}`), id);
      assert.equal(sources.includes(`id="${id}"`), true, id);
    }
    for (const hash of ['', '#projects', '#unknown', '#about/x']) assert.equal(homeSectionFromHash(hash), null, hash);
  });

  it('gives every case study a unique slug and page title', () => {
    const titles = [...caseStudies, ...navItems].map((page) => page.title);
    assert.equal(new Set(titles).size, titles.length);
    assert.equal(new Set(caseStudies.map((study) => study.slug)).size, caseStudies.length);
    assert.match(findCaseStudy(CASE_STUDY_SLUG).title, /^QUANTFIN 360/);
    assert.match(findCaseStudy(POTATO_POLICY_SLUG).title, /^Potato Import Policy/);
    assert.match(findCaseStudy(GDP_STUDY_SLUG).title, /^Sri Lanka GDP/);
    assert.equal(findCaseStudy(null), null);
  });

  it('lists each case study once on the Projects page and renders its view', () => {
    const appSource = read('src/App.jsx');
    const projectsView = read('src/views/ProjectsView.jsx');
    assert.equal(projectsView.match(/id: 'quantfin-360'/g).length, 1);
    assert.equal(projectsView.match(/id: potatoPolicy\.slug/g).length, 1);
    assert.equal(projectsView.match(/id: gdpStudy\.slug/g).length, 1);
    assert.equal(appSource.includes('activeSlug === GDP_STUDY_SLUG && ('), true);
    assert.equal(appSource.includes('activeSlug === CASE_STUDY_SLUG && ('), true);
    assert.equal(appSource.includes('activeSlug === POTATO_POLICY_SLUG && ('), true);
  });
});

describe('404 page', () => {
  it('forwards every case-study path to its hash route', () => {
    const [, list] = read('public/404.html').match(/const CASE_STUDIES = (\[[^\]]*\])/);
    assert.deepEqual(JSON.parse(list.replaceAll("'", '"')).sort(), caseStudies.map((study) => `projects/${study.slug}`).sort());
  });

  it('forwards every tab path, such as /projects, to its hash route', () => {
    const [, list] = read('public/404.html').match(/const TABS = (\[[^\]]*\])/);
    const expected = navItems.map((item) => item.id).filter((id) => id !== 'home');
    assert.deepEqual(JSON.parse(list.replaceAll("'", '"')), expected);
  });

  it('forwards every Home section path, such as /about, to its hash route', () => {
    const [, list] = read('public/404.html').match(/const HOME_SECTIONS = (\[[^\]]*\])/);
    assert.deepEqual(JSON.parse(list.replaceAll("'", '"')), HOME_SECTIONS);
  });
});

describe('potato import policy content', () => {
  const data = read('src/data/potatoPolicyData.js');
  const view = read('src/views/PotatoPolicyCaseStudyView.jsx');

  it('links to the public repository and ships its preview', () => {
    assert.equal(data.includes("const REPO = 'https://github.com/ruchirajayamaha/potato-import-policy'"), true);
    assert.equal(existsSync(new URL('../public/projects/potato-import-policy/preview.svg', import.meta.url)), true);
  });

  it('keeps the chart figures and the preview in step', () => {
    const preview = read('public/projects/potato-import-policy/preview.svg');
    for (const value of ['3,058', '3,728', '0.27%', '27.5–30', '32.5', '35']) assert.equal(preview.includes(`>${value}<`) || preview.includes(`>≈ ${value}<`), true, value);
    for (const field of ['mae: 3058', 'mae: 3728', 'low: 27.5, high: 30', 'low: 32.5, high: 32.5', 'low: 35, high: 35']) assert.equal(data.includes(field), true, field);
  });

  it('links the thesis PDF and offers no data or dashboard download', () => {
    assert.equal(existsSync(new URL('../public/projects/potato-import-policy/thesis.pdf', import.meta.url)), true);
    assert.deepEqual([...new Set((data + view).match(/[\w-]+\.pdf\b/gi))], ['thesis.pdf']);
    assert.equal(/\.(csv|xlsx|zip)\b/i.test(data + view), false);
    assert.equal(/download/i.test(data + view), false);
  });
});

describe('Sri Lanka GDP study content', () => {
  it('ships the report and preview, and credits every author', () => {
    for (const file of ['report.pdf', 'preview.webp']) {
      assert.equal(existsSync(new URL(`../public/projects/sri-lanka-gdp/${file}`, import.meta.url)), true, file);
    }
    const data = read('src/data/gdpStudyData.js');
    for (const author of ['Samarasinghe', 'Jayamaha', 'Handagala', 'Gokul']) assert.equal(data.includes(author), true, author);
    assert.equal(/journal/i.test(data), false);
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

  it('links every listed project to its own public repository', () => {
    const owner = 'https://github.com/ruchirajayamaha/';
    for (const [file, repo] of [
      ['quantResearchSuiteData', 'quant-research-suite'],
      ['quantfin360Data', 'quantfin-360'],
      ['potatoPolicyData', 'potato-import-policy'],
      ['gdpStudyData', 'sri-lanka-gdp-regression'],
    ]) {
      assert.equal(read(`src/data/${file}.js`).includes(`${owner}${repo}'`), true, file);
    }
  });

  it('keeps wording and technical counts consistent', () => {
    const projectsView = read('src/views/ProjectsView.jsx');
    const quantfinData = read('src/data/quantfin360Data.js');
    const caseStudy = read('src/views/QuantfinCaseStudyView.jsx');
    const aboutSource = read('src/components/home/AboutSection.jsx') + read('src/data/portfolioData.js');
    const homeView = read('src/views/HomeView.jsx');

    assert.equal(/vintage-dated macro indicators/i.test(projectsView), false);
    assert.equal(/no fabricated charts/i.test(projectsView), false);
    assert.equal(/plus 12 hidden/i.test(quantfinData), false);
    assert.equal(quantfinData.includes('94 visible across 10 display folders and 12 hidden'), true);
    assert.equal(/high-frequency/i.test(aboutSource), false);
    assert.equal(/SHAP AI/.test(homeView), false);
    assert.equal(/Power BI Dashboard Case Study/.test(caseStudy), false);
    assert.equal(/Evidence Verified Against the Repository/.test(caseStudy), false);
    assert.equal(/Verification Controls & Honest Constraints/.test(caseStudy), false);
  });
});
