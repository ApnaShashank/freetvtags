import React, { useState } from 'react';
import {
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  Star,
  ChevronDown,
} from 'lucide-react';
import { PLATFORMS } from '../data/platformsData';
import { AI_TOOLS } from '../data/aiToolsData';
import { TagSticker, EyebrowPill } from '../components/TagBadge';
import { ListingCard } from '../components/ListingCard';

export function DetailPage({ kind, slug, navigate }) {
  const isPlatform = kind === 'platform';
  const list = isPlatform ? PLATFORMS : AI_TOOLS;
  const item = list.find((x) => x.slug === slug);
  const [openFaq, setOpenFaq] = useState(0);

  if (!item) {
    return (
      <div className="bg-[#FFF9EF] py-16 px-4 text-center">
        <h1 className="text-2xl font-extrabold mb-3">Page nahi mila</h1>
        <button
          type="button"
          onClick={() => navigate(isPlatform ? '/earning' : '/ai-tools')}
          className="ink-btn px-5 py-2.5 rounded-full bg-[#FFB800] font-extrabold text-sm cursor-pointer"
        >
          Directory par wapas jao
        </button>
      </div>
    );
  }

  const related = (item.relatedIds || [])
    .map((id) => list.find((x) => x.id === id))
    .filter(Boolean)
    .slice(0, 3);

  return (
    <div className="fade-in-up">
      {/* Dark Header */}
      <section className="bg-[#0F172A] text-[#FFF9EF] py-10 px-4">
        <div className="max-w-4xl mx-auto">
          <button
            type="button"
            onClick={() => navigate(isPlatform ? '/earning' : '/ai-tools')}
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FFB800] mb-5 hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to {isPlatform ? 'Earning Websites' : 'AI Tools'}</span>
          </button>

          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#FFB800] text-[#0F172A] border-2 border-[#0F172A] flex items-center justify-center text-2xl font-extrabold shrink-0">
                {item.initial}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">{item.name}</h1>
                  <TagSticker label={item.badge || 'VERIFIED'} />
                </div>
                <div className="flex flex-wrap items-center gap-3 mt-2 text-xs font-bold text-[#FFF9EF]/80">
                  <span className="inline-flex items-center gap-1 text-[#FFB800]">
                    <Star className="w-4 h-4 fill-[#FFB800]" />
                    {item.rating} / 5
                  </span>
                  <span>·</span>
                  <span>{item.category}</span>
                  <span>·</span>
                  <span>Last verified: {item.lastVerified}</span>
                </div>
              </div>
            </div>

            <a
              href={item.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ink-btn inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FFB800] text-[#0F172A] font-extrabold text-sm"
            >
              <span>Official Site par Jao</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Cream Content */}
      <section className="bg-[#FFF9EF] py-10 px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Quick Facts Table */}
          <div className="ink-card bg-white p-5 sm:p-6">
            <EyebrowPill>QUICK FACTS</EyebrowPill>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="p-3 rounded-xl bg-[#FFF9EF] border border-[#0F172A]/20">
                <div className="text-[11px] font-extrabold uppercase text-[#0F172A]/60">Kya hai</div>
                <div className="font-bold mt-0.5">{item.category}</div>
              </div>
              <div className="p-3 rounded-xl bg-[#FFF9EF] border border-[#0F172A]/20">
                <div className="text-[11px] font-extrabold uppercase text-[#0F172A]/60">Free ya Paid</div>
                <div className="font-bold mt-0.5">{item.freeOrPaid}</div>
              </div>
              <div className="p-3 rounded-xl bg-[#FFF9EF] border border-[#0F172A]/20">
                <div className="text-[11px] font-extrabold uppercase text-[#0F172A]/60">
                  {isPlatform ? 'Kitna pay (Verified range)' : 'Actual Free Limit'}
                </div>
                <div className="font-bold mt-0.5">
                  {isPlatform ? item.payRange : item.freeLimit}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-[#FFF9EF] border border-[#0F172A]/20">
                <div className="text-[11px] font-extrabold uppercase text-[#0F172A]/60">India me chalega?</div>
                <div className="font-bold mt-0.5">
                  {item.indiaWorks ? 'Haan, India me chalta hai' : 'Caveat: Direct app availability limited'}
                </div>
              </div>
              {isPlatform && (
                <div className="p-3 rounded-xl bg-[#FFF9EF] border border-[#0F172A]/20 sm:col-span-2">
                  <div className="text-[11px] font-extrabold uppercase text-[#0F172A]/60">Payment Method</div>
                  <div className="font-bold mt-0.5">{item.paymentMethod}</div>
                </div>
              )}
            </div>
          </div>

          {/* Ye kya hai */}
          <div className="ink-card bg-white p-5 sm:p-6">
            <h2 className="text-xl font-extrabold mb-3">Ye kya hai</h2>
            <p className="text-sm sm:text-base text-[#0F172A]/85 leading-relaxed">{item.whatIsIt}</p>
          </div>

          {/* Kaise join karein */}
          <div className="ink-card bg-white p-5 sm:p-6">
            <h2 className="text-xl font-extrabold mb-3">Kaise join / use karein</h2>
            <ol className="space-y-2.5">
              {item.howToJoin.map((step, i) => (
                <li key={i} className="flex items-start gap-3 text-sm sm:text-base">
                  <span className="w-6 h-6 rounded-full bg-[#0F172A] text-[#FFB800] text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span className="text-[#0F172A]/85 leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Earning ka sach */}
          <div className="ink-card bg-[#FFB800]/20 p-5 sm:p-6">
            <h2 className="text-xl font-extrabold mb-2">
              {isPlatform ? 'Earning ka sach (Honest Reality)' : 'Free limit ka sach'}
            </h2>
            <p className="text-sm sm:text-base text-[#0F172A] font-medium leading-relaxed">
              {item.earningTruth}
            </p>
          </div>

          {/* Pros / Cons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="ink-card bg-white p-5">
              <h3 className="font-extrabold text-base text-[#0E9F6E] mb-3">Pros (Achhi Baatein)</h3>
              <ul className="space-y-2 text-sm">
                {item.pros.map((p, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0E9F6E] shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="ink-card bg-white p-5">
              <h3 className="font-extrabold text-base text-[#E02424] mb-3">Cons (Kamiyan / Caveats)</h3>
              <ul className="space-y-2 text-sm">
                {item.cons.map((c, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <XCircle className="w-4 h-4 text-[#E02424] shrink-0 mt-0.5" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Scam Check Box */}
          <div className="ink-card bg-[#0F172A] text-[#FFF9EF] p-5 sm:p-6">
            <div className="flex items-center gap-2 text-[#0E9F6E] font-extrabold text-xs uppercase tracking-wider mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>Scam Check: {item.scamCheck.verdict}</span>
            </div>
            <p className="text-sm text-[#FFF9EF]/90 leading-relaxed">{item.scamCheck.note}</p>
          </div>

          {/* FAQ Accordion */}
          <div className="ink-card bg-white p-5 sm:p-6">
            <h2 className="text-xl font-extrabold mb-4">Frequently Asked Questions</h2>
            <div className="space-y-2.5">
              {item.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className="border-2 border-[#0F172A] rounded-2xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left font-extrabold text-sm bg-[#FFF9EF] cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-4 py-3 text-sm text-[#0F172A]/85 bg-white border-t-2 border-[#0F172A]">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Big Yellow CTA */}
          <div className="text-center pt-2">
            <a
              href={item.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ink-btn inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#FFB800] text-[#0F172A] font-extrabold text-base"
            >
              <span>Official Site par Jao</span>
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>

          {/* 3 Related Items */}
          {related.length > 0 && (
            <div className="pt-6 border-t-2 border-[#0F172A]/15">
              <h3 className="text-xl font-extrabold mb-5">Related {isPlatform ? 'Platforms' : 'AI Tools'}</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {related.map((rel) => (
                  <ListingCard
                    key={rel.id}
                    item={rel}
                    kind={kind}
                    onClick={() => navigate(isPlatform ? `/earning/${rel.slug}` : `/ai-tools/${rel.slug}`)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
