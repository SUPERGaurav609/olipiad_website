import React from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  Eye,
  GraduationCap,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import { useSiteContent } from "../context/SiteContentContext";
import { DISTRICTS_REACHED } from "../data/samitiData";
import { navigateTo } from "../lib/router";
import { SmartImage } from "../components/SmartImage";

const CORE_VALUES = [
  { label: "Justice", detail: "Equal opportunity" },
  { label: "Courage", detail: "Breaking barriers" },
  { label: "Compassion", detail: "Care in action" },
  { label: "Integrity", detail: "Honest service" },
  { label: "Freedom", detail: "Knowledge enables choice" },
];

const KEY_INITIATIVES = [
  {
    icon: GraduationCap,
    title: "Uttar Pradesh Talent Olympiad",
    badge: "Identify • Encourage • Empower",
    description:
      "One of the organization's flagship initiatives — an annual state-level educational program giving students from Classes 5 to 12 an opportunity to demonstrate their academic abilities and receive recognition, awards, scholarships and educational support.",
  },
  {
    icon: HeartHandshake,
    title: "Flying Uttar Pradesh – Celebrating Medical Talent",
    badge: "Medical Excellence",
    description:
      "Promising students pursuing medical education and achieving excellence are recognized and encouraged, celebrating young medical aspirants and inspiring students to pursue educational and career goals with dedication.",
  },
  {
    icon: Users,
    title: "Maha Shanti Sammelan – A Platform for Harmony",
    badge: "सर्व धर्म, सर्व समाज",
    description:
      "Respected religious leaders and representatives of different faiths are brought together to discuss social welfare, peace, brotherhood and societal development — working beyond religion, caste and community.",
  },
  {
    icon: BookOpen,
    title: "Shaheed Bhagat Singh Public Library",
    badge: "Est. 2019 · Parasa Palaideeh",
    description:
      "Established in 2019 at Parasa Palaideeh, Balrampur, the library provides students and young people access to books, knowledge and a positive learning environment, promoting reading and intellectual growth.",
  },
  {
    icon: Compass,
    title: "Supporting Children Through Education",
    badge: "130 Children Supported",
    description:
      "Educational assistance and support remain central commitments. So far, 130 children have been adopted or supported by Sarva Siksha Sewa Samiti — ensuring financial hardship never limits a child's dreams.",
  },
  {
    icon: Award,
    title: "Recognizing Students, Teachers & Educationists",
    badge: "1,000+ Honored · Sarva Shiksha Ratna",
    description:
      "More than 1,000 students have been honored and rewarded through educational initiatives, alongside dedicated teachers, principals and educationists honored with the Sarva Shiksha Ratna.",
  },
  {
    icon: ShieldCheck,
    title: "Standing With Society During COVID-19",
    badge: "Humanitarian Relief",
    description:
      "During the COVID-19 pandemic, volunteers stood with families facing difficult circumstances by providing ration and essential food supplies to hundreds of needy people during the lockdown.",
  },
];

const JOURNEY_STEPS = [
  {
    year: "2014",
    title: "The Journey Begins",
    detail: "Sarva Siksha Sewa Samiti begins its educational mission in Balrampur under the leadership of Mr. Shahid Alam.",
  },
  {
    year: "Year 1",
    title: "65 Talent Search Participants",
    detail: "The first-year talent search examination started with 65 participating students.",
  },
  {
    year: "2024–25",
    title: "22 Centres • 7,373 Students",
    detail: "Expanded to 22 centres, 130+ schools, and 7,373 students participating in the annual talent search.",
  },
  {
    year: "11+ Yrs",
    title: "30,000+ Students Impacted",
    detail: "More than 30,000 students impacted across 11 districts of Uttar Pradesh through education and service.",
  },
];

export function AboutUsPage() {
  const { content } = useSiteContent();
  const mission = content.mission || {};
  const districts = mission.districts || DISTRICTS_REACHED;

  return (
    <>
      {/* Hero Header */}
      <section className="hero-gradient-bg border-b border-[#93C5FD]/45 py-8 sm:py-11">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="eyebrow-gradient-pill inline-flex items-center rounded-full px-3.5 py-1 text-[12px] font-bold tracking-[0.06em] uppercase">
                About Sarva Siksha Sewa Samiti
              </span>
              <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#0B173D] sm:text-5xl">
                A Journey of Education, Service &amp; Social Empowerment{" "}
                <span className="text-brand-gradient">Since 2014</span>
              </h1>
              <p className="mt-4 text-[16px] leading-[1.75] text-[#334155]">
                Sarva Siksha Sewa Samiti is a non-profit educational and social welfare organization
                founded in 2014 by Mr. Shahid Alam in Balrampur, Uttar Pradesh, with a vision to
                promote education, talent development, social awareness and public welfare.
              </p>
              <p className="mt-3 text-[16px] leading-[1.75] text-[#334155]">
                Today, the Samiti is actively working across 11 districts of Uttar Pradesh,
                connecting students, teachers, educational institutions, social workers and
                responsible citizens through grassroots educational and welfare initiatives.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {CORE_VALUES.map((item) => (
                  <span key={item.label} className="chip-gradient rounded-lg px-3 py-1.5 text-[12.5px] font-semibold">
                    <strong className="text-[#1D4ED8]">{item.label}</strong> — {item.detail}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#93C5FD]/60 bg-white shadow-xl">
                <div className="aspect-[4/3] w-full">
                  <SmartImage
                    src="/images/about-dreams.jpeg"
                    alt="Empowering Dreams - Sarva Siksha Sewa Samiti"
                    className="h-full w-full"
                    fallbackTitle="Sarva Siksha Sewa Samiti"
                    fallbackSubtitle="Balrampur · Uttar Pradesh"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Metrics & Vision/Mission */}
      <section className="section-gradient-alt py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="eyebrow-gradient-pill inline-flex rounded-full px-3.5 py-1 text-[12px] font-bold uppercase tracking-[0.06em]">
              Our Impact Since 2014
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              From 65 Students To A Growing Movement
            </h2>
            <p className="mt-2 text-[15.5px] text-[#334155]">
              “These numbers are more than statistics — they represent thousands of dreams,
              opportunities and lives touched through education and service.”
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { value: "30,000+", label: "Students Participated" },
              { value: "1,000+", label: "Students Honored" },
              { value: "130", label: "Children Supported" },
              { value: "11", label: "Districts Covered" },
            ].map((stat) => (
              <div key={stat.label} className="editorial-card rounded-2xl p-6 text-center">
                <p className="text-brand-gradient text-3xl font-extrabold tabular-nums">{stat.value}</p>
                <p className="mt-1.5 text-[14.5px] font-bold text-[#0F1D42]">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Journey Timeline Cards */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_STEPS.map((step) => (
              <div key={step.year} className="surface-gradient-panel rounded-2xl p-5">
                <span className="btn-brand-gradient inline-flex rounded-full px-3 py-0.5 text-[11.5px] font-bold text-white">
                  {step.year}
                </span>
                <h3 className="mt-3 text-[16px] font-bold text-[#0F1D42]">{step.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#334155]">{step.detail}</p>
              </div>
            ))}
          </div>

          {/* Vision & Mission */}
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="editorial-card rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <div className="icon-brand-gradient flex h-10 w-10 items-center justify-center rounded-xl">
                  <Eye className="h-5 w-5" />
                </div>
                <h3 className="text-[18px] font-bold text-[#0F1D42]">Our Vision</h3>
              </div>
              <p className="mt-3.5 text-[14.5px] leading-[1.7] text-[#334155]">
                {mission.vision ||
                  "To build an educated, healthy, empowered, and compassionate society where every individual has equal opportunity and access to education, healthcare, and the basic necessities required for a dignified life."}
              </p>
            </div>
            <div className="editorial-card rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <div className="icon-brand-gradient flex h-10 w-10 items-center justify-center rounded-xl">
                  <Target className="h-5 w-5" />
                </div>
                <h3 className="text-[18px] font-bold text-[#0F1D42]">Our Mission</h3>
              </div>
              <p className="mt-3.5 text-[14.5px] leading-[1.7] text-[#334155]">
                {mission.missionStatement ||
                  "To make education, healthcare, and basic necessities accessible to every section of society, and to create new opportunities, dignity, and pathways to self-reliance in the lives of underprivileged and needy people."}
              </p>
            </div>
          </div>

          {/* 11 Districts */}
          <div className="surface-gradient-panel mt-6 rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-[16px] font-bold text-[#0F1D42]">Our Presence in Uttar Pradesh</h3>
              <span className="chip-gradient rounded-full px-3 py-0.5 text-xs font-bold text-[#1D4ED8]">
                <MapPin className="mr-1 inline h-3.5 w-3.5" /> {districts.length} Active Districts
              </span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {districts.map((district) => (
                <span key={district} className="chip-gradient rounded-lg px-3 py-1.5 text-[13px] font-semibold">
                  {district}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Key Initiatives & Programs */}
      <section className="section-soft-gradient border-t border-[#93C5FD]/45 py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="eyebrow-gradient-pill inline-flex rounded-full px-3.5 py-1 text-[12px] font-bold uppercase tracking-[0.06em]">
              Key Initiatives &amp; Programs
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              From One Beginning to a Growing Movement
            </h2>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {KEY_INITIATIVES.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="editorial-card flex flex-col justify-between rounded-2xl p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="icon-brand-gradient flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="chip-gradient rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 text-[17.5px] font-bold text-[#0F1D42]">{item.title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-[#334155]">{item.description}</p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="/up-talent-olympiad"
              onClick={(e) => navigateTo("/up-talent-olympiad", e)}
              className="btn-brand-gradient inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-[13.5px] font-semibold"
            >
              Explore UP Talent Olympiad 2026
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="/#contact"
              onClick={(e) => navigateTo("/#contact", e)}
              className="btn-secondary-gradient inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-[13.5px] font-semibold"
            >
              Connect With Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
