import React from 'react';
import { ArrowLeft, ArrowRight, Wrench } from 'lucide-react';
import { FREE_TOOLS } from '../data/freeToolsAndPrompts';
import { EyebrowPill, TagSticker } from '../components/TagBadge';
import { FreeToolRunner } from '../components/FreeToolsRunner';

export function FreeToolsGridPage({ navigate }) {
  return (
    <div className="fade-in-up">
      <section className="bg-[#0F172A] text-[#FFF9EF] py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <EyebrowPill dark>100% CLIENT-SIDE · NO LOGIN</EyebrowPill>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            {FREE_TOOLS.length} Free Working Browser Tools
          </h1>
          <p className="text-sm sm:text-base text-[#FFF9EF]/80 mt-2 max-w-2xl">
            Bina sign-up, bina kisi server upload ke — saara kaam seedha tumhare phone ya laptop ke browser me hota hai.
          </p>
        </div>
      </section>

      <section className="bg-[#FFF9EF] py-12 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FREE_TOOLS.map((tool) => (
            <button
              key={tool.id}
              type="button"
              onClick={() => navigate(`/free-tools/${tool.slug}`)}
              className="group ink-card relative bg-white p-5 pt-8 text-left flex flex-col justify-between cursor-pointer"
            >
              <div className="absolute -top-3 right-4">
                <TagSticker label="FREE" />
              </div>
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#0F172A] text-[#FFB800] flex items-center justify-center mb-3">
                  <Wrench className="w-5 h-5" />
                </div>
                <h2 className="font-extrabold text-base sm:text-lg text-[#0F172A] mb-2">
                  {tool.name}
                </h2>
                <p className="text-xs sm:text-sm text-[#0F172A]/80 leading-relaxed mb-4">
                  {tool.summary}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0F172A]">
                <span>Open Tool</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

export function FreeToolDetailPage({ slug, navigate }) {
  const tool = FREE_TOOLS.find((t) => t.slug === slug);

  if (!tool) {
    return (
      <div className="bg-[#FFF9EF] py-16 px-4 text-center">
        <h1 className="text-2xl font-extrabold mb-3">Tool nahi mila</h1>
        <button
          type="button"
          onClick={() => navigate('/free-tools')}
          className="ink-btn px-5 py-2.5 rounded-full bg-[#FFB800] font-extrabold text-sm cursor-pointer"
        >
          All Free Tools par jao
        </button>
      </div>
    );
  }

  return (
    <div className="fade-in-up">
      <section className="bg-[#0F172A] text-[#FFF9EF] py-10 px-4">
        <div className="max-w-5xl mx-auto">
          <button
            type="button"
            onClick={() => navigate('/free-tools')}
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FFB800] mb-4 hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Free Tools</span>
          </button>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">{tool.name}</h1>
            <TagSticker label="FREE" />
          </div>
          <p className="text-sm text-[#FFF9EF]/80 mt-2">{tool.summary}</p>
        </div>
      </section>

      <section className="bg-[#FFF9EF] py-10 px-4">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Working Tool Card */}
          <div className="ink-card bg-white p-5 sm:p-7">
            <FreeToolRunner slug={tool.slug} />
          </div>

          {/* Short Guide & FAQ */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="ink-card bg-white p-5 sm:p-6">
              <EyebrowPill>HOW TO USE</EyebrowPill>
              <h2 className="text-lg font-extrabold mb-2">Quick Guide</h2>
              <p className="text-sm text-[#0F172A]/85 leading-relaxed">
                Upar diye gaye controls me apni detail ya file select karein. Saari calculation aur image/PDF processing seedha aapke device ke browser me hoti hai — koi login ya server upload nahi hota.
              </p>
            </div>
            <div className="ink-card bg-white p-5 sm:p-6">
              <EyebrowPill>FAQ</EyebrowPill>
              <h2 className="text-lg font-extrabold mb-2">Kya mera data safe hai?</h2>
              <p className="text-sm text-[#0F172A]/85 leading-relaxed">
                Haan, 100% safe. Aapki photo, signature ya resume details kahin store nahi hoti — page refresh karte hi sab clear ho jata hai.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
