import React from "react";
import { getNavTarget, navigateTo } from "../lib/router";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { BrandLogo } from "./BrandLogo";
import { NAV_LINKS, ORG_INFO } from "../data/samitiData";
import { useSiteContent } from "../context/SiteContentContext";

export function Footer() {
  const { content } = useSiteContent();
  const year = new Date().getFullYear();
  const org = content.settings?.orgInfo || ORG_INFO;
  const quickLinks = (content.settings?.quickLinks || NAV_LINKS)
    .filter((link) => link.visible !== false)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  const connectChannels = [
    {
      label: "Official Website",
      href: org.website || ORG_INFO.website,
      icon: Globe,
      bg: "bg-[#1D4ED8] hover:bg-[#2563EB]",
      external: true,
    },
    {
      label: "WhatsApp Helpline",
      href: `https://wa.me/${org.whatsappNumber || ORG_INFO.whatsappNumber}`,
      icon: WhatsAppIcon,
      bg: "bg-[#25D366] hover:bg-[#1EBE5D]",
      external: true,
    },
    {
      label: "Call Samiti Helpline",
      href: org.phoneHref || ORG_INFO.phoneHref,
      icon: Phone,
      bg: "bg-[#1E3A8A] hover:bg-[#1D4ED8]",
      external: false,
    },
  ];

  return (
    <footer className="relative bg-gradient-to-r from-[#07112B] via-[#101E4A] to-[#4A0D16] text-slate-200">
      {/* Crisp Blue -> Red top gradient bar */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#1D4ED8] via-[#4F46E5] to-[#8F141C]"
      />

      <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 sm:py-10 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-[1.05fr_1.65fr_0.9fr_1.1fr] lg:items-start lg:gap-0">
          {/* Column 1: Logo & Ethos */}
          <div className="lg:pr-7">
            <div className="inline-flex rounded-xl bg-white px-3.5 py-2 shadow-md">
              <BrandLogo size="footer" />
            </div>
            <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-slate-300">
              Empowering underprivileged students across Balrampur and Uttar Pradesh with
              education, scholarships, and the UP Talent Olympiad since {org.foundedYear}.
            </p>
          </div>

          {/* Column 2: Quick Links (2-column caret list matching reference) */}
          <nav
            aria-label="Quick links"
            className="border-t border-white/12 pt-6 md:border-t-0 md:border-l md:border-white/15 md:pl-7 md:pt-0 lg:px-5 xl:px-7"
          >
            <h3 className="font-sans text-[15px] font-bold text-white">Quick Links</h3>
            <ul className="mt-4 grid grid-cols-1 gap-x-4 gap-y-2.5 text-[13px] min-[420px]:grid-cols-2 lg:gap-x-3 xl:gap-x-5">
              {quickLinks.map((link) => {
                const target = getNavTarget(link);
                return (
                  <li key={link.label} className="min-w-0">
                    <a
                      href={target}
                      onClick={(e) => navigateTo(target, e)}
                      className="group inline-flex items-center gap-2 whitespace-nowrap font-medium text-slate-200 transition-colors hover:text-white"
                    >
                      <span
                        aria-hidden="true"
                        className="shrink-0 text-[10px] leading-none text-[#F59E0B] transition-transform duration-150 group-hover:translate-x-0.5"
                      >
                        ▸
                      </span>
                      <span>{link.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Column 3: Connect / Follow Us */}
          <div className="border-t border-white/12 pt-6 lg:border-t-0 lg:border-l lg:border-white/15 lg:px-5 lg:pt-0 xl:px-7">
            <h3 className="font-sans text-[15px] font-bold text-white">Connect With Us</h3>
            <p className="mt-2 text-[12.5px] text-slate-300">
              Direct channels for students, schools &amp; partners.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {connectChannels.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    title={item.label}
                    aria-label={item.label}
                    {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white shadow-sm transition-all hover:-translate-y-0.5 ${item.bg}`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 4: Get in Touch */}
          <div className="border-t border-white/12 pt-6 md:border-t-0 md:border-l md:border-white/15 md:pl-7 md:pt-0 lg:pl-5 xl:pl-7">
            <h3 className="font-sans text-[15px] font-bold text-white">Get in Touch</h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-slate-200">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#93C5FD]" aria-hidden="true" />
                <span>{org.location}</span>
              </li>
              <li>
                <a
                  href={org.phoneHref}
                  className="inline-flex items-center gap-2 font-bold text-white transition-colors hover:text-[#93C5FD] tabular-nums"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#93C5FD]" aria-hidden="true" />
                  +91 {org.phone}
                </a>
              </li>
              <li>
                <a
                  href={org.emailHref}
                  className="inline-flex items-center gap-2 font-medium text-[#FBBF24] transition-colors hover:text-[#FDE68A] break-all"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {org.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Quick Anchor Strip */}
      <div className="border-t border-white/12 bg-black/20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-center text-[12.5px] text-slate-300 sm:px-6 md:flex-row md:text-left lg:px-8">
          <p>
            © {year} {org.name}. All rights reserved.
          </p>

          <p className="font-medium text-slate-200">
            Registered NGO · <span className="text-[#FBBF24]">{org.location}</span> · Serving Since {org.foundedYear}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 text-slate-300">
            <a
              href="/up-talent-olympiad"
              onClick={(e) => navigateTo("/up-talent-olympiad", e)}
              className="transition-colors hover:text-white"
            >
              UP Talent Olympiad
            </a>
            <span className="text-white/25" aria-hidden="true">|</span>
            <a
              href="/#student-corner"
              onClick={(e) => navigateTo("/#student-corner", e)}
              className="transition-colors hover:text-white"
            >
              Results 2026
            </a>
            <span className="text-white/25" aria-hidden="true">|</span>
            <a
              href="/#contact"
              onClick={(e) => navigateTo("/#contact", e)}
              className="transition-colors hover:text-white"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
