import { lazy, Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import { motion } from 'framer-motion';
import {
  Activity,
  Award,
  Copy,
  FileText,
  FolderGit2,
  GraduationCap,
  Home,
  Layers,
  Mail,
  Sparkles,
  User,
} from 'lucide-react';
import { navItems } from './data/navigation';
import { personalInfo } from './data/portfolioData';
import { useContactForm } from './hooks/useContactForm';
import { useCopyEmail } from './hooks/useCopyEmail';
import { useToast } from './hooks/useToast';
import { useMotionVariants } from './lib/motion';
import { CASE_STUDY_SLUG, GDP_STUDY_SLUG, POTATO_POLICY_SLUG, findCaseStudy, hashForRoute, homeSectionFromHash, parseRouteFromHash, routeKeyFor } from './lib/routing';
import Footer from './components/layout/Footer';
import Navbar from './components/layout/Navbar';
import ResumeModal from './components/modals/ResumeModal';
import CommandPalette from './components/ui/CommandPalette';
import { GithubIcon, LinkedinIcon } from './components/ui/SocialIcons';
import Toast from './components/ui/Toast';
import HomeView from './views/HomeView';
import MaintenanceView from './views/MaintenanceView';

// Flip `MAINTENANCE_ENABLED` to `false` and push to restore full public access immediately.
// Local dev server (`npm run dev`) bypasses maintenance mode so you can preview edits privately.
const MAINTENANCE_ENABLED = false;
const MAINTENANCE_MODE = MAINTENANCE_ENABLED && import.meta.env.PROD;

// Home ships in the main bundle; every other view is split out and prefetched once the page is idle.
const viewLoaders = {
  competencies: () => import('./views/CompetenciesView'),
  projects: () => import('./views/ProjectsView'),
  quantfin: () => import('./views/QuantfinCaseStudyView'),
  potatoPolicy: () => import('./views/PotatoPolicyCaseStudyView'),
  gdpStudy: () => import('./views/GdpStudyView'),
  education: () => import('./views/EducationView'),
  certificates: () => import('./views/CertificatesView'),
  contact: () => import('./views/ContactView'),
};

const CompetenciesView = lazy(viewLoaders.competencies);
const ProjectsView = lazy(viewLoaders.projects);
const QuantfinCaseStudyView = lazy(viewLoaders.quantfin);
const PotatoPolicyCaseStudyView = lazy(viewLoaders.potatoPolicy);
const GdpStudyView = lazy(viewLoaders.gdpStudy);
const EducationView = lazy(viewLoaders.education);
const CertificatesView = lazy(viewLoaders.certificates);
const ContactView = lazy(viewLoaders.contact);

const TAB_IDS = new Set(navItems.map((item) => item.id));

// Each tab and project case study gets its own URL (#projects, #projects/quantfin-360, ...) so links share and Back works.
const routeFromHash = () => parseRouteFromHash(window.location.hash, TAB_IDS);

const openExternal = (url) => window.open(url, '_blank', 'noopener,noreferrer');

function ViewFallback() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center" role="status" aria-label="Loading section">
      <span className="w-6 h-6 rounded-full border-2 border-slate-700 border-t-indigo-400 animate-spin" />
    </div>
  );
}

export default function App() {
  const [route, setRoute] = useState(routeFromHash);
  // The landing view skips the fade-in, so its text counts as painted as soon as React mounts.
  const [landingKey] = useState(() => routeKeyFor(route));
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  // Section of Home to scroll to once it is on screen; set by #about style links and the command palette.
  const [scrollTarget, setScrollTarget] = useState(() => homeSectionFromHash(window.location.hash));

  const activeTab = route.tab;
  const activeSlug = route.slug;

  const { pageVariants } = useMotionVariants();
  const { toast, showToast } = useToast();
  const { copiedEmail, copyEmail } = useCopyEmail(showToast);
  const contact = useContactForm(showToast);

  const navigate = useCallback((tabId, { scroll = true, slug = null } = {}) => {
    setRoute((current) => (current.tab === tabId && current.slug === slug ? current : { tab: tabId, slug }));
    const nextHash = hashForRoute(tabId, slug);
    const from = routeFromHash();
    const isNewPage = from.tab !== tabId || from.slug !== slug;
    if (window.location.hash !== nextHash) {
      // Stamp the entry being left with its scroll offset so Back can return to the same spot.
      window.history.replaceState({ scrollY: window.scrollY }, '');
      window.history.pushState(null, '', nextHash || `${window.location.pathname}${window.location.search}`);
    }
    // A new page fades in from its top; only a click on the current page scrolls up through it.
    if (scroll) window.scrollTo({ top: 0, behavior: isNewPage ? 'instant' : 'smooth' });
  }, []);

  const handleTabChange = useCallback((tabId) => navigate(tabId, { slug: null }), [navigate]);
  const openQuantfinCaseStudy = useCallback(() => navigate('projects', { slug: CASE_STUDY_SLUG }), [navigate]);
  const openPotatoPolicyCaseStudy = useCallback(() => navigate('projects', { slug: POTATO_POLICY_SLUG }), [navigate]);
  const openGdpStudy = useCallback(() => navigate('projects', { slug: GDP_STUDY_SLUG }), [navigate]);

  const closeResume = useCallback(() => setIsResumeOpen(false), []);
  const closePalette = useCallback(() => setIsPaletteOpen(false), []);
  const clearScrollTarget = useCallback(() => setScrollTarget(null), []);
  const showHomeSection = useCallback((id) => {
    navigate('home', { scroll: false });
    setScrollTarget(id);
  }, [navigate]);

  // Browser Back / Forward, or a hand-edited hash, moves between tabs and case studies.
  useEffect(() => {
    const syncRouteFromLocation = () => {
      const next = routeFromHash();
      // Commit the view first: the page must have its full height before the scroll offset is restored.
      flushSync(() => {
        setRoute((current) => (current.tab === next.tab && current.slug === next.slug ? current : next));
      });
      const savedScroll = window.history.state?.scrollY;
      const section = savedScroll === undefined ? homeSectionFromHash(window.location.hash) : null;
      // A hash edit fires both popstate and hashchange, so jumping to the top first could cancel the section scroll.
      if (section) setScrollTarget(section);
      else window.scrollTo({ top: savedScroll ?? 0, behavior: 'instant' });
    };
    window.addEventListener('popstate', syncRouteFromLocation);
    window.addEventListener('hashchange', syncRouteFromLocation);
    return () => {
      window.removeEventListener('popstate', syncRouteFromLocation);
      window.removeEventListener('hashchange', syncRouteFromLocation);
    };
  }, []);

  // Warm the other views in the background so switching tabs stays instant.
  useEffect(() => {
    if (MAINTENANCE_MODE) return undefined;
    const prefetch = () => Object.values(viewLoaders).forEach((load) => load());
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(prefetch, { timeout: 3000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(prefetch, 1500);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (MAINTENANCE_MODE) return;
    const caseStudy = findCaseStudy(activeSlug);
    if (caseStudy) {
      document.title = caseStudy.title;
      return;
    }
    document.title = navItems.find((item) => item.id === activeTab)?.title ?? navItems[0].title;
  }, [activeTab, activeSlug]);

  useEffect(() => {
    if (MAINTENANCE_MODE) return undefined;
    const handleShortcut = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsResumeOpen(false);
        setIsPaletteOpen((isOpen) => !isOpen);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const commands = useMemo(() => [
    { id: 'quant-research-suite', label: 'Quant Research Suite', group: 'Project', icon: Layers, keywords: 'quant risk fx currencies exchange rates ECB CFTC VaR expected shortfall forecast backtesting Python Dash Plotly', run: () => window.location.assign('/quant-research-suite/') },
    { id: 'quantfin-360', label: 'QUANTFIN 360 (Case Study)', group: 'Case Study', icon: Layers, keywords: 'quantfin 360 power bi dax duckdb sql portfolio optimization risk backtesting ewma var business intelligence dashboard', run: openQuantfinCaseStudy },
    { id: 'potato-import-policy', label: 'Potato Import Policy in Sri Lanka (Case Study)', group: 'Case Study', icon: Layers, keywords: 'potato import levy quota tariff sri lanka operations research forecasting econometrics goal programming sarima agriculture policy', run: openPotatoPolicyCaseStudy },
    { id: 'sri-lanka-gdp', label: "Sri Lanka's GDP (Published Case Study)", group: 'Case Study', icon: Layers, keywords: 'gdp sri lanka multiple linear regression macroeconomic indicators econometrics published abstract symposium R fdi trade credit', run: openGdpStudy },
    { id: 'projects', label: 'Projects', group: 'Page', icon: FolderGit2, keywords: 'quantfin power bi dax quant risk potato policy forecasting work financial analytics', run: () => handleTabChange('projects') },
    {
      id: 'quant-lab',
      label: 'Quant Lab',
      group: 'Page',
      icon: Activity,
      keywords: 'monte carlo gbm simulation var sharpe interactive',
      run: () => showHomeSection('quant-lab'),
    },
    { id: 'certificates', label: 'Certificates', group: 'Page', icon: Award, keywords: 'coursera microsoft power bi zero2lab pl-300 credentials', run: () => handleTabChange('certificates') },
    { id: 'education', label: 'Education', group: 'Page', icon: GraduationCap, keywords: 'degree university ruhuna nibm', run: () => handleTabChange('education') },
    { id: 'competencies', label: 'Competencies', group: 'Page', icon: Sparkles, keywords: 'skills python sql r matlab excel power bi mysql mongodb redis neo4j machine learning deep learning pytorch nlp statistics finance stack', run: () => handleTabChange('competencies') },
    { id: 'about', label: 'About', group: 'Page', icon: User, keywords: 'background bio who', run: () => showHomeSection('about') },
    { id: 'contact', label: 'Contact', group: 'Page', icon: Mail, keywords: 'hire message inquiry form', run: () => handleTabChange('contact') },
    { id: 'home', label: 'Home', group: 'Page', icon: Home, keywords: 'start landing', run: () => handleTabChange('home') },
    { id: 'resume', label: 'Request CV', group: 'Action', icon: FileText, keywords: 'cv resume pdf request', run: () => setIsResumeOpen(true) },
    { id: 'copy-email', label: 'Copy Email', group: 'Action', icon: Copy, keywords: 'address clipboard', run: () => copyEmail() },
    { id: 'github', label: 'GitHub', group: 'Link', icon: GithubIcon, keywords: 'code repositories source', run: () => openExternal(personalInfo.github) },
    { id: 'linkedin', label: 'LinkedIn', group: 'Link', icon: LinkedinIcon, keywords: 'profile network', run: () => openExternal(personalInfo.linkedin) },
  ], [copyEmail, handleTabChange, showHomeSection, openGdpStudy, openPotatoPolicyCaseStudy, openQuantfinCaseStudy]);

  const copyProps = { onCopyEmail: copyEmail, copiedEmail };

  if (MAINTENANCE_MODE) {
    return (
      <>
        <MaintenanceView {...copyProps} />
        <Toast toast={toast} />
      </>
    );
  }

  // overflow-x-clip, not hidden: hidden turns this div into a scroll container and stops the header from sticking. Hidden stays as a fallback for older browsers.
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500/30 selection:text-indigo-200 flex flex-col justify-between relative overflow-x-hidden overflow-x-clip">
      {/* Background ambience: static gradients instead of large blur filters, so scrolling stays smooth on phones */}
      <div className="fixed inset-0 -z-10 bg-stochastic-grid opacity-35 pointer-events-none" />
      <div className="fixed inset-0 -z-10 bg-ambient pointer-events-none" />

      <Navbar
        activeTab={activeTab}
        onNavigate={handleTabChange}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenPalette={() => setIsPaletteOpen(true)}
      />

      {/* Main SPA Content Container — non-blocking keyed enter avoids exit stalls under rapid tab switching */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-12 flex-1 w-full flex flex-col justify-start md:justify-center min-h-[calc(100vh-14rem)]">
        <motion.div
          key={routeKeyFor(route)}
          initial={routeKeyFor(route) === landingKey ? false : pageVariants.initial}
          animate={pageVariants.animate}
          className="my-auto w-full"
        >
          <Suspense fallback={<ViewFallback />}>
            {activeTab === 'home' && (
              <HomeView
                onNavigate={handleTabChange}
                {...copyProps}
                scrollTarget={scrollTarget}
                onScrolled={clearScrollTarget}
              />
            )}
            {activeTab === 'competencies' && <CompetenciesView />}
            {activeTab === 'projects' && activeSlug === CASE_STUDY_SLUG && (
              <QuantfinCaseStudyView onBack={() => handleTabChange('projects')} />
            )}
            {activeTab === 'projects' && activeSlug === POTATO_POLICY_SLUG && (
              <PotatoPolicyCaseStudyView onBack={() => handleTabChange('projects')} />
            )}
            {activeTab === 'projects' && activeSlug === GDP_STUDY_SLUG && (
              <GdpStudyView onBack={() => handleTabChange('projects')} />
            )}
            {activeTab === 'projects' && !activeSlug && (
              <ProjectsView
                onOpenQuantfin={openQuantfinCaseStudy}
                onOpenPotatoPolicy={openPotatoPolicyCaseStudy}
                onOpenGdpStudy={openGdpStudy}
              />
            )}
            {activeTab === 'education' && <EducationView onNavigate={handleTabChange} />}
            {activeTab === 'certificates' && <CertificatesView />}
            {activeTab === 'contact' && <ContactView contact={contact} {...copyProps} />}
          </Suspense>
        </motion.div>
      </main>

      <ResumeModal open={isResumeOpen} onClose={closeResume} {...copyProps} />
      <CommandPalette open={isPaletteOpen} onClose={closePalette} commands={commands} />
      <Toast toast={toast} />

      <Footer onNavigate={handleTabChange} />
    </div>
  );
}
