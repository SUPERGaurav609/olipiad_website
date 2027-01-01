import React from "react";
import { ArrowRight, Compass, Eye, GraduationCap, MapPin, Target } from "lucide-react";
import { useSiteContent } from "../context/SiteContentContext";
import { navigateTo, PAGE_ROUTES } from "../lib/router";
import { DEFAULT_SITE_CONTENT } from "../data/defaultSiteContent";

const STAT_ICONS = { Compass, GraduationCap, MapPin };

export function AboutSection() {
  const { content } = useSiteContent();
  const mission = content.mission;
  const stats = [...(mission.stats || [])].sort((a, b) => a.order - b.order);
  const visionText = mission.vision ?? DEFAULT_SITE_CONTENT.mission.vision;
  const missionText = mission.missionStatement ?? DEFAULT_SITE_CONTENT.mission.missionStatement;

  return (
    <section id="about" className="section-soft-gradient border-t border-[#93C5FD]/45 py-9 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          {/* Left editorial narrative */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <span className="eyebrow-gradient-pill inline-flex w-fit items-center gap-2 rounded-full px-3.5 py-1 text-[12px] font-bold tracking-[0.06em] uppercase">
              {mission.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              {mission.title}
            </h2>
            <p className="mt-4 text-[16px] leading-[1.75] text-[#334155]">
              {mission.intro}
            </p>
            <p className="mt-3.5 text-[16px] leading-[1.75] text-[#334155]">
              {mission.story}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={PAGE_ROUTES.about}
                onClick={(e) => navigateTo(PAGE_ROUTES.about, e)}
                className="btn-brand-gradient inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-[13.5px] font-semibold shadow-xs"
              >
                Full About Us Page
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right minimal metric grid stretched to eliminate bottom slack */}
          <div className="grid h-full grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6 lg:auto-rows-fr">
            {stats.map((item, index) => {
              const Icon = STAT_ICONS[item.icon] || Compass;
              return (
                <div
                  key={item.label}
                  className={`editorial-card flex flex-col justify-between rounded-2xl p-6 ${stats.length % 2 === 1 && index === stats.length - 1 ? "sm:col-span-2" : ""
                    }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className="icon-brand-gradient flex h-11 w-11 shrink-0 items-center justify-center rounded-xl">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-brand-gradient text-3xl font-extrabold tracking-tight tabular-nums">
                        {item.value}
                      </p>
                      <p className="mt-0.5 text-[14.5px] font-bold text-[#0F1D42]">{item.label}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-[14px] leading-relaxed text-[#475569]">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Vision & Mission Cards from sarvasikshasewasamiti.com */}
        {(visionText || missionText) && (
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {visionText && (
              <div className="editorial-card rounded-2xl p-6">
                <div className="flex items-center gap-3">
                  <div className="icon-brand-gradient flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                    <Eye className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-[17px] font-bold text-[#0F1D42]">Our Vision</h3>
                </div>
                <p className="mt-3.5 text-[14.5px] leading-[1.7] text-[#334155]">
                  {visionText}
                </p>
              </div>
            )}
            {missionText && (
              <div className="editorial-card rounded-2xl p-6">
                <div className="flex items-center gap-3">
                  <div className="icon-brand-gradient flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-[17px] font-bold text-[#0F1D42]">Our Mission</h3>
                </div>
                <p className="mt-3.5 text-[14.5px] leading-[1.7] text-[#334155]">
                  {missionText}
                </p>
              </div>
            )}
          </div>
        )}

        {/* District Footprint */}
        <div className="surface-gradient-panel mt-5 rounded-2xl p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[12.5px] font-bold tracking-[0.06em] text-[#0F1D42] uppercase">
              Active Footprint Across Uttar Pradesh
            </p>
            <span className="btn-brand-gradient rounded-full px-3 py-0.5 text-[12px] font-bold text-white shadow-2xs">
              {(mission.districts || []).length || 11} Districts
            </span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {(mission.districts || []).map((district) => (
              <span
                key={district}
                className="chip-gradient inline-flex items-center rounded-lg px-3 py-1.5 text-[13px] font-semibold"
              >
                {district}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
