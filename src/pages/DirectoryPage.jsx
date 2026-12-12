import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { PLATFORMS, EARNING_CATEGORIES } from '../data/platformsData';
import { AI_TOOLS, AI_CATEGORIES } from '../data/aiToolsData';
import { EyebrowPill } from '../components/TagBadge';
import { ListingCard } from '../components/ListingCard';

export function DirectoryPage({ kind, navigate }) {
  const isPlatform = kind === 'platform';
  const items = isPlatform ? PLATFORMS : AI_TOOLS;
  const categories = isPlatform ? EARNING_CATEGORIES : AI_CATEGORIES;

  const [selectedCat, setSelectedCat] = useState('All');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = items.filter((item) => {
      const catOk = selectedCat === 'All' || item.category === selectedCat;
      const qOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.shortSummary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catOk && qOk;
    });

    if (sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    } else {
      list = [...list].sort((a, b) => (b.badge === 'NEW' ? 1 : 0) - (a.badge === 'NEW' ? 1 : 0));
    }
    return list;
  }, [items, selectedCat, search, sortBy]);

  return (
    <div className="fade-in-up">
      {/* Dark Header */}
      <section className="bg-[#0F172A] text-[#FFF9EF] py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <EyebrowPill dark>{isPlatform ? 'EARNING DIRECTORY' : 'AI TOOLS DIRECTORY'}</EyebrowPill>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            {isPlatform
              ? `${PLATFORMS.length} Verified Earning Websites`
              : `${AI_TOOLS.length} Free & Freemium AI Tools`}
          </h1>
          <p className="text-sm sm:text-base text-[#FFF9EF]/80 mt-2 max-w-2xl">
            {isPlatform
              ? 'Zero investment, honest pay ranges, aur real India status — har platform par Dec 2026 verification.'
              : 'Har AI tool ki asli free limit pehle se likhi hai taaki aapka time aur paisa dono bache.'}
          </p>
        </div>
      </section>

      {/* Cream Filter + Grid */}
      <section className="bg-[#FFF9EF] py-10 px-4 min-h-[60vh]">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Search + Sort */}
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="flex items-center gap-2 bg-white border-2 border-[#0F172A] rounded-full px-4 py-2.5 shadow-[4px_4px_0_#0F172A] flex-1 max-w-md">
              <Search className="w-4 h-4 shrink-0" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={isPlatform ? 'Search platforms...' : 'Search AI tools...'}
                className="w-full bg-transparent text-sm font-bold outline-none"
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-extrabold uppercase">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort listings"
                className="px-4 py-2 rounded-full border-2 border-[#0F172A] bg-white text-xs font-extrabold cursor-pointer"
              >
                <option value="newest">Newest / Featured</option>
                <option value="rating">Highest Rating</option>
              </select>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`px-3.5 py-2 rounded-full border-2 border-[#0F172A] text-xs font-extrabold cursor-pointer transition ${
                  selectedCat === cat
                    ? 'bg-[#FFB800] text-[#0F172A] shadow-[3px_3px_0_#0F172A]'
                    : 'bg-white text-[#0F172A] hover:bg-white/70'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="p-8 rounded-2xl bg-white border-2 border-[#0F172A] text-center font-bold text-sm">
              Is filter me koi result nahi mila. Filter reset karke dekhein.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
              {filtered.map((item) => (
                <ListingCard
                  key={item.id}
                  item={item}
                  kind={kind}
                  onClick={() => navigate(isPlatform ? `/earning/${item.slug}` : `/ai-tools/${item.slug}`)}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
