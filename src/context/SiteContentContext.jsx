import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { DEFAULT_SITE_CONTENT } from "../data/defaultSiteContent";
import {
  ANSWER_KEYS,
  COMMITTEE_MEMBERS,
  EXECUTIVE_LEADERSHIP,
  INSTITUTIONAL_PARTNERS,
  RATAN_AWARDEES,
} from "../data/samitiData";
import { apiRequest } from "../lib/api";

const SiteContentContext = createContext(null);
const HAS_BACKEND_API = Boolean(import.meta.env.VITE_API_BASE_URL) || import.meta.env.DEV;

const MEMBER_LOOKUP = new Map(
  [...EXECUTIVE_LEADERSHIP, ...COMMITTEE_MEMBERS].map((member) => [
    member.name.replace(/\s+/g, " ").trim().toLowerCase(),
    member,
  ])
);

const LEGACY_GENERIC_ROLES = new Set([
  "Senior Advisor & Executive Member",
  "Executive Committee Member",
]);

function cleanBrokenGlyphs(value) {
  if (typeof value === "string") {
    return value.replace(/\s*\uFFFD+\s*/g, " · ");
  }
  if (Array.isArray(value)) {
    return value.map(cleanBrokenGlyphs);
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, cleanBrokenGlyphs(v)])
    );
  }
  return value;
}

function hydrateMember(member) {
  if (!member || typeof member !== "object") return member;
  const key = (member.name || "").replace(/^Shri\s+/i, "Mr. ").replace(/\s+/g, " ").trim().toLowerCase();
  const canonical = MEMBER_LOOKUP.get(key) || MEMBER_LOOKUP.get((member.name || "").trim().toLowerCase());
  if (!canonical) return member;

  const photoUrl =
    !member.photoUrl || member.photoUrl === "/images/founder-shahid.png"
      ? canonical.photoUrl
      : member.photoUrl;
  const role =
    !member.role || LEGACY_GENERIC_ROLES.has(member.role)
      ? canonical.role
      : member.role;
  return { ...member, photoUrl, role };
}

function normalizeContent(value) {
  const cleaned = cleanBrokenGlyphs(value);
  if (!cleaned || typeof cleaned !== "object") return cleaned;

  if (cleaned.settings?.navMenuLinks && Array.isArray(cleaned.settings.navMenuLinks)) {
    cleaned.settings.navMenuLinks = cleaned.settings.navMenuLinks.map((link) => {
      if (link?.label === "News" && link?.href === "#student-corner") {
        return { ...link, href: "#news" };
      }
      if (link?.label === "Partners" && link?.href === "#contact") {
        return { ...link, href: "#partners" };
      }
      return link;
    });
  }

  if (cleaned.hero && !cleaned.hero.imageUrl) {
    cleaned.hero = { ...cleaned.hero, imageUrl: "/images/hero-samiti.webp" };
  }
  if (cleaned.olympiad && !cleaned.olympiad.formPdfUrl) {
    cleaned.olympiad = { ...cleaned.olympiad, formPdfUrl: "/uploads/UP_Talent_Olympiad_Form_2026.pdf" };
  }
  if (!Array.isArray(cleaned.ratanAwardees) || !cleaned.ratanAwardees.length) {
    cleaned.ratanAwardees = RATAN_AWARDEES;
  }
  if (!Array.isArray(cleaned.institutionalPartners) || !cleaned.institutionalPartners.length) {
    cleaned.institutionalPartners = INSTITUTIONAL_PARTNERS;
  }
  if (cleaned.leadership) {
    cleaned.leadership = {
      ...cleaned.leadership,
      executive: Array.isArray(cleaned.leadership.executive)
        ? cleaned.leadership.executive.map(hydrateMember)
        : EXECUTIVE_LEADERSHIP,
      committee: Array.isArray(cleaned.leadership.committee)
        ? cleaned.leadership.committee.map(hydrateMember)
        : COMMITTEE_MEMBERS,
    };
  }
  if (Array.isArray(cleaned.studentCorner?.answerKeys)) {
    const allPending = cleaned.studentCorner.answerKeys.every(
      (item) => item?.status !== "published" && !item?.pdfUrl
    );
    if (allPending) {
      cleaned.studentCorner = {
        ...cleaned.studentCorner,
        answerKeys: ANSWER_KEYS,
      };
    }
  }
  return cleaned;
}

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState(DEFAULT_SITE_CONTENT);
  const [loading, setLoading] = useState(HAS_BACKEND_API);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    if (!HAS_BACKEND_API) {
      setContent(DEFAULT_SITE_CONTENT);
      setError("");
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const next = await apiRequest("/api/public/content");
      setContent(normalizeContent(next));
      setError("");
    } catch (requestError) {
      setError(requestError.message || "Could not load the latest site content.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!HAS_BACKEND_API) return undefined;

    let active = true;
    apiRequest("/api/public/content")
      .then((next) => {
        if (active) {
          setContent(normalizeContent(next));
          setError("");
        }
      })
      .catch((requestError) => {
        if (active) setError(requestError.message || "Could not load the latest site content.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    const refreshLatest = () => {
      if (document.visibilityState === "hidden") return;
      apiRequest("/api/public/content")
        .then((next) => {
          if (active) {
            setContent(normalizeContent(next));
            setError("");
          }
        })
        .catch((requestError) => {
          if (active) setError(requestError.message || "Could not refresh the latest site content.");
        });
    };
    const timer = window.setInterval(refreshLatest, 60_000);
    window.addEventListener("focus", refreshLatest);
    return () => {
      active = false;
      window.clearInterval(timer);
      window.removeEventListener("focus", refreshLatest);
    };
  }, []);

  const value = useMemo(() => ({ content, setContent, loading, error, refresh }), [content, loading, error, refresh]);
  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>;
}

export function useSiteContent() {
  const value = useContext(SiteContentContext);
  if (!value) throw new Error("useSiteContent must be used within SiteContentProvider");
  return value;
}
