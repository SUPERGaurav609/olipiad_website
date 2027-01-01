import React, { useState } from "react";
import { ArrowRight, Award, BookOpen, ChevronDown, ChevronUp, GraduationCap, Trophy } from "lucide-react";
import { useSiteContent } from "../context/SiteContentContext";
import { RATAN_AWARDEES } from "../data/samitiData";
import { navigateTo, PAGE_ROUTES } from "../lib/router";

const PILLAR_ICONS = {
  olympiad: Trophy,
  scholarships: GraduationCap,
  libraries: BookOpen,
  "ratan-award": Award,
};

export function CorePillarsSection() {
  const { content } = useSiteContent();
  const pillars = content.pillars || [];
  const awardees = Array.isArray(content.ratanAwardees) && content.ratanAwardees.length
    ? content.ratanAwardees
    : RATAN_AWARDEES;
  const [showAwardees, setShowAwardees] = useState(false);

  return (
    <section id="our-work" className="section-gradient-alt border-t border-[#93C5FD]/45 py-9 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow-gradient-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[12px] font-bold tracking-[0.06em] uppercase">
              Our Work &amp; Core Pillars
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Four Pillars Turning Potential Into Opportunity
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#334155]">
              Every program is structured to remove financial and geographic barriers — from
              neighborhood reading corners to state-level recognition.
            </p>
          </div>
          <a
            href="#contact"
            className="btn-secondary-gradient inline-flex w-fit items-center gap-1.5 rounded-lg px-3.5 py-2 text-[13.5px] font-semibold"
          >
            Partner With Us
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Clean Uniform 4-Card Grid */}
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.id] || Trophy;
            const cleanMetrics = (pillar.metrics || "").replace(/\s*\uFFFD+\s*/g, " · ");

            return (
              <article
                key={pillar.id}
                id={pillar.id === "ratan-award" ? "ratan-award" : undefined}
                className="editorial-card flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="icon-brand-gradient flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    {pillar.badge && (
                      <span className="chip-gradient inline-flex items-center rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold">
                        {pillar.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 text-[18.5px] font-bold tracking-tight text-[#0F1D42]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.68] text-[#334155]">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#93C5FD]/40 pt-4">
                  <p className="text-[12.5px] font-semibold text-[#475569]">
                    {cleanMetrics}
                  </p>
                  <a
                    href={
                      pillar.id === "olympiad"
                        ? PAGE_ROUTES.olympiad
                        : pillar.id === "ratan-award"
                        ? PAGE_ROUTES.ratanAward
                        : pillar.href
                    }
                    onClick={(e) => {
                      const dest =
                        pillar.id === "olympiad"
                          ? PAGE_ROUTES.olympiad
                          : pillar.id === "ratan-award"
                          ? PAGE_ROUTES.ratanAward
                          : pillar.href;
                      navigateTo(dest, e);
                    }}
                    className="text-brand-gradient mt-2.5 inline-flex items-center gap-1.5 text-[13.5px] font-bold transition-opacity hover:opacity-80"
                  >
                    Explore
                    <ArrowRight className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Sarva Shiksha Ratan Award Roll of Honour (2014–2025) */}
        <div className="surface-gradient-panel mt-6 rounded-2xl p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="icon-brand-gradient flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                <Award className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-[17px] font-bold text-[#0F1D42]">
                  Sarva Shiksha Ratan Award — Honorees (2014–2025)
                </h3>
                <p className="text-[13px] text-[#475569]">
                  {awardees.length} distinguished teachers, principals &amp; educationists honored by Sarva Siksha Sewa Samiti
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={PAGE_ROUTES.ratanAward}
                onClick={(e) => navigateTo(PAGE_ROUTES.ratanAward, e)}
                className="btn-primary-gradient inline-flex w-fit items-center gap-1.5 rounded-lg px-3.5 py-2 text-[13px] font-semibold"
              >
                Full Award Page
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => setShowAwardees((prev) => !prev)}
                aria-expanded={showAwardees}
                className="btn-secondary-gradient inline-flex w-fit items-center gap-1.5 rounded-lg px-3.5 py-2 text-[13px] font-semibold"
              >
                {showAwardees ? (
                  <>
                    Hide Awardees List
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    View All {awardees.length} Awardees
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </div>

          {showAwardees && (
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {awardees.map((awardee, idx) => (
                <div
                  key={`${awardee.year}-${awardee.name}`}
                  className="chip-gradient rounded-xl px-4 py-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-[#8F141C] uppercase">
                      #{idx + 1} · {awardee.year}
                    </span>
                  </div>
                  <p className="mt-1 text-[14px] font-bold text-[#0F1D42]">{awardee.name}</p>
                  <p className="mt-0.5 text-[12px] leading-snug text-[#475569]">{awardee.affiliation}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
