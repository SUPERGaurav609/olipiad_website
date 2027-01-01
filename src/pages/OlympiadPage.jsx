import React from "react";
import { ArrowRight, Award, Calendar, CheckCircle2, FileDown, HelpCircle, Sparkles, Trophy } from "lucide-react";
import { useSiteContent } from "../context/SiteContentContext";
import { navigateTo } from "../lib/router";
import { SmartImage } from "../components/SmartImage";

const OBJECTIVES = [
  { title: "Identify Hidden Talent", detail: "Identify and nurture hidden talent among students across Uttar Pradesh." },
  { title: "Build Confidence", detail: "Build confidence and develop a healthy competitive spirit." },
  { title: "Encourage Education", detail: "Encourage greater interest, curiosity and participation in education." },
  { title: "Equal Opportunities", detail: "Provide equal opportunities to students from rural and urban areas." },
  { title: "Future Preparation", detail: "Prepare students for future competitive examinations and challenges." },
  { title: "Recognize Excellence", detail: "Recognize and reward outstanding performers for their achievements." },
];

const PATTERN_POINTS = [
  "Conceptual Understanding",
  "Application-Based Questions",
  "Logical Reasoning",
  "Analytical Thinking",
  "Competency-Based Questions (UP Board · CBSE · ICSE Integrated)",
];

const QUICK_FAQS = [
  { q: "Who can participate?", a: "Students of Classes 5 to 12 across UP Board, CBSE & ICSE" },
  { q: "Exam Date", a: "22 November 2026" },
  { q: "Application Deadline", a: "22 October 2026" },
  { q: "Exam Medium", a: "Hindi & English Medium" },
  { q: "Top Prize", a: "Electric Bike for the Uttar Pradesh State Topper" },
  { q: "Class Topper Prize", a: "Bicycle for First-Rank student of each Class (5th to 12th)" },
];

export function OlympiadPage() {
  const { content } = useSiteContent();
  const olympiad = content.olympiad || {};
  const tiers = olympiad.tiers || [];
  const formPdfUrl = olympiad.formPdfUrl || "/uploads/UP_Talent_Olympiad_Form_2026.pdf";

  return (
    <>
      <section className="hero-gradient-bg border-b border-[#93C5FD]/45 py-8 sm:py-11">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="eyebrow-gradient-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[12px] font-bold uppercase tracking-[0.06em]">
                <Sparkles className="h-3.5 w-3.5 text-[#8F141C]" />
                {olympiad.eyebrow || "State-Level Educational Initiative"}
              </span>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#0B173D] sm:text-5xl">
                Uttar Pradesh Talent <span className="text-brand-gradient">Olympiad 2026</span>
              </h1>
              <p className="mt-4 text-[16px] leading-[1.7] text-[#334155]">
                A State-Level Educational Initiative to Identify, Encourage &amp; Empower Talent.
                Organized by Sarva Siksha Sewa Samiti, Uttar Pradesh for Classes 5th to 12th in
                Hindi &amp; English medium.
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <span className="chip-gradient inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[13px] font-semibold">
                  <Calendar className="h-4 w-4 text-[#1D4ED8]" />
                  Application Deadline: 22 October 2026
                </span>
                <span className="chip-gradient inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[13px] font-semibold">
                  <Calendar className="h-4 w-4 text-[#8F141C]" />
                  Examination Date: 22 November 2026
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={formPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand-gradient inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-[13.5px] font-semibold"
                >
                  <FileDown className="h-4 w-4" />
                  Download UP Olympiad Form 2026
                </a>
                <a
                  href="/#student-corner"
                  onClick={(e) => navigateTo("/#student-corner", e)}
                  className="btn-secondary-gradient inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-[13.5px] font-semibold"
                >
                  Check Result &amp; Answer Key
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#93C5FD]/60 bg-white shadow-xl">
                <div className="aspect-[4/3] w-full">
                  <SmartImage
                    src="/images/gallery-olympiad.jpeg"
                    alt="Uttar Pradesh Talent Olympiad 2026 Awards and Rankers"
                    className="h-full w-full"
                    fallbackTitle="UP Talent Olympiad 2026"
                    fallbackSubtitle="Electric Bike for State Topper · Cycle for Class Toppers"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journey Stats & Exciting Awards */}
      <section className="section-gradient-alt py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="editorial-card rounded-2xl p-6">
              <span className="chip-gradient rounded-full px-3 py-0.5 text-xs font-bold text-[#1D4ED8]">
                UP State Topper
              </span>
              <h2 className="mt-3 text-2xl font-extrabold">Electric Bike</h2>
              <p className="mt-2 text-[14px] text-[#334155]">
                Grand award for the student securing the highest position at the state level across Uttar Pradesh.
              </p>
            </div>
            <div className="editorial-card rounded-2xl p-6">
              <span className="chip-gradient rounded-full px-3 py-0.5 text-xs font-bold text-[#8F141C]">
                Class Toppers (5th–12th)
              </span>
              <h2 className="mt-3 text-2xl font-extrabold">Bicycle</h2>
              <p className="mt-2 text-[14px] text-[#334155]">
                For the First-Rank student of each participating class from Class 5 to Class 12.
              </p>
            </div>
            <div className="editorial-card rounded-2xl p-6">
              <span className="chip-gradient rounded-full px-3 py-0.5 text-xs font-bold text-[#0F1D42]">
                Growing Since 2014
              </span>
              <h2 className="mt-3 text-2xl font-extrabold">7,373 Students · 130 Schools</h2>
              <p className="mt-2 text-[14px] text-[#334155]">
                7,373 students and 130 schools participated in 2025, plus Certificates, Medals, Mementos &amp; School Bags.
              </p>
            </div>
          </div>

          {/* 6 Key Objectives */}
          <div className="mt-8">
            <h2 className="text-2xl font-extrabold sm:text-3xl">Key Objectives — What We Aim To Achieve</h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {OBJECTIVES.map((obj, idx) => (
                <div key={obj.title} className="surface-gradient-panel rounded-2xl p-5">
                  <span className="text-brand-gradient text-xs font-extrabold uppercase">0{idx + 1}</span>
                  <h3 className="mt-1.5 text-[16.5px] font-bold text-[#0F1D42]">{obj.title}</h3>
                  <p className="mt-1.5 text-[13.5px] text-[#334155]">{obj.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pattern, Class Tiers & Quick FAQ */}
      <section className="section-soft-gradient border-t border-[#93C5FD]/45 py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="eyebrow-gradient-pill inline-flex items-center rounded-full px-3.5 py-1 text-[12px] font-bold uppercase tracking-[0.06em]">
              Exam Structure &amp; Wings
            </span>
            <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
              Examination Pattern, Syllabus &amp; Class Wings
            </h2>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col gap-5 lg:col-span-5">
              <div className="surface-gradient-panel rounded-2xl p-6">
                <div className="flex items-center gap-2 border-b border-[#93C5FD]/40 pb-3">
                  <Trophy className="h-5 w-5 text-[#C99B3B]" />
                  <h3 className="text-[16px] font-bold text-[#0F1D42]">Examination Pattern</h3>
                </div>
                <p className="mt-3 text-[13.5px] text-[#334155]">
                  Designed to test understanding &amp; thinking across UP Board, CBSE &amp; ICSE:
                </p>
                <ul className="mt-3 space-y-2">
                  {PATTERN_POINTS.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-[13.5px] text-[#1E293B]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="surface-gradient-panel flex flex-1 flex-col justify-between rounded-2xl p-6">
                <div>
                  <div className="flex items-center gap-2 border-b border-[#93C5FD]/40 pb-3">
                    <Award className="h-5 w-5 text-[#8F141C]" />
                    <h3 className="text-[16px] font-bold text-[#0F1D42]">Class-wise Syllabus</h3>
                  </div>
                  <p className="mt-3 text-[14px] leading-relaxed text-[#334155]">
                    Detailed class-wise syllabus for Classes 5–12 will be announced soon. Our aim is
                    not only to conduct an examination but also to develop knowledge, confidence,
                    discipline and competitive spirit among students.
                  </p>
                </div>
                <p className="mt-4 border-t border-[#93C5FD]/40 pt-3 text-[12.5px] font-semibold text-[#1D4ED8]">
                  Integrated UP Board · CBSE · ICSE · Hindi &amp; English Medium
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7 lg:auto-rows-fr">
              {tiers.map((tier, idx) => (
                <div key={tier.classes} className="editorial-card flex flex-col justify-between rounded-2xl p-5">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="chip-gradient rounded-md px-2.5 py-0.5 text-[11.5px] font-bold text-[#1D4ED8]">
                        {tier.group}
                      </span>
                      <span className="text-brand-gradient text-xs font-extrabold">0{idx + 1}</span>
                    </div>
                    <h3 className="mt-3 text-[18px] font-extrabold text-[#0F1D42]">{tier.classes}</h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#334155]">{tier.focus}</p>
                  </div>
                  <p className="mt-3 border-t border-[#93C5FD]/40 pt-2.5 text-[12.5px] text-[#475569]">
                    {tier.eligibility}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Balanced 3x2 Quick FAQ Grid */}
          <div className="mt-8">
            <h3 className="text-[17px] font-bold text-[#0F1D42]">Quick Olympiad Facts &amp; FAQ</h3>
            <div className="mt-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {QUICK_FAQS.map((faq) => (
                <div key={faq.q} className="surface-gradient-panel rounded-xl p-4">
                  <p className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-[#1D4ED8] uppercase">
                    <HelpCircle className="h-3.5 w-3.5 shrink-0" /> {faq.q}
                  </p>
                  <p className="mt-1.5 text-[13.5px] font-semibold text-[#0F1D42]">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
