import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  Heart,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { NAV_MENU_LINKS, ORG_INFO } from "../data/samitiData";
import { useSiteContent } from "../context/SiteContentContext";
import { getNavTarget, navigateTo, PAGE_ROUTES } from "../lib/router";

const ROUTE_TO_LABEL = {
  [PAGE_ROUTES.about]: "About Us",
  [PAGE_ROUTES.olympiad]: "UP Talent Olympiad",
  [PAGE_ROUTES.ratanAward]: "Sarva Shiksha Ratan Award",
  [PAGE_ROUTES.news]: "News",
  [PAGE_ROUTES.gallery]: "Gallery",
};

const PRIMARY_LABELS = new Set([
  "Home",
  "About Us",
  "Our Work",
  "UP Talent Olympiad",
  "Result",
  "Contact",
]);

export function Header({ currentPath = "/" }) {
  const { content } = useSiteContent();
  const org = content.settings?.orgInfo || ORG_INFO;
  const navLinks = content.settings?.navMenuLinks || NAV_MENU_LINKS;
  const missionCta = content.cta || { label: "Join Our Mission", href: "#contact" };

  const primaryLinks = navLinks.filter((l) => PRIMARY_LABELS.has(l.label)).slice(0, 6);
  const fallbackPrimary = primaryLinks.length >= 4 ? primaryLinks : navLinks.slice(0, 6);
  const primarySet = new Set(fallbackPrimary.map((l) => l.label));
  const moreLinks = navLinks.filter((l) => !primarySet.has(l.label));

  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExploreOpen, setMobileExploreOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLabel, setActiveLabel] = useState(() => {
    if (currentPath !== PAGE_ROUTES.home && ROUTE_TO_LABEL[currentPath]) {
      return ROUTE_TO_LABEL[currentPath];
    }
    if (typeof window !== "undefined" && window.location.hash) {
      const match =
        fallbackPrimary.find((l) => l.href === window.location.hash) ||
        navLinks.find((l) => l.href === window.location.hash);
      if (match) return match.label;
    }
    return fallbackPrimary[0]?.label || "Home";
  });

  const moreRef = useRef(null);
  const openedByHoverRef = useRef(false);
  const scrollLockUntilRef = useRef(0);

  const isMoreActive = !primarySet.has(activeLabel) && moreLinks.some((l) => l.label === activeLabel);

  useEffect(() => {
    const syncActive = () => {
      if (currentPath !== PAGE_ROUTES.home) {
        const matched =
          ROUTE_TO_LABEL[currentPath] ||
          navLinks.find((l) => getNavTarget(l) === currentPath)?.label ||
          fallbackPrimary[0]?.label ||
          "Home";
        setActiveLabel(matched);
        return;
      }
      if (typeof window !== "undefined" && window.location.hash) {
        const hash = window.location.hash;
        const hashMatch =
          fallbackPrimary.find((l) => l.href === hash || getNavTarget(l) === `/${hash}`) ||
          navLinks.find((l) => l.href === hash || getNavTarget(l) === `/${hash}`);
        if (hashMatch) {
          setActiveLabel(hashMatch.label);
          return;
        }
      }
      setActiveLabel(fallbackPrimary[0]?.label || "Home");
    };

    syncActive();
    window.addEventListener("popstate", syncActive);
    window.addEventListener("samiti:routechange", syncActive);
    return () => {
      window.removeEventListener("popstate", syncActive);
      window.removeEventListener("samiti:routechange", syncActive);
    };
  }, [currentPath, navLinks]);

  useEffect(() => {
    // Primary links take precedence over secondary links that share an anchor (e.g. #student-corner, #contact)
    const orderedForSpy = [...fallbackPrimary, ...moreLinks].filter(
      (link) => typeof link.href === "string" && link.href.startsWith("#")
    );

    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      if (currentPath !== PAGE_ROUTES.home) return;
      if (Date.now() < scrollLockUntilRef.current) return;

      // Keep Contact active when scrolled to the bottom of the page
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 28;
      if (atBottom) {
        const contactLink = fallbackPrimary.find((l) => l.href === "#contact");
        if (contactLink) {
          setActiveLabel(contactLink.label);
          return;
        }
      }

      const probe = window.scrollY + 135;
      let bestLabel = fallbackPrimary[0]?.label || "Home";
      let bestTop = -Infinity;

      for (const link of orderedForSpy) {
        const el = document.getElementById(link.href.slice(1));
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= probe && top > bestTop) {
          bestTop = top;
          bestLabel = link.label;
        }
      }
      setActiveLabel(bestLabel);
    };

    const onHashChange = () => {
      if (currentPath !== PAGE_ROUTES.home || !window.location.hash) return;
      const hash = window.location.hash;
      const match =
        fallbackPrimary.find((l) => l.href === hash || getNavTarget(l) === `/${hash}`) ||
        navLinks.find((l) => l.href === hash || getNavTarget(l) === `/${hash}`);
      if (match) setActiveLabel(match.label);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onHashChange);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [navLinks, currentPath]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const handleSelectNav = (label, target, event) => {
    if (target) {
      navigateTo(target, event);
    }
    if (label) {
      setActiveLabel(label);
      scrollLockUntilRef.current = Date.now() + 1300;
    }
    setMobileOpen(false);
    setMobileExploreOpen(false);
    setMoreOpen(false);
  };

  return (
    <>
      {/* Top Utility Bar — Hidden on mobile, visible md+ */}
      <div className="hidden md:block border-b border-white/10 bg-gradient-to-r from-[#0F1D42] via-[#1D4ED8] to-[#8F141C] text-slate-100">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 text-[12.5px] font-medium sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
              href={org.emailHref || ORG_INFO.emailHref}
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#C99B3B]" aria-hidden="true" />
              <span>{org.email}</span>
            </a>
            <a
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white tabular-nums"
              href={org.phoneHref || ORG_INFO.phoneHref}
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#C99B3B]" aria-hidden="true" />
              {org.phone}
            </a>
          </div>
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C99B3B]" aria-hidden="true" />
              {org.location}
            </span>
            <span className="inline-flex items-center gap-1.5 text-white/95">
              <Heart className="h-3.5 w-3.5 shrink-0 text-[#C99B3B]" aria-hidden="true" />
              Serving Since {org.foundedYear}
            </span>
          </div>
        </div>
      </div>

      {/* Single-Row Sticky Navigation */}
      <header
        className={`header-gradient sticky top-0 z-50 w-full transition-all duration-200 backdrop-blur-md ${scrolled
          ? "border-b border-[#93C5FD]/65 shadow-[0_6px_26px_-12px_rgba(29,78,216,0.22)]"
          : "border-b border-[#BFDBFE]/60"
          }`}
      >
        <div className="mx-auto flex h-[66px] sm:h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Left: Official Logo */}
          <div className="shrink-0" onClick={() => handleSelectNav("Home")}>
            <BrandLogo />
          </div>

          {/* Center: Pill Capsule Navigation with Active Selection */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center justify-center gap-0.5 rounded-full border border-[#93C5FD]/55 bg-gradient-to-r from-[#DBEAFE]/75 via-white/80 to-[#FEE2E2]/75 p-1 shadow-2xs xl:gap-1"
          >
            {fallbackPrimary.map((link) => {
              const target = getNavTarget(link);
              const isActive = activeLabel === link.label;
              return (
                <a
                  key={link.label}
                  href={target}
                  onClick={(e) => handleSelectNav(link.label, target, e)}
                  aria-current={isActive ? "page" : undefined}
                  className={`whitespace-nowrap rounded-full px-2.5 py-1.5 text-[12.5px] font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] xl:px-3.5 xl:text-[13px] ${isActive
                    ? "btn-brand-gradient text-white shadow-xs"
                    : "text-[#0F1D42] hover:bg-white/85 hover:text-[#1D4ED8]"
                    }`}
                >
                  {link.label}
                </a>
              );
            })}

            {moreLinks.length > 0 && (
              <div
                ref={moreRef}
                className="relative"
                onMouseEnter={() => {
                  openedByHoverRef.current = true;
                  setMoreOpen(true);
                }}
                onMouseLeave={() => {
                  openedByHoverRef.current = false;
                  setMoreOpen(false);
                }}
              >
                <button
                  type="button"
                  onClick={() => {
                    if (moreOpen && openedByHoverRef.current) {
                      openedByHoverRef.current = false;
                      return;
                    }
                    setMoreOpen((open) => !open);
                  }}
                  aria-expanded={moreOpen}
                  aria-haspopup="menu"
                  className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[12.5px] font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] xl:px-3.5 xl:text-[13px] ${isMoreActive
                    ? "btn-brand-gradient text-white shadow-xs"
                    : moreOpen
                      ? "bg-white/90 text-[#1D4ED8]"
                      : "text-[#0F1D42] hover:bg-white/85 hover:text-[#1D4ED8]"
                    }`}
                >
                  Explore
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${moreOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>

                {moreOpen && (
                  <div className="absolute left-0 top-full z-50 pt-2">
                    <div
                      role="menu"
                      className="surface-gradient-panel w-64 rounded-2xl p-2 shadow-xl ring-1 ring-[#0F1D42]/10"
                    >
                      {moreLinks.map((link) => {
                        const target = getNavTarget(link);
                        const isItemActive = activeLabel === link.label;
                        return (
                          <a
                            key={link.label}
                            role="menuitem"
                            href={target}
                            onClick={(e) => handleSelectNav(link.label, target, e)}
                            className={`block rounded-xl px-3.5 py-2 text-[13.5px] font-medium transition-colors ${isItemActive
                              ? "btn-brand-gradient font-semibold text-white shadow-2xs"
                              : "text-[#0F1D42] hover:bg-white/75 hover:text-[#1D4ED8]"
                              }`}
                          >
                            {link.label}
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </nav>

          {/* Right: Blinking Result 2026 Quick Link (lg+) */}
          <div className="hidden lg:flex shrink-0 items-center">
            <a
              href="/#student-corner"
              onClick={(e) => handleSelectNav("Result", "/#student-corner", e)}
              className="result-blink inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-[13px] font-bold transition-transform hover:scale-[1.03]"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8F141C] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#8F141C]" />
              </span>
              Result 2026
            </a>
          </div>

          {/* Mobile / Tablet Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="btn-secondary-gradient inline-flex items-center justify-center rounded-xl p-2.5 text-[#0F1D42] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

      </header>

      {/* Mobile Sidebar Drawer Overlay with Smooth Slide & Fade Transition */}
      <div
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 z-[55] bg-[#0B173D]/35 backdrop-blur-[2px] transition-opacity duration-300 ease-out lg:hidden ${
          mobileOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        id="mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen ? "" : undefined}
        className={`fixed inset-y-0 right-0 z-[60] flex w-[285px] max-w-[85vw] flex-col border-l border-[#93C5FD]/60 bg-gradient-to-b from-[#F0F6FF] via-white to-[#FFF1F2] shadow-2xl transition-transform duration-300 ease-out will-change-transform lg:hidden ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between border-b border-[#CBD5E1]/60 px-4 py-3.5">
          <div className="min-w-0">
            <p className="truncate text-[13.5px] font-extrabold text-[#0B173D]">
              {org.name}
            </p>
            <p className="text-[10.5px] font-bold tracking-[0.06em] text-[#8F141C] uppercase">
              {org.tagline}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation sidebar"
            className="btn-secondary-gradient inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#0F1D42]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Sidebar Links */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
          {fallbackPrimary.map((link) => {
            const target = getNavTarget(link);
            const isActive = activeLabel === link.label;
            return (
              <a
                key={link.label}
                href={target}
                onClick={(e) => handleSelectNav(link.label, target, e)}
                aria-current={isActive ? "page" : undefined}
                className={`flex items-center rounded-xl px-3.5 py-2.5 text-[14px] font-semibold transition-colors ${isActive
                  ? "btn-brand-gradient text-white shadow-xs"
                  : "text-[#0F1D42] hover:bg-white/80 hover:text-[#1D4ED8]"
                  }`}
              >
                {link.label}
              </a>
            );
          })}

          {moreLinks.length > 0 && (
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setMobileExploreOpen((open) => !open)}
                aria-expanded={mobileExploreOpen}
                aria-haspopup="menu"
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-[14px] font-semibold transition-colors ${isMoreActive
                  ? "btn-brand-gradient text-white shadow-xs"
                  : mobileExploreOpen
                    ? "bg-white/90 text-[#1D4ED8]"
                    : "text-[#0F1D42] hover:bg-white/80 hover:text-[#1D4ED8]"
                  }`}
              >
                <span>Explore</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${mobileExploreOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>

              <div
                aria-hidden={!mobileExploreOpen}
                className={`grid transition-all duration-250 ease-out ${
                  mobileExploreOpen ? "mt-1 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div
                    role="menu"
                    className="ml-3 space-y-0.5 border-l-2 border-[#93C5FD]/70 pl-2.5"
                  >
                    {moreLinks.map((link) => {
                      const target = getNavTarget(link);
                      const isItemActive = activeLabel === link.label;
                      return (
                        <a
                          key={link.label}
                          role="menuitem"
                          href={target}
                          onClick={(e) => handleSelectNav(link.label, target, e)}
                          aria-current={isItemActive ? "page" : undefined}
                          className={`block rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${isItemActive
                            ? "btn-brand-gradient font-semibold text-white shadow-2xs"
                            : "text-[#334155] hover:bg-white/80 hover:text-[#1D4ED8]"
                            }`}
                        >
                          {link.label}
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}
        </nav>

        {/* Sidebar Pinned Footer Actions */}
        <div className="space-y-2 border-t border-[#CBD5E1]/60 bg-white/60 p-4">
          <a
            href="/#student-corner"
            onClick={(e) => handleSelectNav("Result", "/#student-corner", e)}
            className="result-blink inline-flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2 text-[13px] font-bold"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8F141C] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#8F141C]" />
            </span>
            Result 2026
          </a>
          <a
            href={missionCta.href?.startsWith("#") ? `/${missionCta.href}` : missionCta.href || "/#contact"}
            title={missionCta.description || undefined}
            onClick={(e) =>
              handleSelectNav(
                "Contact",
                missionCta.href?.startsWith("#") ? `/${missionCta.href}` : missionCta.href || "/#contact",
                e
              )
            }
            className="btn-brand-gradient inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2 text-[13px] font-semibold shadow-xs"
          >
            {missionCta.label || "Join Our Mission"}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </aside>

      {/* Vertical Right-Edge Floating Join Our Mission Tab (lg+) */}
      <a
        href={missionCta.href?.startsWith("#") ? `/${missionCta.href}` : missionCta.href || "/#contact"}
        title={missionCta.description || undefined}
        aria-label={missionCta.label || "Join Our Mission"}
        onClick={(e) =>
          handleSelectNav(
            "Contact",
            missionCta.href?.startsWith("#") ? `/${missionCta.href}` : missionCta.href || "/#contact",
            e
          )
        }
        className="mission-float-tab fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 items-center gap-1.5 rounded-l-xl border-y border-l-2 border-y-white/25 border-l-[#FBBF24] px-1.5 py-3 text-[11.5px] font-bold tracking-wide text-white hover:-translate-x-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 lg:inline-flex"
      >
        <span>{missionCta.label || "Join Our Mission"}</span>
        <ArrowRight className="h-3.5 w-3.5 rotate-90" aria-hidden="true" />
      </a>
    </>
  );
}
