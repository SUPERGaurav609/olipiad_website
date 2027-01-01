import React, { useState } from "react";
import {
  CheckCircle2,
  Clock,
  FileText,
  Info,
  MapPin,
  Search,
  ShieldAlert,
} from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { ORG_INFO } from "../data/samitiData";
import { useSiteContent } from "../context/SiteContentContext";

export function StudentCornerSection() {
  const { content } = useSiteContent();
  const studentCorner = content.studentCorner || {};
  const results = studentCorner.results || [];
  const answerKeys = studentCorner.answerKeys || [];
  const org = content.settings?.orgInfo || ORG_INFO;
  const [activeTab, setActiveTab] = useState("all");
  const [selectedNotice, setSelectedNotice] = useState(null);

  const showResults = activeTab === "all" || activeTab === "results";
  const showKeys = activeTab === "all" || activeTab === "keys";

  const handlePendingClick = (item) => {
    setSelectedNotice(item);
  };

  return (
    <section id="student-corner" className="section-gradient-alt border-t border-[#93C5FD]/45 py-9 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Tabs */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow-gradient-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[12px] font-bold tracking-[0.06em] uppercase">
              {studentCorner.eyebrow || "Student Corner · 2026 Cycle"}
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              {studentCorner.title || "Results 2026 & Official Answer Keys"}
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-[#334155]">
              {studentCorner.description || "Access district-wise UP Talent Olympiad 2026 results and class-wise answer keys. Documents pending official Exam Controller sign-off are clearly marked below rather than linked to placeholder files."}
            </p>
          </div>

          {/* Clean Tab Switcher */}
          <div
            role="tablist"
            aria-label="Filter student corner resources"
            className="surface-gradient-panel flex w-full flex-wrap rounded-xl p-1 sm:inline-flex sm:w-fit"
          >
            {[
              { id: "all", label: "All Resources" },
              { id: "results", label: "Results 2026" },
              { id: "keys", label: "Answer Keys" },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 rounded-lg px-3 py-2 text-center text-[12.5px] font-semibold transition-all sm:flex-none sm:px-4 sm:text-[13.5px] ${active
                    ? "btn-brand-gradient text-white shadow-xs"
                    : "text-[#334155] hover:bg-white/60 hover:text-[#0F1D42]"
                    }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Status Transparency Banner */}
        <div className="surface-gradient-panel mt-6 flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
            <p className="text-[14px] leading-relaxed text-[#1E293B]">
              <strong className="font-semibold text-[#0F1D42]">Publication Status:</strong>{" "}
              {studentCorner.publicationNotice || "Official PDF links activate automatically once verified by Exam Controller Mr. Om Prakash. Need urgent roll-number verification? Reach the helpline directly."}
            </p>
          </div>
          <a
            href={`https://wa.me/${org.whatsappNumber}?text=${encodeURIComponent(
              `Namaste ${org.name}, I would like to enquire about UP Talent Olympiad 2026 Result / Answer Key status.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary-gradient inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-[13px] font-semibold hover:border-[#15803D] hover:text-[#15803D]"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
            Exam Helpline
          </a>
        </div>

        {/* Results 2026 Group Cards */}
        {showResults && (
          <div className="mt-7">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[18px] font-bold text-[#0F1D42]">
                {studentCorner.resultsHeading || "Regional Result Groups (2026)"}
              </h3>
              <span className="text-[12.5px] font-semibold text-[#64748B] tabular-nums">{results.length} Groups</span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
              {results.map((group) => {
                const isPublished = group.status === "published" && group.pdfUrl;
                return (
                  <article
                    key={group.id}
                    className="editorial-card flex flex-col justify-between rounded-2xl p-6"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="chip-gradient inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11.5px] font-bold text-[#1D4ED8]">
                          {group.groupLabel}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] font-bold ${isPublished
                            ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                            : "border-[#FDE68A] bg-[#FEF9EC] text-[#9A6700]"
                            }`}
                        >
                          {isPublished ? (
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          {group.statusLabel}
                        </span>
                      </div>

                      <h4 className="mt-4 text-[20px] font-bold text-[#0F1D42]">{group.title}</h4>
                      {group.examCycle && (
                        <p className="mt-1 text-[12.5px] font-medium text-[#64748B]">{group.examCycle}</p>
                      )}

                      <p className="mt-2.5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#1D4ED8]">
                        <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {group.districts}
                      </p>

                      <p className="mt-3 text-[14.5px] leading-relaxed text-[#475569]">
                        {group.note}
                      </p>
                    </div>

                    {isPublished ? (
                      <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
                        <p className="text-[13.5px] font-semibold text-[#0F1D42]">Official Merit List PDF</p>
                        {group.expectedUpdate && (
                          <p className="mt-1 text-[12.5px] text-[#475569]">{group.expectedUpdate}</p>
                        )}
                        <a
                          href={group.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-2 rounded-xl bg-[#1D4ED8] px-4 py-2 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#1E40AF]"
                        >
                          <FileText className="h-4 w-4" aria-hidden="true" /> Download result
                        </a>
                      </div>
                    ) : (
                      <div className="mt-6 rounded-xl border border-dashed border-[#93C5FD]/80 bg-gradient-to-r from-[#EFF6FF]/85 via-white/75 to-[#FEF2F2]/85 p-4">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex items-center gap-2.5">
                            <div className="icon-brand-gradient flex h-9 w-9 shrink-0 items-center justify-center rounded-lg">
                              <FileText className="h-4 w-4" aria-hidden="true" />
                            </div>
                            <div>
                              <p className="text-[13.5px] font-semibold text-[#0F1D42]">Official Merit List PDF</p>
                              <p className="text-[12.5px] text-[#475569]">
                                {group.expectedUpdate || "Awaiting controller upload · No file published yet"}
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handlePendingClick(group)}
                            className="btn-secondary-gradient inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-[13px] font-semibold"
                          >
                            <Search className="h-3.5 w-3.5" aria-hidden="true" /> Check Status
                          </button>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* Answer Keys Class Cards */}
        {showKeys && (
          <div className="mt-8">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[18px] font-bold text-[#0F1D42]">
                {studentCorner.answerKeysHeading || "Class-Wise Answer Keys"}
              </h3>
              <span className="text-[12.5px] font-semibold text-[#64748B] tabular-nums">{answerKeys.length} Class Sets</span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {answerKeys.map((item) => {
                const isPublished = item.status === "published" && item.pdfUrl;
                return (
                  <article
                    key={item.id}
                    className="editorial-card flex flex-col justify-between rounded-2xl p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="chip-gradient rounded-md px-2.5 py-1 text-[11.5px] font-bold text-[#1D4ED8]">
                          {item.badge}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11.5px] font-semibold ${isPublished
                            ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                            : "border-[#FDE68A] bg-[#FEF9EC] text-[#9A6700]"
                            }`}
                        >
                          {isPublished ? (
                            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                          ) : (
                            <Clock className="h-3 w-3 text-[#C99B3B]" aria-hidden="true" />
                          )}
                          {isPublished ? "PDF Available" : "Pending PDF"}
                        </span>
                      </div>

                      <h4 className="mt-4 text-[17px] font-bold text-[#0F1D42]">{item.title}</h4>
                      <p className="mt-1 text-[12.5px] font-medium text-[#64748B]">
                        {item.subtitle}
                      </p>
                      <p className="mt-3 text-[14px] leading-relaxed text-[#475569]">
                        {item.note}
                      </p>
                    </div>

                    {/* Honest Pending State Button (no broken links) */}
                    <div className="mt-5 border-t border-[#93C5FD]/40 pt-4">
                      {isPublished ? (
                        <a
                          href={item.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-brand-gradient inline-flex w-full items-center justify-center gap-1.5 rounded-lg px-3.5 py-2 text-[13px] font-semibold text-white"
                        >
                          <FileText className="h-3.5 w-3.5" aria-hidden="true" /> {item.statusLabel || "Download Answer Key"}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handlePendingClick(item)}
                          className="btn-secondary-gradient inline-flex w-full items-center justify-center gap-1.5 rounded-lg border-dashed px-3.5 py-2 text-[13px] font-semibold"
                        >
                          <Clock className="h-3.5 w-3.5 text-[#C99B3B]" aria-hidden="true" />
                          {item.statusLabel}
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* Inline Status Modal/Drawer when a user clicks a pending PDF card */}
        {selectedNotice && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="pending-pdf-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1D42]/45 p-4 backdrop-blur-xs"
            onClick={() => setSelectedNotice(null)}
          >
            <div
              className="surface-gradient-panel w-full max-w-md rounded-2xl p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FEF9EC] text-[#9A6700]">
                  <ShieldAlert className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-[11px] font-bold tracking-wider text-[#9B1C23] uppercase">
                    Official Document Status
                  </span>
                  <h4 id="pending-pdf-title" className="mt-0.5 text-[18px] font-bold text-[#0F1D42]">
                    {selectedNotice.title}
                  </h4>
                </div>
              </div>

              <p className="mt-4 text-[14.5px] leading-relaxed text-[#475569]">
                This PDF has not been published yet by the Examination Cell. To prevent broken
                downloads or unverified answer sheets, the link stays disabled until official upload.
              </p>

              <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-[13.5px] text-[#334155]">
                <p>
                  <strong className="text-[#0F1D42]">Exam Helpline:</strong> {org.phone}
                </p>
                <p className="mt-1">
                  <strong className="text-[#0F1D42]">Email:</strong> {org.email}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedNotice(null)}
                  className="rounded-xl border border-[#CBD5E1] bg-white px-4 py-2 text-[13.5px] font-semibold text-[#334155] hover:bg-[#F8FAFC]"
                >
                  Close
                </button>
                <a
                  href={`https://wa.me/${org.whatsappNumber}?text=${encodeURIComponent(
                    `Namaste, please share an update regarding: ${selectedNotice.title} (${org.name}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1D4ED8] px-4 py-2 text-[13.5px] font-semibold text-white hover:bg-[#1E40AF]"
                >
                  <WhatsAppIcon className="h-4 w-4 text-white" />
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
