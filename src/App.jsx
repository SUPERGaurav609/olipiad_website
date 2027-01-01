import React, { useEffect, useState } from "react";
import { Header } from "./components/Header";
import { AboutUsPage } from "./pages/AboutUsPage";
import { OlympiadPage } from "./pages/OlympiadPage";
import { RatanAwardPage } from "./pages/RatanAwardPage";
import { NewsPage } from "./pages/NewsPage";
import { GalleryPage } from "./pages/GalleryPage";
import { normalizePathname, PAGE_ROUTES, scrollToAnchor } from "./lib/router";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { CorePillarsSection } from "./components/CorePillarsSection";
import { OlympiadSection } from "./components/OlympiadSection";
import { StudentCornerSection } from "./components/StudentCornerSection";
import { CommunityShowcaseSection } from "./components/CommunityShowcaseSection";
import { LeadershipSection } from "./components/LeadershipSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { SiteContentProvider, useSiteContent } from "./context/SiteContentContext";

function PublicSite() {
  const { loading, error, refresh } = useSiteContent();
  const [selectedTopic, setSelectedTopic] = useState("");
  const [currentPath, setCurrentPath] = useState(() =>
    typeof window !== "undefined" ? normalizePathname(window.location.pathname) : PAGE_ROUTES.home
  );

  useEffect(() => {
    const syncRoute = () => {
      setCurrentPath(normalizePathname(window.location.pathname));
    };
    window.addEventListener("popstate", syncRoute);
    window.addEventListener("samiti:routechange", syncRoute);
    return () => {
      window.removeEventListener("popstate", syncRoute);
      window.removeEventListener("samiti:routechange", syncRoute);
    };
  }, []);

  useEffect(() => {
    if (currentPath === PAGE_ROUTES.home && window.location.hash) {
      const id = window.location.hash.slice(1);
      const timer = window.setTimeout(() => scrollToAnchor(id), 80);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [currentPath]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const revealTargets = document.querySelectorAll(".editorial-card");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    revealTargets.forEach((element, index) => {
      element.classList.add("scroll-reveal");
      element.style.setProperty("--reveal-delay", `${(index % 4) * 55}ms`);
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, [currentPath]);

  return (
    <div className="min-h-screen text-[#1E293B]">
      {(loading || error) && (
        <div
          role={error ? "alert" : "status"}
          className={`flex flex-wrap items-center justify-center gap-2 px-4 py-2 text-center text-xs font-medium ${
            error ? "bg-red-50/90 text-red-800" : "chip-gradient text-[#0F1D42]"
          }`}
        >
          {error ? `Showing saved site content. ${error}` : "Loading the latest website content…"}
          {error && (
            <button type="button" onClick={refresh} className="font-bold underline">
              Retry
            </button>
          )}
        </div>
      )}
      <Header currentPath={currentPath} />
      <main>
        {currentPath === PAGE_ROUTES.about ? (
          <AboutUsPage />
        ) : currentPath === PAGE_ROUTES.olympiad ? (
          <OlympiadPage />
        ) : currentPath === PAGE_ROUTES.ratanAward ? (
          <RatanAwardPage />
        ) : currentPath === PAGE_ROUTES.news ? (
          <NewsPage />
        ) : currentPath === PAGE_ROUTES.gallery ? (
          <GalleryPage />
        ) : (
          <>
            <HeroSection />
            <AboutSection />
            <CorePillarsSection />
            <OlympiadSection />
            <StudentCornerSection />
            <LeadershipSection />
            <CommunityShowcaseSection onSelectTopic={setSelectedTopic} />
            <ContactSection selectedTopic={selectedTopic} />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

export function App() {
  return (
    <SiteContentProvider>
      <PublicSite />
    </SiteContentProvider>
  );
}

export default App;
