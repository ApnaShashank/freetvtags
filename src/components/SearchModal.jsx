import React, { useMemo, useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { PLATFORMS } from '../data/platformsData';
import { AI_TOOLS } from '../data/aiToolsData';
import { FREE_TOOLS } from '../data/freeToolsAndPrompts';
import { GUIDES } from '../data/guidesData';

export function useGlobalSearch(query) {
  return useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const results = [];

    PLATFORMS.forEach((p) => {
      if (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortSummary.toLowerCase().includes(q)
      ) {
        results.push({
          type: 'Earning Site',
          title: p.name,
          subtitle: `${p.payRange} · ${p.category}`,
          path: `/earning/${p.slug}`,
        });
      }
    });

    AI_TOOLS.forEach((t) => {
      if (
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.shortSummary.toLowerCase().includes(q)
      ) {
        results.push({
          type: 'AI Tool',
          title: t.name,
          subtitle: `${t.freeLimit}`,
          path: `/ai-tools/${t.slug}`,
        });
      }
    });

    FREE_TOOLS.forEach((ft) => {
      if (ft.name.toLowerCase().includes(q) || ft.summary.toLowerCase().includes(q)) {
        results.push({
          type: 'Free Tool',
          title: ft.name,
          subtitle: ft.summary,
          path: `/free-tools/${ft.slug}`,
        });
      }
    });

    GUIDES.forEach((g) => {
      if (g.title.toLowerCase().includes(q) || g.summary.toLowerCase().includes(q)) {
        results.push({
          type: 'Guide',
          title: g.title,
          subtitle: `${g.readTime} · ${g.category}`,
          path: `/guides/${g.slug}`,
        });
      }
    });

    return results.slice(0, 10);
  }, [query]);
}

export function SearchModal({ open, onClose, navigate }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const results = useGlobalSearch(query);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0F172A]/80 flex items-start justify-center pt-16 px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Global Search"
    >
      <div
        className="w-full max-w-xl bg-[#FFF9EF] border-2 border-[#0F172A] rounded-[24px] shadow-[6px_6px_0_#FFB800] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 px-4 py-3 border-b-2 border-[#0F172A] bg-white">
          <Search className="w-5 h-5 text-[#0F172A] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Zencastr, VEED, Photo Resizer, SSC guide..."
            className="w-full bg-transparent text-[#0F172A] font-semibold text-sm sm:text-base outline-none placeholder:text-[#0F172A]/45"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-full hover:bg-[#0F172A]/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-3 space-y-2">
          {!query.trim() ? (
            <p className="text-xs font-semibold text-[#0F172A]/65 px-2 py-4 text-center">
              Platform, AI tool, free tool ya guide ka naam likho...
            </p>
          ) : results.length === 0 ? (
            <p className="text-sm font-bold text-[#0F172A]/70 px-2 py-4 text-center">
              "{query}" ke liye kuch nahi mila. Koi aur keyword try karein.
            </p>
          ) : (
            results.map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => {
                  onClose();
                  navigate(item.path);
                }}
                className="w-full text-left flex items-center justify-between gap-3 p-3 rounded-2xl bg-white border-2 border-[#0F172A] hover:bg-[#FFB800]/20 transition cursor-pointer"
              >
                <div className="min-w-0">
                  <span className="inline-block px-2 py-0.5 rounded-full bg-[#0F172A] text-[#FFB800] text-[10px] font-extrabold uppercase tracking-wider mb-1">
                    {item.type}
                  </span>
                  <div className="font-extrabold text-sm text-[#0F172A] truncate">{item.title}</div>
                  <div className="text-xs text-[#0F172A]/70 truncate">{item.subtitle}</div>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0 text-[#0F172A]" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
