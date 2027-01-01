import React, { useState } from "react";
import { Calendar, Expand, FileDown, Newspaper } from "lucide-react";
import { useSiteContent } from "../context/SiteContentContext";
import { ALL_NEWS_CUTOUTS } from "../data/pagesMedia";
import { NEWS_UPDATES } from "../data/samitiData";
import { navigateTo } from "../lib/router";
import { LightboxModal } from "../components/LightboxModal";
import { SmartImage } from "../components/SmartImage";

export function NewsPage() {
  const { content } = useSiteContent();
  const newsSection = content.newsSection || {};
  const highlights = Array.isArray(content.news) && content.news.length ? content.news : NEWS_UPDATES;
  const [lightboxIndex, setLightboxIndex] = useState(null);

  return (
    <>
      <section className="hero-gradient-bg border-b border-[#93C5FD]/45 py-8 sm:py-11">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="eyebrow-gradient-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[12px] font-bold uppercase tracking-[0.06em]">
                <Newspaper className="h-3.5 w-3.5 text-[#1D4ED8]" />
                {newsSection.eyebrow || "Press & Recognition"}
              </span>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#0B173D] sm:text-5xl">
                News &amp; <span className="text-brand-gradient">Media Coverage</span>
              </h1>
              <p className="mt-4 text-[16px] leading-[1.7] text-[#334155]">
                Newspaper cuttings and media highlights featuring the educational and social
                initiatives of Sarva Siksha Sewa Samiti ({ALL_NEWS_CUTOUTS.length} press cutouts
                archived).
              </p>
            </div>
            <a
              href="/uploads/All-Class-Answer-Key.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brand-gradient inline-flex w-fit shrink-0 items-center gap-1.5 rounded-lg px-4 py-2 text-[13.5px] font-semibold"
            >
              <FileDown className="h-4 w-4" />
              Answer Key 2026 (PDF)
            </a>
          </div>
        </div>
      </section>

      {/* Recent Featured Notices */}
      <section className="section-gradient-alt py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold sm:text-3xl">Featured Announcements</h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {highlights.map((item) => (
              <article key={item.id} className="editorial-card flex flex-col justify-between overflow-hidden rounded-2xl">
                <div>
                  {item.imageUrl && (
                    <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#93C5FD]/40 bg-white">
                      <SmartImage src={item.imageUrl} alt={item.title} className="h-full w-full" />
                    </div>
                  )}
                  <div className="p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="chip-gradient rounded-md px-2.5 py-0.5 text-[11px] font-bold text-[#1D4ED8]">
                        {item.category}
                      </span>
                      {item.date && (
                        <span className="inline-flex items-center gap-1 text-[12px] text-[#475569]">
                          <Calendar className="h-3.5 w-3.5 text-[#8F141C]" /> {item.date}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 text-[17px] font-bold text-[#0F1D42]">{item.title}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#334155]">{item.summary}</p>
                  </div>
                </div>
                {item.href && (
                  <div className="border-t border-[#93C5FD]/40 px-5 py-3.5">
                    <a
                      href={item.href}
                      {...(/^(https?:\/\/|\/uploads\/)/i.test(item.href) ? { target: "_blank", rel: "noopener noreferrer" } : { onClick: (e) => navigateTo(item.href, e) })}
                      className="text-brand-gradient text-[13px] font-bold"
                    >
                      {item.ctaLabel || "Open"} →
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Complete 58 Press Cutouts Grid */}
      <section className="section-soft-gradient border-t border-[#93C5FD]/45 py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow-gradient-pill inline-flex rounded-full px-3.5 py-1 text-[12px] font-bold uppercase tracking-[0.06em]">
                Official Press Archive
              </span>
              <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                All Newspaper Cuttings ({ALL_NEWS_CUTOUTS.length})
              </h2>
            </div>
            <p className="text-[13.5px] text-[#475569]">Click any clipping to view the full cutout</p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {ALL_NEWS_CUTOUTS.map((src, idx) => (
              <article key={src} className="editorial-card flex flex-col overflow-hidden rounded-2xl p-3">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#CBD5E1] bg-white text-left"
                >
                  <img
                    src={src}
                    alt={`Newspaper cutting ${idx + 1} - Sarva Siksha Sewa Samiti`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </button>
                <div className="mt-3 flex items-center justify-between gap-2 px-1">
                  <span className="text-[12px] font-semibold text-[#475569] tabular-nums">
                    Press Cutout #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#1D4ED8]"
                  >
                    <Expand className="h-3.5 w-3.5" />
                    View Full Cutout
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal
        items={ALL_NEWS_CUTOUTS}
        index={lightboxIndex}
        titlePrefix="Press Cutout"
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </>
  );
}
