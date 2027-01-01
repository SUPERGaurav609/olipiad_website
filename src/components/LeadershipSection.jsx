import React, { useEffect, useState } from "react";
import { ChevronDown, ChevronUp, Quote, Users } from "lucide-react";
import { COMMITTEE_MEMBERS, EXECUTIVE_LEADERSHIP } from "../data/samitiData";
import { useSiteContent } from "../context/SiteContentContext";

const DEFAULT_FOUNDER_PARAGRAPHS = [
  "Education is the basis for economic and social advancement, critical thinking, culture, self-confidence, understanding and empathy. Yet vulnerable children may face poverty, discrimination, disability, natural disaster and other circumstances that place education out of reach.",
  "Sarva Siksha Sewa Samiti works to advance the education of vulnerable and economically disadvantaged children. Through its talent search examination, deserving students are identified and efforts are made to help them continue their studies.",
];

function getAvatarImageClass(person, imgClassName) {
  if (imgClassName) return imgClassName;
  const url = (person?.photoUrl || "").toLowerCase();
  if (url.includes("javed-ashraf.webp")) {
    return "object-cover object-[50%_16%] scale-[1.26]";
  }
  if (url.endsWith(".webp")) {
    return "object-cover object-center scale-[1.06]";
  }
  return "object-cover object-[50%_18%]";
}

function ProfileAvatar({ person, className, imgClassName = "" }) {
  const [imageFailed, setImageFailed] = useState(false);
  useEffect(() => setImageFailed(false), [person.photoUrl]);
  const initials = person.initials || (person.name || "?")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
  const computedImgClass = getAvatarImageClass(person, imgClassName);

  return (
    <div className={`relative flex shrink-0 items-center justify-center overflow-hidden bg-white text-center font-extrabold ${className}`}>
      {person.photoUrl && !imageFailed ? (
        <img
          src={person.photoUrl}
          alt={`${person.name} portrait`}
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className={`absolute inset-0 h-full w-full ${computedImgClass}`}
        />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
}

export function LeadershipSection() {
  const { content } = useSiteContent();
  const [showAllCommittee, setShowAllCommittee] = useState(false);

  const leadership = content.leadership || {};
  const executive = leadership.executive || EXECUTIVE_LEADERSHIP;
  const committee = leadership.committee || COMMITTEE_MEMBERS;
  const rawFounder = executive.find((m) => m.featured);
  const founder = rawFounder
    ? {
      ...rawFounder,
      name: (rawFounder.name || "Mr. Shahid Alam").replace(/^Shri\s+/i, "Mr. "),
      role: rawFounder.role === "Founder & Manager" ? "Founder / Manager" : rawFounder.role || "Founder / Manager",
      photoUrl: `${!rawFounder.photoUrl || rawFounder.photoUrl === "/images/founder-shahid.png" ? "/images/members/shahid-alam.png" : rawFounder.photoUrl}?v=2`,
      headline: rawFounder.headline || "Education Is A Human Right.",
    }
    : null;
  const founderParagraphs =
    founder?.bio && founder.bio.includes("\n")
      ? founder.bio.split(/\n\s*\n/).filter(Boolean)
      : DEFAULT_FOUNDER_PARAGRAPHS;
  const boardMembers = executive.filter((m) => !m.featured);

  return (
    <section id="leadership" className="section-soft-gradient border-t border-[#93C5FD]/45 py-9 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl">
          <span className="eyebrow-gradient-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[12px] font-bold tracking-[0.06em] uppercase">
            {leadership.eyebrow || "Founder & Leadership"}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            {leadership.title || "Guided by Educators, Organizers & Community Stewards"}
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed text-[#334155]">
            {leadership.description || "Every scholarship, learning centre, and Olympiad examination is led transparently by our dedicated executive board and district committee members."}
          </p>
        </div>

        {/* Founder Message Spotlight Card (Split Portrait + Message Layout) */}
        {founder && (
          <div
            id="founder"
            className="editorial-card mt-6 grid grid-cols-1 overflow-hidden rounded-3xl lg:grid-cols-12"
          >
            {/* Left Portrait Column */}
            <div className="flex flex-col items-center justify-center border-b border-[#93C5FD]/45 bg-gradient-to-br from-[#DBEAFE]/90 via-[#EDE9FE]/85 to-[#FEE2E2]/90 p-8 text-center sm:p-10 lg:col-span-5 lg:border-b-0 lg:border-r">
              <div className="rounded-full bg-gradient-to-tr from-[#1D4ED8] via-[#4F46E5] to-[#8F141C] p-1 shadow-md">
                <ProfileAvatar
                  person={founder}
                  className="h-44 w-44 rounded-full border-4 border-white !bg-gradient-to-b !from-[#DBEAFE] !via-[#EFF6FF] !to-[#FCE7F3] text-3xl text-[#1D4ED8] sm:h-48 sm:w-48"
                  imgClassName="object-contain object-bottom scale-[1.03]"
                />
              </div>
              <div className="mt-6 w-full max-w-[240px] border-t border-[#93C5FD]/55 pt-4">
                <h3 className="text-[18px] font-bold text-[#0F1D42]">{founder.name}</h3>
                <p className="mt-0.5 text-[13.5px] font-semibold text-[#1D4ED8]">{founder.role}</p>
              </div>
            </div>

            {/* Right Founder Message Column */}
            <div className="flex flex-col justify-center bg-gradient-to-br from-[#EFF6FF]/70 via-white/80 to-[#FEF2F2]/75 p-7 sm:p-10 lg:col-span-7">
              <span className="text-brand-gradient text-[11.5px] font-extrabold tracking-[0.12em] uppercase">
                Founder Message
              </span>
              <Quote
                className="mt-3 h-8 w-8 fill-[#DBEAFE] text-[#BFDBFE]"
                aria-hidden="true"
              />
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-extrabold leading-tight tracking-tight text-[#0F1D42] sm:text-3xl">
                {founder.headline}
              </h3>

              <div className="mt-4 space-y-3.5 text-[15px] leading-[1.7] text-[#334155]">
                {founderParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#93C5FD]/40 pt-5">
                <div>
                  <p className="text-[15px] font-bold text-[#0F1D42]">{founder.name}</p>
                  <p className="text-[13px] font-semibold text-[#1D4ED8]">{founder.role}</p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-[11px] font-bold tracking-[0.06em] text-[#64748B] uppercase">
                    Serving Since {leadership.foundedYear || "2014"}
                  </p>
                  <p className="text-[13px] font-semibold text-[#0F1D42]">
                    {leadership.location || "Balrampur, U.P."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Executive Board Portrait Cards */}
        <div id="members" className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {boardMembers.map((member) => (
            <article key={member.name} className="editorial-card rounded-2xl p-6">
              <div className="flex items-center gap-4">
                <div className="shrink-0 rounded-full bg-gradient-to-tr from-[#1D4ED8] via-[#4F46E5] to-[#8F141C] p-[2px] shadow-xs">
                  <ProfileAvatar
                    person={member}
                    className="h-16 w-16 rounded-full border-2 border-white text-[16px] text-[#1D4ED8]"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-[17px] font-bold text-[#0F1D42]">{member.name}</h3>
                  <p className="mt-0.5 text-[13px] font-bold text-[#1D4ED8]">{member.role}</p>
                  <p className="text-[12px] font-medium text-[#475569]">{member.department}</p>
                </div>
              </div>
              <p className="mt-4 border-t border-[#93C5FD]/40 pt-3.5 text-[14px] leading-relaxed text-[#334155]">
                {member.bio}
              </p>
            </article>
          ))}
        </div>

        {/* Executive & Organizing Committee Directory */}
        <div className="surface-gradient-panel mt-6 rounded-2xl p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="icon-brand-gradient flex h-10 w-10 items-center justify-center rounded-xl">
                <Users className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-[17px] font-bold text-[#0F1D42]">
                  Executive &amp; Organizing Committee
                </h3>
                <p className="text-[13px] text-[#475569]">
                  {committee.length} dedicated advisors, legal counselors &amp; regional coordinators
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowAllCommittee((prev) => !prev)}
              aria-expanded={showAllCommittee}
              className="btn-secondary-gradient inline-flex w-fit items-center gap-1.5 rounded-xl px-4 py-2 text-[13px] font-semibold"
            >
              {showAllCommittee ? (
                <>
                  Hide Full Committee
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                </>
              ) : (
                <>
                  View All Committee Members
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {(showAllCommittee ? committee : committee.slice(0, 8)).map(
              (member) => (
                <div
                  key={member.name}
                  className="chip-gradient rounded-xl px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="shrink-0 rounded-full bg-gradient-to-tr from-[#1D4ED8] via-[#4F46E5] to-[#8F141C] p-[1.5px] shadow-2xs">
                      <ProfileAvatar
                        person={member}
                        className="h-11 w-11 rounded-full border-[1.5px] border-white text-xs text-[#1D4ED8]"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-[14px] font-bold text-[#0F1D42]">{member.name}</p>
                      <p className="mt-0.5 truncate text-[12px] font-medium text-[#475569]">{member.role}</p>
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
