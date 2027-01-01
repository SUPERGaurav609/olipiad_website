export const PAGE_ROUTES = {
  home: "/",
  about: "/about-us",
  olympiad: "/up-talent-olympiad",
  ratanAward: "/sarva-shiksha-ratan-award",
  news: "/news",
  gallery: "/gallery",
};

const ROUTE_ALIASES = new Map([
  ["", "/"],
  ["/", "/"],
  ["/about", "/about-us"],
  ["/about-us", "/about-us"],
  ["/up-talent-olympiad", "/up-talent-olympiad"],
  ["/olympiad", "/up-talent-olympiad"],
  ["/elementor-142", "/up-talent-olympiad"],
  ["/sarva-shiksha-ratan-award", "/sarva-shiksha-ratan-award"],
  ["/ratan-award", "/sarva-shiksha-ratan-award"],
  ["/news", "/news"],
  ["/gallery", "/gallery"],
]);

export function normalizePathname(pathname = "/") {
  const clean = pathname.replace(/\/+$/, "") || "/";
  return ROUTE_ALIASES.get(clean.toLowerCase()) || "/";
}

export function getNavTarget(link = {}) {
  const label = (link.label || "").trim().toLowerCase();
  const href = (link.href || "").trim();

  if (href.startsWith("/") && !href.startsWith("/#") && !href.startsWith("/uploads/")) {
    return normalizePathname(href);
  }
  if (label === "home" || href === "#home") return "/";
  if (label === "about us" || label === "about" || href === "#about") return PAGE_ROUTES.about;
  if (label === "up talent olympiad" || label === "up talent olmpiyad" || href === "#olympiad") {
    return PAGE_ROUTES.olympiad;
  }
  if (label === "sarva shiksha ratan award" || href === "#ratan-award") {
    return PAGE_ROUTES.ratanAward;
  }
  if (label === "news" || href === "#news") return PAGE_ROUTES.news;
  if (label === "gallery" || href === "#gallery") return PAGE_ROUTES.gallery;
  if (href.startsWith("#")) return `/${href}`;
  return href || "/";
}

export function scrollToAnchor(id) {
  if (!id || typeof document === "undefined") return;
  const attemptScroll = (retriesLeft) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (retriesLeft > 0) {
      window.setTimeout(() => attemptScroll(retriesLeft - 1), 60);
    }
  };
  window.requestAnimationFrame(() => attemptScroll(4));
}

export function navigateTo(target, event) {
  if (!target || typeof window === "undefined") return;
  if (/^(https?:|mailto:|tel:|\/uploads\/)/i.test(target)) return;

  if (event) event.preventDefault();

  const [rawPath, hash] = target.split("#");
  const nextPath = rawPath ? normalizePathname(rawPath) : "/";
  const currentPath = normalizePathname(window.location.pathname);
  const fullUrl = hash ? `${nextPath}#${hash}` : nextPath;
  const targetHash = hash ? `#${hash}` : "";

  if (currentPath !== nextPath || window.location.hash !== targetHash) {
    window.history.pushState({}, "", fullUrl);
    window.dispatchEvent(new CustomEvent("samiti:routechange", { detail: { path: nextPath, hash } }));
  }

  if (hash) {
    if (currentPath === nextPath) {
      scrollToAnchor(hash);
    }
    return;
  }

  if (currentPath !== nextPath) {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  } else {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }
}
