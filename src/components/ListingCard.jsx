import React from 'react';
import { CheckCircle2, Star, ArrowUpRight, AlertCircle } from 'lucide-react';
import { TagSticker } from './TagBadge';

export function ListingCard({ item, kind, onClick }) {
  const isPlatform = kind === 'platform';
  const badgeLabel = item.badge || (isPlatform ? 'VERIFIED' : 'FREE');

  return (
    <button
      type="button"
      onClick={onClick}
      className="group ink-card relative w-full text-left bg-white p-5 pt-6 flex flex-col justify-between cursor-pointer"
    >
      {/* Corner Price-Tag Sticker */}
      <div className="absolute -top-3 right-4">
        <TagSticker label={badgeLabel} />
      </div>

      <div>
        {/* Header: Avatar + Name + Category */}
        <div className="flex items-start gap-3 mb-3">
          <div className="w-11 h-11 rounded-2xl bg-[#0F172A] text-[#FFB800] border-2 border-[#0F172A] flex items-center justify-center font-extrabold text-lg shrink-0">
            {item.initial}
          </div>
          <div className="min-w-0 pr-14">
            <h3 className="font-extrabold text-base sm:text-lg text-[#0F172A] leading-tight">
              {item.name}
            </h3>
            <span className="inline-block mt-1 text-xs font-bold text-[#0F172A]/65">
              {item.category}
            </span>
          </div>
        </div>

        {/* Summary */}
        <p className="text-sm text-[#0F172A]/85 leading-relaxed mb-3">
          {item.shortSummary}
        </p>

        {/* Honest Pay Range or Free Limit */}
        <div className="mb-3 px-3 py-2 rounded-xl bg-[#FFF9EF] border border-[#0F172A]/20 text-xs font-bold text-[#0F172A]">
          {isPlatform ? `Pay: ${item.payRange}` : `Free Limit: ${item.freeLimit}`}
        </div>
      </div>

      {/* Footer Meta */}
      <div className="pt-3 border-t-2 border-[#0F172A]/10 flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-0.5 rounded-full bg-[#FFB800] text-[#0F172A] border border-[#0F172A]">
            {item.freeOrPaid}
          </span>

          {item.indiaWorks ? (
            <span className="inline-flex items-center gap-1 text-[#0E9F6E]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              India me chalega
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[#0F172A]/70">
              <AlertCircle className="w-3.5 h-3.5" />
              India caveat
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-0.5 text-[#0F172A]">
            <Star className="w-3.5 h-3.5 fill-[#FFB800] text-[#0F172A]" />
            {item.rating}
          </span>
          <span className="text-[11px] text-[#0F172A]/60">
            Last verified: {item.lastVerified}
          </span>
          <ArrowUpRight className="w-4 h-4 text-[#0F172A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>
      </div>
    </button>
  );
}
