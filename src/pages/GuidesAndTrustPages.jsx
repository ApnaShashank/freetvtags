import React from 'react';
import { ArrowLeft, ArrowRight, Clock, Calendar } from 'lucide-react';
import { GUIDES, SITE_CONFIG } from '../data/guidesData';
import { PLATFORMS } from '../data/platformsData';
import { AI_TOOLS } from '../data/aiToolsData';
import { EyebrowPill, TagSticker } from '../components/TagBadge';

export function GuidesListPage({ navigate }) {
  return (
    <div className="fade-in-up">
      <section className="bg-[#0F172A] text-[#FFF9EF] py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <EyebrowPill dark>HONEST HINGLISH GUIDES</EyebrowPill>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            {GUIDES.length} Deep-Dive Guides
          </h1>
          <p className="text-sm sm:text-base text-[#FFF9EF]/80 mt-2 max-w-2xl">
            Bina clickbait aur bina fake income screenshots ke — har topic ka sach simple Hinglish me.
          </p>
        </div>
      </section>

      <section className="bg-[#FFF9EF] py-12 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GUIDES.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => navigate(`/guides/${g.slug}`)}
              className="group ink-card relative bg-white p-6 pt-8 text-left flex flex-col justify-between cursor-pointer"
            >
              <div className="absolute -top-3 right-5">
                <TagSticker label="VERIFIED" />
              </div>
              <div>
                <div className="flex items-center gap-3 text-xs font-bold text-[#0F172A]/65 mb-2">
                  <span>{g.category}</span>
                  <span>·</span>
                  <span>{g.readTime}</span>
                </div>
                <h2 className="font-extrabold text-lg text-[#0F172A] leading-snug mb-2">
                  {g.title}
                </h2>
                <p className="text-sm text-[#0F172A]/80 leading-relaxed mb-4">{g.summary}</p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0F172A]">
                <span>Read Full Guide</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

export function GuideDetailPage({ slug, navigate }) {
  const guide = GUIDES.find((g) => g.slug === slug);

  if (!guide) {
    return (
      <div className="bg-[#FFF9EF] py-16 px-4 text-center">
        <h1 className="text-2xl font-extrabold mb-3">Guide nahi mila</h1>
        <button
          type="button"
          onClick={() => navigate('/guides')}
          className="ink-btn px-5 py-2.5 rounded-full bg-[#FFB800] font-extrabold text-sm cursor-pointer"
        >
          All Guides par jao
        </button>
      </div>
    );
  }

  const relPlatforms = (guide.relatedPlatforms || [])
    .map((id) => PLATFORMS.find((p) => p.id === id))
    .filter(Boolean);
  const relTools = (guide.relatedTools || [])
    .map((id) => AI_TOOLS.find((t) => t.id === id))
    .filter(Boolean);

  return (
    <div className="fade-in-up">
      <section className="bg-[#0F172A] text-[#FFF9EF] py-10 px-4">
        <div className="max-w-3xl mx-auto">
          <button
            type="button"
            onClick={() => navigate('/guides')}
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#FFB800] mb-4 hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Guides</span>
          </button>
          <EyebrowPill dark>{guide.category}</EyebrowPill>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            {guide.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 mt-4 text-xs font-bold text-[#FFF9EF]/75">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              {guide.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {guide.readTime}
            </span>
          </div>
        </div>
      </section>

      <section className="bg-[#FFF9EF] py-10 px-4">
        <article className="max-w-3xl mx-auto space-y-6">
          <div className="ink-card bg-white p-6 sm:p-8 space-y-6">
            {guide.sections.map((sec, idx) => (
              <div key={idx} className="space-y-2.5">
                <h2 className="text-xl font-extrabold text-[#0F172A]">{sec.heading}</h2>
                <p className="text-sm sm:text-base text-[#0F172A]/85 leading-relaxed">{sec.body}</p>
              </div>
            ))}
          </div>

          {(relPlatforms.length > 0 || relTools.length > 0) && (
            <div className="ink-card bg-white p-6">
              <h3 className="text-lg font-extrabold mb-3">Related Platforms &amp; Tools</h3>
              <div className="flex flex-wrap gap-2.5">
                {relPlatforms.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => navigate(`/earning/${p.slug}`)}
                    className="ink-btn px-4 py-2 rounded-full bg-[#FFB800] text-[#0F172A] text-xs font-extrabold cursor-pointer"
                  >
                    {p.name} →
                  </button>
                ))}
                {relTools.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => navigate(`/ai-tools/${t.slug}`)}
                    className="ink-btn px-4 py-2 rounded-full bg-[#FFF9EF] text-[#0F172A] text-xs font-extrabold cursor-pointer"
                  >
                    {t.name} →
                  </button>
                ))}
              </div>
            </div>
          )}
        </article>
      </section>
    </div>
  );
}

export function TrustPage({ page, navigate }) {
  const pages = {
    about: {
      eyebrow: 'ABOUT FREETVTAGS',
      title: 'Asli cheezein, bina kisi jhooth ke.',
      paragraphs: [
        `${SITE_CONFIG.founderName}, ${SITE_CONFIG.founderCity} se — main khud har platform test karke yahan likhta hu. FreeTVTags shuru karne ka maqsad simple tha: Indian students, freshers aur freelancers ko fake earning apps aur "₹50,000 daily" wale scams se bachana.`,
        'Yahan aapko sirf wahi earning websites aur AI tools milenge jinki asli pay range, free limit aur caveats saaf likhe hain. Koi login wall nahi hai aur saare 8 utility tools seedha aapke browser me chalte hain.',
      ],
    },
    contact: {
      eyebrow: 'CONTACT US',
      title: 'Koi platform report karna hai ya feedback dena hai?',
      paragraphs: [
        `Agar aapko kisi listed website par koi naya issue dikha ho, ya koi naya genuine tool suggest karna ho, toh aap hume seedha email kar sakte hain: ${SITE_CONFIG.contactEmail}`,
        `Fast updates aur community alerts ke liye Telegram channel join karein: ${SITE_CONFIG.telegramUrl}`,
      ],
    },
    disclaimer: {
      eyebrow: 'DISCLAIMER',
      title: 'Hum koi earning guarantee nahi dete.',
      paragraphs: [
        'FreeTVTags par di gayi sabhi websites aur AI tools sirf educational aur informational purpose ke liye hain. Hum kisi bhi tarah ki fixed income ya earning guarantee nahi dete.',
        'Har platform par aapki earning aapke skill, language quality, task availability aur platform ke rules par depend karti hai. Kabhi bhi kisi third-party agent ko joining fee ya security deposit na dein.',
      ],
    },
    privacy: {
      eyebrow: 'PRIVACY POLICY',
      title: 'Zero Login, Zero File Tracking.',
      paragraphs: [
        'FreeTVTags par koi account creation ya login system nahi hai. Hum aapka naam, phone number ya personal documents store nahi karte.',
        'Hamare saare 8 Free Tools (Photo Resizer, Signature Resizer, Image Compressor, Image to PDF, Resume Builder, Calculators) 100% client-side browser me chalte hain — tumhari file browser se bahar nahi jati.',
      ],
    },
    terms: {
      eyebrow: 'TERMS OF USE',
      title: 'Simple & Fair Usage Terms',
      paragraphs: [
        'Is website par maujood free tools personal, academic aur professional use ke liye bilkul free hain.',
        'External links par jane ke baad aap un third-party websites ki apni terms aur privacy policy ke under hote hain. Kisi bhi platform ko join karne se pehle unke official terms zaroor padhein.',
      ],
    },
  };

  const data = pages[page] || pages.about;

  return (
    <div className="fade-in-up">
      <section className="bg-[#0F172A] text-[#FFF9EF] py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <EyebrowPill dark>{data.eyebrow}</EyebrowPill>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{data.title}</h1>
        </div>
      </section>

      <section className="bg-[#FFF9EF] py-12 px-4">
        <div className="max-w-3xl mx-auto ink-card bg-white p-6 sm:p-8 space-y-4">
          {data.paragraphs.map((p, i) => (
            <p key={i} className="text-sm sm:text-base text-[#0F172A]/85 leading-relaxed">
              {p}
            </p>
          ))}
          <div className="pt-4">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="ink-btn px-5 py-2.5 rounded-full bg-[#FFB800] text-[#0F172A] font-extrabold text-sm cursor-pointer"
            >
              Home par wapas jao
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
