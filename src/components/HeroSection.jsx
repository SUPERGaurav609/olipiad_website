import React from "react";
import { ArrowRight, Award, BookOpen, MapPin, ShieldCheck } from "lucide-react";
import { SmartImage } from "./SmartImage";
import { useSiteContent } from "../context/SiteContentContext";
import { ORG_INFO } from "../data/samitiData";

export function HeroSection() {
  const { content } = useSiteContent();
  const hero = content.hero;
  const org = content.settings?.orgInfo || ORG_INFO;
  const titleParts = hero.title.split("Fair Chance");

  return (
    <section
      id="home"
      className="hero-gradient-bg relative overflow-hidden py-7 sm:py-10 lg:py-11"
    >
      {/* Subtle architectural dot backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#94A3B8_1px,transparent_1px)] [background-size:28px_28px] opacity-25"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          {/* Left Column */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <h1 className="mt-0 text-[1.95rem] font-extrabold leading-[1.14] tracking-[-0.03em] text-[#0B173D] min-[400px]:text-[2.3rem] sm:text-[2.85rem] lg:text-[3.1rem] xl:text-[3.4rem]">
                {titleParts.length > 1 ? (
                  <>
                    {titleParts[0]}
                    <span className="text-brand-gradient">
                      Fair Chance
                    </span>
                    {titleParts.slice(1).join("Fair Chance")}
                  </>
                ) : (
                  hero.title
                )}
              </h1>

              {/* Concise mission paragraph */}
              <p className="mt-4 max-w-xl text-[16px] leading-[1.7] text-[#334155] sm:text-[17px]">
                {hero.description}
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <a
                  href="#our-work"
                  className="btn-brand-gradient inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-[13.5px] font-semibold shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 sm:w-auto sm:px-5 sm:py-2 sm:text-[13.5px]"
                >
                  {hero.primaryLabel || "Explore Our Work"}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href="#student-corner"
                  className="btn-secondary-gradient inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-[13.5px] font-semibold shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 sm:w-auto sm:px-5 sm:py-2 sm:text-[13.5px]"
                >
                  {hero.secondaryLabel || "View Results 2026"}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Micro trust row */}
              <div className="mt-5 flex flex-wrap items-center gap-2 text-[13px] font-semibold text-[#334155]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                <span>
                  Registered NGO · {org.location} · Founded {org.foundedYear}
                </span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div className="editorial-card flex min-w-0 items-center gap-3.5 rounded-2xl p-4">
                <div className="icon-brand-gradient flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-[15px] font-extrabold leading-tight text-[#0F1D42] tabular-nums">
                    30,000+ Students Impacted
                  </p>
                  <p className="mt-1 text-[13px] font-medium text-[#475569]">
                    7,373 in UP Talent Olympiad 2025
                  </p>
                </div>
              </div>
              <div className="editorial-card flex min-w-0 items-center gap-3.5 rounded-2xl p-4">
                <div className="icon-brand-gradient flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-[15px] font-extrabold leading-tight text-[#0F1D42] tabular-nums">
                    22 Centres · 150+ Schools
                  </p>
                  <p className="mt-1 text-[13px] font-medium text-[#475569]">
                    11 Districts Across U.P.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Photo stretched to match left column height + balanced full-width highlights */}
          <div className="relative flex flex-col lg:col-span-6">
            <div className="relative mx-auto flex h-full w-full max-w-xl flex-col lg:max-w-none">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#1D4ED8]/18 via-transparent to-[#8F141C]/18 blur-xl"
              />
              <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden rounded-2xl border border-[#93C5FD]/60 bg-gradient-to-br from-[#DBEAFE] to-[#FEE2E2] shadow-[0_24px_60px_-20px_rgba(15,29,66,0.28)] lg:aspect-auto lg:min-h-[340px]">
                <SmartImage
                  src={hero.imageUrl || "/images/hero-samiti.webp"}
                  alt="Every Child Deserves Education - Sarva Siksha Sewa Samiti"
                  className="h-full w-full"
                  fallbackTitle="Balrampur Classroom & Learning Centres"
                  fallbackSubtitle="Empowering students from basic literacy to UP Talent Olympiad excellence"
                />
              </div>

              <div className="relative mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <span className="chip-gradient inline-flex items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-center text-[13px] font-semibold shadow-xs">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-[#9B1C23]" aria-hidden="true" />
                  Uttar Pradesh Talent Hunt
                </span>
                <span className="chip-gradient inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-center text-[13px] font-semibold shadow-xs">
                  <MapPin className="h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                  Balrampur, U.P.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
