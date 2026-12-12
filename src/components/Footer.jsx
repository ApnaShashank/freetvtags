import React from 'react';
import { TagLogoMark } from './TagBadge';
import { SITE_CONFIG } from '../data/guidesData';

export function Footer({ navigate }) {
  return (
    <footer className="bg-[#0F172A] text-[#FFF9EF] pt-10 pb-24 md:pb-10 px-4 rounded-t-[28px] mt-0">
      <div className="max-w-6xl mx-auto">
        <div className="bg-[#FFF9EF] text-[#0F172A] border-2 border-[#0F172A] rounded-[24px] p-6 sm:p-8 shadow-[6px_6px_0_#FFB800]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <TagLogoMark size={28} />
                <span className="text-xl font-extrabold tracking-tight">FreeTVTags</span>
              </div>
              <p className="text-sm text-[#0F172A]/80 leading-relaxed">
                Verified Earning Websites + Free AI Tools. No fake claims. Indian students, freshers aur freelancers ke liye honest resource.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0F172A]/60 mb-3">
                Explore
              </h3>
              <ul className="space-y-2 text-sm font-bold">
                <li>
                  <button type="button" onClick={() => navigate('/earning')} className="hover:underline cursor-pointer">
                    Earning Websites
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/ai-tools')} className="hover:underline cursor-pointer">
                    AI Tools Directory
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/free-tools')} className="hover:underline cursor-pointer">
                    8 Free Working Tools
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/guides')} className="hover:underline cursor-pointer">
                    Honest Guides
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0F172A]/60 mb-3">
                Trust &amp; Info
              </h3>
              <ul className="space-y-2 text-sm font-bold">
                <li>
                  <button type="button" onClick={() => navigate('/about')} className="hover:underline cursor-pointer">
                    About Us
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/contact')} className="hover:underline cursor-pointer">
                    Contact
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/disclaimer')} className="hover:underline cursor-pointer">
                    Disclaimer
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/privacy')} className="hover:underline cursor-pointer">
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigate('/terms')} className="hover:underline cursor-pointer">
                    Terms of Use
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t-2 border-[#0F172A]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs font-bold text-[#0F172A]/75">
            <span>Made in India · Built by {SITE_CONFIG.founderName} ({SITE_CONFIG.founderCity})</span>
            <span>No login required · 0 fake claims</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
