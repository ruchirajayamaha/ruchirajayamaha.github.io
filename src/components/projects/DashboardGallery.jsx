import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import Modal from '../ui/Modal';

export function ImageLightbox({ items, activeIndex, onChangeIndex, onClose }) {
  const isOpen = activeIndex !== null && items[activeIndex];
  const item = isOpen ? items[activeIndex] : null;
  const total = items.length;

  const goPrev = useCallback(() => {
    if (total < 2) return;
    onChangeIndex((prev) => (prev - 1 + total) % total);
  }, [onChangeIndex, total]);

  const goNext = useCallback(() => {
    if (total < 2) return;
    onChangeIndex((prev) => (prev + 1) % total);
  }, [onChangeIndex, total]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, goPrev, goNext]);

  return (
    <Modal
      open={Boolean(isOpen)}
      onClose={onClose}
      labelledBy="lightbox-title"
      panelClassName="max-w-[96vw] xl:max-w-[1460px] p-4 sm:p-5 bg-slate-950 border-slate-700/90 max-h-[95vh] flex flex-col gap-3"
    >
      {item && (
        <>
          <div className="flex items-start justify-between gap-4 pr-1">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[11px] font-mono text-cyan-300 uppercase tracking-wider">
                {item.index && <span>Page {item.index}</span>}
                {item.label && <span>{item.label}</span>}
                {total > 1 && (
                  <span className="text-slate-400">
                    ({activeIndex + 1} / {total})
                  </span>
                )}
              </div>
              <h3 id="lightbox-title" className="text-base sm:text-lg font-bold text-white truncate">
                {item.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white text-xs font-mono shrink-0 transition"
              aria-label="Close fullscreen preview"
            >
              Esc · Close
            </button>
          </div>

          <div className="relative flex-1 min-h-0 flex items-center justify-center rounded-xl bg-slate-900/60 border border-slate-800 overflow-hidden p-1 sm:p-2">
            <img
              src={item.full || item.src}
              width={item.width}
              height={item.height}
              alt={item.title}
              className="max-h-[68vh] w-auto max-w-full object-contain rounded-lg"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
              {item.summary || item.caption}
            </p>
            {total > 1 && (
              <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white text-xs font-medium transition"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-4 h-4" /> Prev
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white text-xs font-medium transition"
                  aria-label="Next image"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </Modal>
  );
}

export default function DashboardGallery({ dashboards }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const active = dashboards[selectedIndex];
  const total = dashboards.length;

  const goPrev = useCallback(() => {
    setSelectedIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setSelectedIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handleTabKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSelectedIndex((idx + 1) % total);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSelectedIndex((idx - 1 + total) % total);
    }
  };

  return (
    <div className="space-y-4">
      {/* Named Page Tabs */}
      <div
        role="tablist"
        aria-label="Power BI report pages"
        className="flex flex-wrap gap-2"
      >
        {dashboards.map((dash, idx) => {
          const isSelected = idx === selectedIndex;
          return (
            <button
              key={dash.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`panel-${dash.id}`}
              onClick={() => setSelectedIndex(idx)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`px-3 py-2 rounded-xl text-xs sm:text-[13px] font-medium border transition-colors whitespace-nowrap ${
                isSelected
                  ? 'bg-cyan-500/15 border-cyan-400/60 text-cyan-200'
                  : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:border-slate-600 hover:text-white'
              }`}
            >
              <span className="font-mono text-[11px] opacity-75 mr-1.5">{dash.index}</span>
              {dash.title}
            </button>
          );
        })}
      </div>

      {/* Main Preview Stage */}
      <div
        id={`panel-${active.id}`}
        role="tabpanel"
        className="rounded-2xl border border-slate-800 bg-slate-900/65 overflow-hidden shadow-xl shadow-black/30"
      >
        <div className="relative bg-slate-950 border-b border-slate-800/90 group">
          <button
            type="button"
            onClick={() => setLightboxIndex(selectedIndex)}
            className="block w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400 cursor-zoom-in"
            aria-label={`View ${active.title} dashboard preview fullscreen`}
          >
            <div className="aspect-[1440/807] w-full overflow-hidden">
              <img
                src={active.full}
                srcSet={`${active.preview} 800w, ${active.full} 1440w`}
                sizes="(max-width: 1152px) 100vw, 1100px"
                width={active.width}
                height={active.height}
                loading={selectedIndex === 0 ? 'eager' : 'lazy'}
                decoding="async"
                alt={`QUANTFIN 360 — ${active.title} Power BI dashboard preview`}
                className="w-full h-full object-contain bg-slate-950"
              />
            </div>
          </button>
        </div>

        {/* Active Page Details & Prev/Next/Fullscreen Controls */}
        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="space-y-1.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-wider">
                <span className="text-cyan-300 font-semibold">Page {active.index} of 0{total}</span>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span className="text-slate-400">Dashboard preview (static capture)</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white">{active.title}</h3>
              <p className="text-xs sm:text-sm text-teal-300/90 italic">{active.question}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-700 bg-slate-950/80 hover:bg-slate-800 text-slate-200 hover:text-white text-xs font-medium transition"
                aria-label="Previous dashboard page"
              >
                <ChevronLeft className="w-4 h-4" /> Prev
              </button>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-700 bg-slate-950/80 hover:bg-slate-800 text-slate-200 hover:text-white text-xs font-medium transition"
                aria-label="Next dashboard page"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIndex(selectedIndex)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-cyan-500/40 bg-cyan-500/10 hover:bg-cyan-500/20 text-xs font-medium text-cyan-200 hover:text-white transition"
                aria-label="Open fullscreen view"
              >
                <Maximize2 className="w-3.5 h-3.5" /> Fullscreen
              </button>
            </div>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed">{active.summary}</p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {active.metrics.map((m) => (
              <span
                key={m}
                className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800 text-slate-300"
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Thumbnail Strip */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5" aria-label="Dashboard thumbnails">
        {dashboards.map((dash, idx) => {
          const isSelected = idx === selectedIndex;
          return (
            <button
              key={dash.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`text-left rounded-xl overflow-hidden border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                isSelected
                  ? 'border-cyan-400 ring-1 ring-cyan-400/40 bg-slate-900'
                  : 'border-slate-800 bg-slate-950 opacity-75 hover:opacity-100 hover:border-slate-600'
              }`}
              aria-label={`Select ${dash.title} dashboard preview`}
              aria-pressed={isSelected}
            >
              <div className="aspect-[1440/807] w-full overflow-hidden bg-slate-950">
                <img
                  src={dash.preview}
                  width={800}
                  height={448}
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-2 py-1.5 truncate text-[10px] sm:text-[11px] font-medium text-slate-200">
                <span className="font-mono text-cyan-300 mr-1">{dash.index}</span>
                {dash.title}
              </div>
            </button>
          );
        })}
      </div>

      <p className="text-[11px] font-mono text-slate-400">
        These are static high-resolution captures from the final Power BI report — not a live Power BI embed. Click any preview or press Fullscreen to inspect details; use arrow keys and Escape to navigate.
      </p>

      <ImageLightbox
        items={dashboards}
        activeIndex={lightboxIndex}
        onChangeIndex={setLightboxIndex}
        onClose={() => setLightboxIndex(null)}
      />
    </div>
  );
}
