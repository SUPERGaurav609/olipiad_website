import React, { useState } from "react";
import { Camera, Expand } from "lucide-react";
import { ALL_GALLERY_PHOTOS } from "../data/pagesMedia";
import { LightboxModal } from "../components/LightboxModal";

export function GalleryPage() {
  const [visibleCount, setVisibleCount] = useState(24);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const shownPhotos = ALL_GALLERY_PHOTOS.slice(0, visibleCount);

  return (
    <>
      <section className="hero-gradient-bg border-b border-[#93C5FD]/45 py-8 sm:py-11">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="eyebrow-gradient-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[12px] font-bold uppercase tracking-[0.06em]">
              <Camera className="h-3.5 w-3.5 text-[#1D4ED8]" />
              Our Gallery · {ALL_GALLERY_PHOTOS.length} Event Moments
            </span>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#0B173D] sm:text-5xl">
              Our Journey In Frames:{" "}
              <span className="text-brand-gradient">Transforming Lives Through Education</span>
            </h1>
            <p className="mt-4 text-[16px] leading-[1.7] text-[#334155]">
              Examination activities, learning programs, community outreach, felicitation
              ceremonies, and student milestones across Uttar Pradesh.
            </p>
          </div>
        </div>
      </section>

      <section className="section-gradient-alt py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {shownPhotos.map((src, idx) => (
              <article key={src} className="editorial-card flex flex-col overflow-hidden rounded-2xl p-2.5">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#CBD5E1] bg-white"
                >
                  <img
                    src={src}
                    alt={`Sarva Siksha Sewa Samiti gallery moment ${idx + 1}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </button>
                <div className="mt-2.5 flex items-center justify-between px-1">
                  <span className="text-[12px] font-semibold text-[#475569] tabular-nums">
                    Photo #{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="inline-flex items-center gap-1 text-[12px] font-bold text-[#1D4ED8]"
                  >
                    <Expand className="h-3.5 w-3.5" /> View
                  </button>
                </div>
              </article>
            ))}
          </div>

          {visibleCount < ALL_GALLERY_PHOTOS.length && (
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => Math.min(ALL_GALLERY_PHOTOS.length, prev + 36))}
                className="btn-brand-gradient rounded-lg px-5 py-2 text-[13.5px] font-semibold"
              >
                Load More Photos ({ALL_GALLERY_PHOTOS.length - visibleCount} remaining)
              </button>
              <button
                type="button"
                onClick={() => setVisibleCount(ALL_GALLERY_PHOTOS.length)}
                className="btn-secondary-gradient rounded-lg px-4 py-2 text-[13.5px] font-semibold"
              >
                Show All {ALL_GALLERY_PHOTOS.length}
              </button>
            </div>
          )}
        </div>
      </section>

      <LightboxModal
        items={ALL_GALLERY_PHOTOS}
        index={lightboxIndex}
        titlePrefix="Gallery Photo"
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </>
  );
}
