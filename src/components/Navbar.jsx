import React, { useState } from 'react';
import { Search, Send, Menu, X } from 'lucide-react';
import { TagLogoMark } from './TagBadge';
import { SITE_CONFIG } from '../data/guidesData';

export function Navbar({ currentPath, navigate, onOpenSearch }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Earning Websites', path: '/earning' },
    { label: 'AI Tools', path: '/ai-tools' },
    { label: 'Free Tools', path: '/free-tools' },
    { label: 'Guides', path: '/guides' },
  ];

  const handleNav = (path) => {
    setMobileMenuOpen(false);
    navigate(path);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#0F172A] text-[#FFF9EF] border-b-2 border-[#0F172A]">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          {/* Logo */}
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <TagLogoMark size={30} />
            <span className="text-lg sm:text-xl font-extrabold tracking-tight text-[#FFF9EF]">
              FreeTV<span className="text-[#FFB800]">Tags</span>
            </span>
          </button>

          {/* Desktop Links */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-1.5">
            {navItems.map((item) => {
              const active = currentPath.startsWith(item.path);
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleNav(item.path)}
                  className={`px-3.5 py-2 rounded-full text-sm font-bold transition cursor-pointer ${
                    active
                      ? 'bg-[#FFB800] text-[#0F172A]'
                      : 'text-[#FFF9EF] hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search platforms, tools and guides"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-full border-2 border-[#FFF9EF]/30 text-xs font-bold text-[#FFF9EF] hover:border-[#FFB800] hover:text-[#FFB800] transition cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Search</span>
            </button>

            <a
              href={SITE_CONFIG.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFB800] text-[#0F172A] border-2 border-[#0F172A] shadow-[3px_3px_0_#FFF9EF] text-sm font-extrabold hover:translate-y-[-1px] transition"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Telegram Join</span>
            </a>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="md:hidden p-2 rounded-xl border-2 border-[#FFF9EF]/30 text-[#FFF9EF] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0F172A] border-t border-white/15 px-4 py-3 space-y-1.5">
            {navItems.map((item) => {
              const active = currentPath.startsWith(item.path);
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleNav(item.path)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold block cursor-pointer ${
                    active ? 'bg-[#FFB800] text-[#0F172A]' : 'text-[#FFF9EF] hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <a
              href={SITE_CONFIG.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#FFB800] text-[#0F172A] font-extrabold text-sm"
            >
              <Send className="w-4 h-4" />
              <span>Telegram Join</span>
            </a>
          </div>
        )}
      </header>

      {/* Mobile Only Sticky Bottom Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0F172A] border-t-2 border-[#FFB800] px-3 py-2 flex items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenSearch}
          className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#FFF9EF] text-[#0F172A] border-2 border-[#0F172A] text-sm font-extrabold cursor-pointer"
        >
          <Search className="w-4 h-4" />
          <span>Search</span>
        </button>
        <a
          href={SITE_CONFIG.telegramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-full bg-[#FFB800] text-[#0F172A] border-2 border-[#0F172A] text-sm font-extrabold"
        >
          <Send className="w-4 h-4" />
          <span>Telegram Join</span>
        </a>
      </div>
    </>
  );
}
