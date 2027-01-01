import React from "react";
import { ArrowRight, Calendar, HandHeart, HeartHandshake, MapPin, Newspaper, School } from "lucide-react";
import { SmartImage } from "./SmartImage";
import { useSiteContent } from "../context/SiteContentContext";
import { navigateTo, PAGE_ROUTES } from "../lib/router";
import { GALLERY_ITEMS, INSTITUTIONAL_PARTNERS, NEWS_UPDATES, PARTNER_WAYS } from "../data/samitiData";

const PARTNER_ICONS = {
  volunteer: HandHeart,
  donate: HeartHandshake,
  "school-partner": School,
};

export function CommunityShowcaseSection({ onSelectTopic }) {
  const { content } = useSiteContent();
  const gallery = Array.isArray(content.gallery) ? content.gallery : GALLERY_ITEMS;
  const newsSection = content.newsSection || {};
  const news = Array.isArray(content.news) ? content.news : NEWS_UPDATES;
  const institutionalPartners =
    Array.isArray(content.institutionalPartners) && content.institutionalPartners.length
      ? content.institutionalPartners
      : INSTITUTIONAL_PARTNERS;
  const partners = Array.isArray(content.partners) && content.partners.length ? content.partners : PARTNER_WAYS;

  return (
    <>
      {/* Event Gallery */}
      <section id="gallery" className="section-gradient-alt border-t border-[#93C5FD]/45 py-9 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow-gradient-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[12px] font-bold tracking-[0.06em] uppercase">
                Gallery &amp; Felicitation
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Moments of Merit &amp; Community Impact
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-[#334155]">
                Highlights from Uttar Pradesh Talent Olympiad seminars, medal ceremonies, and
                grassroots student recognition drives across Uttar Pradesh.
              </p>
            </div>
            <a
              href={PAGE_ROUTES.gallery}
              onClick={(e) => navigateTo(PAGE_ROUTES.gallery, e)}
              className="btn-primary-gradient inline-flex w-fit shrink-0 items-center gap-1.5 rounded-lg px-3.5 py-2 text-[13.5px] font-semibold shadow-xs"
            >
              View All 122 Photos
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {gallery.map((item) => (
              <article
                key={item.id}
                className="editorial-card overflow-hidden rounded-2xl flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#93C5FD]/40 bg-gradient-to-br from-[#DBEAFE] to-[#FEE2E2]">
                  <SmartImage
                    src={item.imageUrl}
                    alt={item.title}
                    position="top"
                    className="h-full w-full"
                    fallbackTitle={item.title}
                    fallbackSubtitle={item.location}
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="chip-gradient rounded-md px-2.5 py-1 text-[11.5px] font-bold text-[#1D4ED8]">
                        {item.tag}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[12.5px] font-medium text-[#475569]">
                        <MapPin className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
                        {item.location}
                      </span>
                    </div>
                    <h3 className="mt-3.5 text-[19px] font-bold text-[#0F1D42]">{item.title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#334155]">
                      {item.caption}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Dynamic News & Announcements Section */}
      <section id="news" className="section-soft-gradient border-t border-[#93C5FD]/45 py-9 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow-gradient-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[12px] font-bold tracking-[0.06em] uppercase">
                <Newspaper className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
                {newsSection.eyebrow || "News & Announcements"}
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                {newsSection.title || "Latest News, Press Highlights & Notices"}
              </h2>
              <p className="mt-3 text-[16px] leading-relaxed text-[#334155]">
                {newsSection.description ||
                  "Official announcements, UP Talent Olympiad updates, seminar highlights, and press coverage from Sarva Siksha Sewa Samiti."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={PAGE_ROUTES.news}
                onClick={(e) => navigateTo(PAGE_ROUTES.news, e)}
                className="btn-primary-gradient inline-flex w-fit shrink-0 items-center gap-1.5 rounded-lg px-3.5 py-2 text-[13.5px] font-semibold shadow-xs"
              >
                View All 58 Press Cutouts
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="#student-corner"
                className="btn-secondary-gradient inline-flex w-fit shrink-0 items-center gap-1.5 rounded-lg px-3.5 py-2 text-[13.5px] font-semibold"
              >
                Go to Student Corner
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {news.length > 0 ? (
            <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {news.map((item) => (
                <article
                  key={item.id}
                  className="editorial-card flex flex-col justify-between overflow-hidden rounded-2xl"
                >
                  <div>
                    {item.imageUrl && (
                      <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#93C5FD]/40">
                        <SmartImage
                          src={
                            item.imageUrl.startsWith("/images/news/")
                              ? `${item.imageUrl}?v=4`
                              : item.imageUrl
                          }
                          alt={item.title}
                          fit="cover"
                          position="top"
                          className="h-full w-full"
                          fallbackTitle={item.category || "News Update"}
                          fallbackSubtitle={item.date}
                        />
                      </div>
                    )}
                    <div className="p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="chip-gradient rounded-md px-2.5 py-1 text-[11.5px] font-bold text-[#1D4ED8]">
                          {item.category || "Announcement"}
                        </span>
                        {item.date && (
                          <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#475569]">
                            <Calendar className="h-3.5 w-3.5 text-[#8F141C]" aria-hidden="true" />
                            {item.date}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-4 text-[18px] font-bold leading-snug text-[#0F1D42]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-relaxed text-[#334155]">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-[#93C5FD]/40 px-6 py-4">
                    <a
                      href={item.href || "#contact"}
                      {...(/^(https?:\/\/|\/uploads\/)/i.test(item.href || "") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="text-brand-gradient inline-flex items-center gap-1.5 text-[13.5px] font-bold hover:opacity-80"
                    >
                      {item.ctaLabel || "Learn more"}
                      <ArrowRight className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="surface-gradient-panel mt-7 rounded-2xl border-dashed p-8 text-center text-sm text-[#475569]">
              No news updates published at the moment.
            </div>
          )}
        </div>
      </section>

      {/* Get Involved & Partners */}
      <section id="partners" className="section-gradient-alt border-t border-[#93C5FD]/45 py-9 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="eyebrow-gradient-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[12px] font-bold tracking-[0.06em] uppercase">
              Our Partners &amp; Collaborations
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Collaboration That Expands Opportunity
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#334155]">
              Educational and welfare organizations partnered with Sarva Siksha Sewa Samiti, along
              with direct ways for volunteers, sponsors, and schools to contribute.
            </p>
          </div>

          {/* Institutional Partner Cards with Official Logos */}
          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
            {institutionalPartners.map((partner) => (
              <article
                key={partner.id}
                className="editorial-card flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-16 max-w-[64%] items-center justify-start">
                      <img
                        src={
                          partner.logoUrl?.startsWith("/images/partners/")
                            ? `${partner.logoUrl}?v=3`
                            : partner.logoUrl
                        }
                        alt={`${partner.title} logo`}
                        loading="lazy"
                        decoding="async"
                        className="max-h-14 w-auto object-contain"
                      />
                    </div>
                    {partner.badge && (
                      <span className="chip-gradient shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
                        {partner.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 text-[18px] font-bold text-[#0F1D42]">{partner.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-[1.65] text-[#334155]">
                    {partner.description}
                  </p>
                </div>
                <div className="mt-5 border-t border-[#93C5FD]/40 pt-3.5">
                  <a
                    href="#contact"
                    onClick={() => onSelectTopic?.(partner.topic)}
                    className="text-brand-gradient inline-flex items-center gap-1.5 text-[13.5px] font-bold hover:opacity-80"
                  >
                    {partner.ctaLabel || "Connect"}
                    <ArrowRight className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Ways to Get Involved */}
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            {partners.map((way) => {
              const Icon = PARTNER_ICONS[way.id] || HandHeart;
              return (
                <article
                  key={way.id}
                  className="editorial-card flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="icon-brand-gradient flex h-11 w-11 items-center justify-center rounded-xl">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="chip-gradient rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold">
                        {way.badge}
                      </span>
                    </div>
                    <h3 className="mt-5 text-[19px] font-bold text-[#0F1D42]">{way.title}</h3>
                    <p className="mt-2.5 text-[14px] leading-[1.68] text-[#334155]">
                      {way.description}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#93C5FD]/40 pt-4">
                    <a
                      href="#contact"
                      onClick={() => onSelectTopic?.(way.topic)}
                      className="text-brand-gradient inline-flex items-center gap-1.5 text-[13.5px] font-bold hover:opacity-80"
                    >
                      {way.ctaLabel}
                      <ArrowRight className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
