import React from 'react';

const TAG_STYLES = {
  FREE: {
    bg: 'bg-[#FFB800]',
    text: 'text-[#0F172A]',
  },
  VERIFIED: {
    bg: 'bg-[#0E9F6E]',
    text: 'text-white',
  },
  NEW: {
    bg: 'bg-[#0F172A]',
    text: 'text-[#FFB800]',
  },
  SCAM: {
    bg: 'bg-[#E02424]',
    text: 'text-white',
  },
};

export function TagSticker({ label = 'FREE', className = '' }) {
  const style = TAG_STYLES[label] || TAG_STYLES.FREE;
  return (
    <div
      className={`tag-sticker relative inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-2 border-[#0F172A] shadow-[2px_2px_0_#0F172A] text-[11px] font-extrabold tracking-wider uppercase select-none rotate-[4deg] ${style.bg} ${style.text} ${className}`}
      aria-label={`${label} tag`}
    >
      {/* String loop */}
      <span
        aria-hidden="true"
        className="w-2 h-2 rounded-full border-2 border-[#0F172A] bg-[#FFF9EF] inline-block shrink-0"
      />
      <span>{label}</span>
    </div>
  );
}

export function TagLogoMark({ size = 28 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M5 10C5 7.79086 6.79086 6 9 6H19.1716C20.2324 6 21.2499 6.42143 22 7.17157L30.8284 16C32.3905 17.5621 32.3905 20.0948 30.8284 21.6569L21.6569 30.8284C20.0948 32.3905 17.5621 32.3905 16 30.8284L7.17157 22C6.42143 21.2499 6 20.2324 6 19.1716V10Z"
        fill="#FFB800"
        stroke="#0F172A"
        strokeWidth="2.5"
      />
      <circle cx="12.5" cy="12.5" r="2.75" fill="#FFF9EF" stroke="#0F172A" strokeWidth="2" />
    </svg>
  );
}

export function EyebrowPill({ children, dark = false }) {
  return (
    <div
      className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full border-2 border-[#0F172A] text-[11px] font-extrabold tracking-widest uppercase mb-3 ${
        dark
          ? 'bg-[#1E293B] text-[#FFB800] border-[#FFB800]'
          : 'bg-[#FFF9EF] text-[#0F172A] shadow-[2px_2px_0_#0F172A]'
      }`}
    >
      <span className="w-2 h-2 rounded-full bg-[#FFB800] inline-block" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}
