import React, { useMemo, useState } from "react";
import { Award, Search } from "lucide-react";
import { useSiteContent } from "../context/SiteContentContext";
import { RATAN_AWARDEES } from "../data/samitiData";
import { navigateTo } from "../lib/router";

export function RatanAwardPage() {
  const { content } = useSiteContent();
  const awardees = Array.isArray(content.ratanAwardees) && content.ratanAwardees.length
    ? content.ratanAwardees
    : RATAN_AWARDEES;
  const [query, setQuery] = useState("");
  const [yearFilter, setYearFilter] = useState("all");

  const years = useMemo(
    () => ["all", ...Array.from(new Set(awardees.map((a) => a.year)))],
    [awardees]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return awardees.filter((item) => {
      if (yearFilter !== "all" && item.year !== yearFilter) return false;
      if (!q) return true;
      return `${item.name} ${item.affiliation} ${item.year}`.toLowerCase().includes(q);
    });
  }, [awardees, query, yearFilter]);

  return (
    <>
      <section className="hero-gradient-bg border-b border-[#93C5FD]/45 py-8 sm:py-11">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="eyebrow-gradient-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[12px] font-bold uppercase tracking-[0.06em]">
              <Award className="h-3.5 w-3.5 text-[#8F141C]" />
              Honouring Excellence in Education
            </span>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#0B173D] sm:text-5xl">
              Sarva Shiksha <span className="text-brand-gradient">Ratan Award</span>
            </h1>
            <p className="mt-4 text-[16px] leading-[1.7] text-[#334155]">
              Sarva Shiksha Ratna is an honour presented by Sarva Siksha Sewa Samiti to recognise
              distinguished educators, educationists and individuals for their valuable contribution
              to education, society and the development of students.
            </p>
          </div>
        </div>
      </section>

      <section className="section-gradient-alt py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="surface-gradient-panel rounded-2xl p-6 sm:p-7">
            <div className="flex flex-col justify-between gap-4 border-b border-[#93C5FD]/40 pb-5 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-2xl font-extrabold sm:text-3xl">
                  Celebrating Those Who Shape Futures
                </h2>
                <p className="mt-1 text-[14.5px] text-[#475569]">
                  Official Roll of Honour ({filtered.length} of {awardees.length} recipients, 2014–2025)
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <label className="relative block">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search name or school..."
                    className="rounded-xl border border-[#CBD5E1] bg-white py-2 pl-9 pr-3 text-[13.5px] text-[#0F1D42] focus:border-[#1D4ED8] focus:outline-none"
                  />
                </label>
                <select
                  aria-label="Filter by year"
                  value={yearFilter}
                  onChange={(e) => setYearFilter(e.target.value)}
                  className="rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-[13.5px] font-semibold text-[#0F1D42] focus:border-[#1D4ED8] focus:outline-none"
                >
                  {years.map((y) => (
                    <option key={y} value={y}>
                      {y === "all" ? "All Years" : y}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left text-[14px]">
                <thead>
                  <tr className="border-b border-[#93C5FD]/50 text-[12px] font-bold uppercase tracking-wider text-[#0F1D42]">
                    <th className="py-3 pr-4">#</th>
                    <th className="py-3 pr-4">Name</th>
                    <th className="py-3 pr-4">Designation / Affiliation</th>
                    <th className="py-3 text-right">Year</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#CBD5E1]/60">
                  {filtered.map((item, idx) => (
                    <tr key={`${item.year}-${item.name}`}>
                      <td className="py-3.5 pr-4 font-bold text-[#64748B] tabular-nums">{idx + 1}</td>
                      <td className="py-3.5 pr-4 font-bold text-[#0F1D42]">{item.name}</td>
                      <td className="py-3.5 pr-4 text-[#334155]">{item.affiliation}</td>
                      <td className="py-3.5 text-right">
                        <span className="chip-gradient inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums">
                          {item.year}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 flex justify-end border-t border-[#93C5FD]/40 pt-5">
              <a
                href="/#contact"
                onClick={(e) => navigateTo("/#contact", e)}
                className="btn-brand-gradient inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-[13.5px] font-semibold"
              >
                Recommend an Educator
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
