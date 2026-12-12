import React, { useState, useEffect, useRef } from 'react';
import { Search, ArrowRight, Send, ShieldAlert } from 'lucide-react';
import { PLATFORMS } from '../data/platformsData';
import { AI_TOOLS } from '../data/aiToolsData';
import { FREE_TOOLS } from '../data/freeToolsAndPrompts';
import { GUIDES, SCAM_PATTERNS, SITE_CONFIG } from '../data/guidesData';
import { EyebrowPill, TagLogoMark, TagSticker } from '../components/TagBadge';
import { ListingCard } from '../components/ListingCard';
import { useGlobalSearch } from '../components/SearchModal';

const ROTATING_WORDS = ['AI Tool.', 'Earning Site.', 'Free Course.'];

function CountUpNumber({ target }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const duration = 700;
          const tick = (now) => {
            const p = Math.min(1, (now - start) / duration);
            setVal(Math.round(target * p));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);

  return <span ref={ref}>{val}</span>;
}

export function HomePage({ navigate }) {
  const [wordIdx, setWordIdx] = useState(0);
  const [heroQuery, setHeroQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const heroResults = useGlobalSearch(heroQuery);

  useEffect(() => {
    const id = setInterval(() => {
      setWordIdx((i) => (i + 1) % ROTATING_WORDS.length);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const popularPlatforms = PLATFORMS.slice(0, 3);
  const popularTools = AI_TOOLS.slice(0, 3);

  return (
    <div className="w-full overflow-x-hidden">
      {/* 1. DARK INK HERO */}
      <section className="relative bg-[#0F172A] text-[#FFF9EF] pt-10 pb-16 sm:pt-14 sm:pb-20 px-4">
        {/* Subtle yellow glow only in dark hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[320px] sm:w-[540px] h-[220px] rounded-full bg-[#FFB800]/10 blur-3xl"
        />

        <div className="relative max-w-5xl mx-auto text-center">
          <EyebrowPill dark>VERIFIED EARNING SITES + FREE AI TOOLS</EyebrowPill>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.12] mt-2">
            Har din naya{' '}
            <span className="inline-block min-w-[180px] sm:min-w-[270px] px-4 py-1 mt-1 sm:mt-0 rounded-full bg-[#FFB800] text-[#0F172A] border-2 border-[#0F172A] shadow-[4px_4px_0_#FFF9EF]">
              {ROTATING_WORDS[wordIdx]}
            </span>
          </h1>
          <p className="text-lg sm:text-2xl font-extrabold text-[#FFF9EF]/90 mt-3">
            No fake claims. Sirf verified cheezein.
          </p>

          {/* Hero Live Search */}
          <div className="relative max-w-2xl mx-auto mt-7">
            <div className="flex items-center gap-2 bg-[#FFF9EF] text-[#0F172A] border-2 border-[#0F172A] rounded-full px-4 py-2.5 shadow-[6px_6px_0_#FFB800]">
              <Search className="w-5 h-5 shrink-0 text-[#0F172A]" />
              <input
                type="text"
                value={heroQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                onChange={(e) => setHeroQuery(e.target.value)}
                placeholder="Search Zencastr, VEED, Photo Resizer, SSC guide..."
                aria-label="Search platforms, AI tools, free tools and guides"
                className="w-full bg-transparent text-sm sm:text-base font-bold outline-none placeholder:text-[#0F172A]/50"
              />
            </div>

            {searchFocused && heroQuery.trim() && (
              <div className="absolute left-0 right-0 mt-2 bg-[#FFF9EF] text-[#0F172A] border-2 border-[#0F172A] rounded-2xl shadow-[6px_6px_0_#0F172A] p-2 z-30 text-left max-h-72 overflow-y-auto">
                {heroResults.length === 0 ? (
                  <p className="text-xs font-bold p-3 text-[#0F172A]/70">
                    "{heroQuery}" ke liye koi result nahi mila.
                  </p>
                ) : (
                  heroResults.map((r) => (
                    <button
                      key={r.path}
                      type="button"
                      onMouseDown={() => navigate(r.path)}
                      className="w-full text-left flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl hover:bg-[#FFB800]/25 transition cursor-pointer"
                    >
                      <div className="min-w-0">
                        <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-[#0F172A] text-[#FFB800] mr-2">
                          {r.type}
                        </span>
                        <span className="font-extrabold text-sm">{r.title}</span>
                        <div className="text-xs text-[#0F172A]/70 truncate mt-0.5">{r.subtitle}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Two CTAs — always horizontal on mobile & desktop */}
          <div className="mt-7 grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 max-w-md sm:max-w-none mx-auto">
            <button
              type="button"
              onClick={() => navigate('/free-tools')}
              className="ink-btn px-3 sm:px-6 py-3 sm:py-3.5 rounded-full bg-[#FFB800] text-[#0F172A] font-extrabold text-xs sm:text-base inline-flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer whitespace-nowrap"
            >
              <span>Free Tools Dekho</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/earning')}
              className="px-3 sm:px-6 py-3 sm:py-3.5 rounded-full border-2 border-[#FFF9EF] text-[#FFF9EF] font-extrabold text-xs sm:text-base hover:bg-[#FFF9EF] hover:text-[#0F172A] transition inline-flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer whitespace-nowrap"
            >
              <span>Earning Sites Dekho</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            </button>
          </div>

          {/* Honest Proof Strip — 100% real counts from data */}
          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2 px-5 py-2.5 rounded-2xl bg-white/10 border border-white/20 text-xs sm:text-sm font-bold text-[#FFF9EF]">
            <span>{PLATFORMS.length} Verified Platforms</span>
            <span aria-hidden="true" className="text-[#FFB800]">·</span>
            <span>{AI_TOOLS.length} AI Tools</span>
            <span aria-hidden="true" className="text-[#FFB800]">·</span>
            <span>{FREE_TOOLS.length} Free Tools</span>
            <span aria-hidden="true" className="text-[#FFB800]">·</span>
            <span className="text-[#FFB800]">0 Fake Claims</span>
          </div>
        </div>
      </section>

      {/* 2. TILTED YELLOW TICKER BAND */}
      <div className="overflow-hidden bg-[#FFF9EF]">
        <div className="bg-[#FFB800] text-[#0F172A] border-y-2 border-[#0F172A] py-3 -rotate-1 scale-[1.02] overflow-hidden select-none">
          <div className="animate-marquee flex items-center gap-6 font-extrabold text-xs sm:text-sm tracking-widest uppercase">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-6 pr-6">
                <span>AI TOOLS</span>
                <TagLogoMark size={18} />
                <span>EARNING SITES</span>
                <TagLogoMark size={18} />
                <span>FREE COURSES</span>
                <TagLogoMark size={18} />
                <span>RESUME TOOLS</span>
                <TagLogoMark size={18} />
                <span>NO FAKE CLAIMS</span>
                <TagLogoMark size={18} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. CREAM SECTION: Sawal jo har koi puchta hai */}
      <section className="bg-[#FFF9EF] py-14 sm:py-16 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <EyebrowPill>HONEST ANSWERS</EyebrowPill>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]">
            Sawal jo har koi puchta hai
          </h2>
          <p className="text-sm sm:text-base text-[#0F172A]/75 mt-2 max-w-xl mx-auto">
            Kisi bhi sawal par tap karo aur seedha uske real jawab wale section par pahuncho.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            {[
              { q: 'Ye site real hai ya fake?', target: 'scam-alert-section' },
              { q: 'Bina investment ke sach me hota hai?', target: 'popular-section' },
              { q: 'Student ke liye best tool kaunsa hai?', target: 'categories-section' },
              { q: 'Phone se ho jayega kya?', target: 'categories-section' },
            ].map((chip, idx) => (
              <button
                key={chip.q}
                type="button"
                onClick={() => scrollToSection(chip.target)}
                style={{ animationDelay: `${idx * 0.4}s` }}
                className="float-chip ink-btn px-4 py-2.5 rounded-full bg-white text-[#0F172A] text-xs sm:text-sm font-extrabold cursor-pointer hover:bg-[#FFB800]"
              >
                💬 {chip.q}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHITE SECTION: 3 Big Sticker Cards */}
      <section id="categories-section" className="bg-white py-14 sm:py-16 px-4 border-y-2 border-[#0F172A]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <EyebrowPill>3 CORE SECTIONS</EyebrowPill>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Jo chahiye, seedha wahan jao
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Earning Websites',
                tag: 'VERIFIED',
                count: `${PLATFORMS.length} Platforms`,
                promise: 'Zero investment remote & AI training sites — real pay ranges aur honest caveats ke saath.',
                path: '/earning',
                bg: 'bg-[#FFF9EF]',
              },
              {
                title: 'AI Tools',
                tag: 'FREE',
                count: `${AI_TOOLS.length} Tools`,
                promise: 'Har AI tool ki asli free limit pehle se likhi hai — credit card traps se door.',
                path: '/ai-tools',
                bg: 'bg-[#FFF9EF]',
              },
              {
                title: 'Free Tools',
                tag: 'NEW',
                count: `${FREE_TOOLS.length} Working Tools`,
                promise: 'SSC Photo Resizer, Resume Builder, PDF Merge & Prompts — bina login, 100% phone ready.',
                path: '/free-tools',
                bg: 'bg-[#FFF9EF]',
              },
            ].map((card) => (
              <button
                key={card.title}
                type="button"
                onClick={() => navigate(card.path)}
                className={`group ink-card relative text-left p-6 pt-8 flex flex-col justify-between cursor-pointer ${card.bg}`}
              >
                <div className="absolute -top-3 right-5">
                  <TagSticker label={card.tag} />
                </div>
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#0F172A] text-[#FFB800] text-xs font-extrabold mb-3">
                    {card.count}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] mb-2">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#0F172A]/80 leading-relaxed mb-5">
                    {card.promise}
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0F172A]">
                  <span>Explore {card.title}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CREAM SECTION: Aaj ke naye + sabse popular */}
      <section id="popular-section" className="bg-[#FFF9EF] py-14 sm:py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <EyebrowPill>HANDPICKED DEC 2026</EyebrowPill>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                Aaj ke naye + sabse popular
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/earning')}
              className="ink-btn px-4 py-2 rounded-full bg-white text-xs sm:text-sm font-extrabold self-start sm:self-auto cursor-pointer"
            >
              Sabhi {PLATFORMS.length + AI_TOOLS.length} dekho →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularPlatforms.map((p) => (
              <ListingCard
                key={p.id}
                item={p}
                kind="platform"
                onClick={() => navigate(`/earning/${p.slug}`)}
              />
            ))}
            {popularTools.map((t) => (
              <ListingCard
                key={t.id}
                item={t}
                kind="ai-tool"
                onClick={() => navigate(`/ai-tools/${t.slug}`)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 6. SCAM ALERT STRIP (Light Red Tint) */}
      <section id="scam-alert-section" className="bg-[#FEF2F2] py-14 sm:py-16 px-4 border-y-2 border-[#0F172A]">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2.5 mb-2">
            <ShieldAlert className="w-6 h-6 text-[#E02424]" />
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#E02424]">
              SCAM ALERT · PATTERN GUIDE
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] mb-8">
            Inse bachke rehna
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SCAM_PATTERNS.map((scam) => (
              <div
                key={scam.id}
                className="group ink-card relative bg-white p-6 pt-8"
              >
                <div className="absolute -top-3 right-5">
                  <TagSticker label="SCAM" />
                </div>
                <h3 className="text-lg font-extrabold text-[#0F172A] mb-2">{scam.title}</h3>
                <p className="text-sm text-[#0F172A]/85 leading-relaxed">{scam.warning}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. DARK STATS BAND */}
      <section className="bg-[#0F172A] text-[#FFF9EF] py-14 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { num: PLATFORMS.length, label: 'Verified Platforms' },
            { num: FREE_TOOLS.length, label: 'Free Working Tools' },
            { num: GUIDES.length, label: 'Honest Guides' },
            { num: SCAM_PATTERNS.length, label: 'Scam Patterns Exposed' },
          ].map((st) => (
            <div
              key={st.label}
              className="p-5 rounded-[22px] border-2 border-[#FFF9EF]/20 bg-white/5"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-[#FFB800]">
                <CountUpNumber target={st.num} />
              </div>
              <div className="text-xs sm:text-sm font-bold text-[#FFF9EF]/85 mt-1">{st.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. SOLID YELLOW FINAL CTA */}
      <section className="bg-[#FFB800] text-[#0F172A] py-14 px-4 border-t-2 border-[#0F172A]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            WhatsApp Channel par har naya tool sabse pehle
          </h2>
          <p className="text-sm sm:text-base font-bold text-[#0F172A]/85 mt-2">
            No spam, no fake double-money schemes — sirf verified earning updates &amp; free tools.
          </p>
          <a
            href={SITE_CONFIG.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ink-btn mt-6 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0F172A] text-[#FFB800] font-extrabold text-sm sm:text-base"
          >
            <Send className="w-4 h-4" />
            <span>Join FreeTVTags WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
}
