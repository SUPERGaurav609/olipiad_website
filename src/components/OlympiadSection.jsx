import React from "react";
import { ArrowRight, Award, CheckCircle2, Sparkles } from "lucide-react";
import { useSiteContent } from "../context/SiteContentContext";
import { navigateTo, PAGE_ROUTES } from "../lib/router";

const EXAM_HIGHLIGHTS = [
  "Classes 5 to 12",
  "Hindi & English Medium",
  "Deadline: 22 Oct 2026",
  "Exam: 22 Nov 2026",
  "UP Board · CBSE · ICSE",
];

export function OlympiadSection() {
  const { content } = useSiteContent();
  const olympiad = content.olympiad;
  const formPdfUrl = olympiad.formPdfUrl || "/uploads/UP_Talent_Olympiad_Form_2026.pdf";

  return (
    <section id="olympiad" className="section-soft-gradient border-t border-[#93C5FD]/45 py-9 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Olympiad overview */}
          <div className="lg:col-span-5">
            <span className="eyebrow-gradient-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[12px] font-bold tracking-[0.06em] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#8F141C]" aria-hidden="true" />
              {olympiad.eyebrow || "Uttar Pradesh Talent Hunt"}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              {olympiad.title || "UP Talent Olympiad"}
            </h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-[#334155]">
              {olympiad.intro}
            </p>

            {/* Quick Format Chips */}
            <div className="mt-5 flex flex-wrap gap-2">
              {EXAM_HIGHLIGHTS.map((badge) => (
                <span
                  key={badge}
                  className="chip-gradient inline-flex items-center rounded-lg px-3 py-1.5 text-[12.5px] font-semibold"
                >
                  {badge}
                </span>
              ))}
            </div>

            {/* Rewards list */}
            <div className="surface-gradient-panel mt-6 rounded-2xl p-5">
              <div className="flex items-center gap-2 border-b border-[#C99B3B]/40 pb-3">
                <Award className="h-5 w-5 text-[#C99B3B]" aria-hidden="true" />
                <h3 className="font-sans text-[13px] font-bold tracking-[0.06em] text-[#0F1D42] uppercase">
                  Merit Awards &amp; Recognition
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5">
                {(olympiad.rewards || []).map((reward) => (
                  <li key={reward} className="flex items-start gap-2.5 text-[14.5px] text-[#1E293B]">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]"
                      aria-hidden="true"
                    />
                    <span>{reward}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href="#student-corner"
                className="btn-brand-gradient inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-[13.5px] font-semibold shadow-xs"
              >
                {olympiad.primaryLabel || "Result & Answer Key"}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={formPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-gradient inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-[13.5px] font-semibold"
              >
                {olympiad.secondaryLabel || "Download Form 2026 (PDF)"}
              </a>
              <a
                href={PAGE_ROUTES.olympiad}
                onClick={(e) => navigateTo(PAGE_ROUTES.olympiad, e)}
                className="btn-secondary-gradient inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-[13.5px] font-semibold"
              >
                Full Olympiad Page
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right 4-Tier Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {(olympiad.tiers || []).map((tier, idx) => (
              <div key={tier.classes} className="editorial-card rounded-2xl p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="chip-gradient rounded-md px-2.5 py-1 text-[11.5px] font-bold text-[#1D4ED8]">
                    {tier.group}
                  </span>
                  <span className="text-brand-gradient text-[13px] font-extrabold tabular-nums">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="mt-4 text-[20px] font-extrabold text-[#0F1D42]">{tier.classes}</h3>
                <p className="mt-2 text-[14px] font-medium leading-relaxed text-[#1E293B]">
                  {tier.focus}
                </p>
                <p className="mt-4 border-t border-[#93C5FD]/40 pt-3 text-[13px] text-[#475569]">
                  {tier.eligibility}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
