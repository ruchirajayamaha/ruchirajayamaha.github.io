import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FileText, Menu, Search, X } from 'lucide-react';
import { navItems } from '../../data/navigation';

const IS_MAC = typeof navigator !== 'undefined' && /mac|iphone|ipad/i.test(navigator.platform);
const SHORTCUT = IS_MAC ? '⌘K' : 'Ctrl K';

export default function Navbar({ activeTab, onNavigate, onOpenResume, onOpenPalette }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const update = () => setIsScrolled(window.scrollY > 8);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  const handleNavigate = (tabId) => {
    setIsMobileMenuOpen(false);
    onNavigate(tabId);
  };

  return (
    // layoutRoot keeps the active pill's slide inside the sticky bar when the page scroll jumps.
    // A near-solid background replaces the blur, which had to be repainted on every scroll frame.
    <motion.header
      layoutRoot
      className={`sticky top-0 z-50 bg-slate-950/95 border-b transition-[border-color,box-shadow] duration-300 ${
        isScrolled ? 'border-slate-700/80 shadow-lg shadow-black/40' : 'border-slate-800/90 shadow-none'
      }`}
    >
      <div className="max-w-7xl 2xl:max-w-[84rem] mx-auto px-4 sm:px-6 h-[4.5rem] lg:h-20 flex items-center justify-between gap-2 xl:gap-3">
        {/* Brand / Logo */}
        <button
          onClick={() => handleNavigate('home')}
          className="flex items-center gap-2.5 group shrink-0 text-left"
        >
          <span className="w-9 h-9 lg:w-10 lg:h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 border border-indigo-400/50 flex items-center justify-center font-mono text-xs lg:text-sm font-extrabold text-white shadow-md shadow-indigo-500/25 group-hover:scale-105 transition-transform">
            RJ
          </span>
          <span className="text-base sm:text-[1.0625rem] 2xl:text-[1.1875rem] font-extrabold tracking-tight text-white group-hover:text-indigo-300 transition-colors">
            Ruchira Jayamaha
          </span>
        </button>

        {/* Desktop Tab Switcher */}
        <nav className="hidden lg:flex items-center gap-0.5 min-[1152px]:gap-1 bg-slate-900/95 p-1.5 rounded-2xl border border-slate-700/90 shadow-lg shadow-black/40">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`px-2.5 min-[1152px]:px-3 xl:px-3.5 2xl:px-4 py-2 rounded-xl text-[0.9375rem] min-[1152px]:text-[1.0625rem] xl:text-base 2xl:text-[1.0625rem] font-bold transition-colors duration-150 relative whitespace-nowrap ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-200 hover:text-white hover:bg-slate-800/80'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabPill"
                    className="absolute inset-0 bg-gradient-to-b from-indigo-500 to-indigo-600 border border-indigo-300/60 rounded-xl shadow-lg shadow-indigo-500/35"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', bounce: 0, duration: 0.4 }
                    }
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Quick Search, Resume & Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onOpenPalette}
            className="inline-flex items-center gap-2 p-2 sm:px-2.5 xl:px-3 sm:py-2 rounded-xl border border-slate-700/80 bg-slate-900/80 text-xs sm:text-sm font-medium text-slate-300 hover:text-white hover:border-slate-600 transition"
            aria-label={`Search ${SHORTCUT}`}
          >
            <Search className="w-4 h-4 text-slate-300" />
            <span className="hidden sm:inline lg:hidden 2xl:inline">Search</span>{' '}
            <kbd className="hidden sm:inline lg:hidden min-[1360px]:inline font-mono text-[0.6875rem] text-slate-300 bg-slate-950/90 px-1.5 py-0.5 rounded border border-slate-700/80">{SHORTCUT}</kbd>
          </button>

          <button
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 xl:gap-2 p-2 sm:px-3 xl:px-4 sm:py-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 text-xs min-[1152px]:text-sm font-bold text-emerald-300 hover:bg-emerald-500/25 hover:text-emerald-200 transition shadow-sm whitespace-nowrap"
            aria-label="Request CV"
          >
            <FileText className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">Request CV</span>
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-slate-900 border border-slate-700 text-slate-200 hover:text-white"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile View Switcher Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="lg:hidden border-b border-slate-800 bg-slate-950/95 px-6 py-4 space-y-2 max-h-[calc(100dvh-4.5rem)] overflow-y-auto"
          >
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full text-left px-4 py-3 rounded-xl text-base transition ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white border border-indigo-400/60 font-extrabold shadow-md shadow-indigo-500/25'
                      : 'text-slate-100 font-bold hover:bg-slate-900 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
