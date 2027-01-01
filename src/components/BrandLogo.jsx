import React, { useState } from "react";
import { ORG_INFO } from "../data/samitiData";
import { navigateTo } from "../lib/router";

export function BrandLogo({ size = "header" }) {
  const [imgError, setImgError] = useState(false);

  const heightClass =
    size === "footer"
      ? "h-12 sm:h-14 w-auto max-w-[230px] sm:max-w-[270px]"
      : "h-10 sm:h-12 lg:h-11 xl:h-14 w-auto max-w-[195px] sm:max-w-[240px] lg:max-w-[215px] xl:max-w-[280px]";

  return (
    <a
      href="/"
      onClick={(e) => navigateTo("/", e)}
      className="group inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-lg"
      aria-label={`${ORG_INFO.name} — ${ORG_INFO.tagline}`}
    >
      {!imgError ? (
        <img
          src="/images/samiti-logo.webp"
          alt={`${ORG_INFO.name} — ${ORG_INFO.tagline}`}
          width={555}
          height={126}
          onError={() => setImgError(true)}
          className={`${heightClass} object-contain object-left mix-blend-multiply transition-transform duration-200 group-hover:scale-[1.01]`}
        />
      ) : (
        <div className="flex flex-col leading-none">
          <span className="text-[15px] sm:text-[16px] font-extrabold tracking-tight text-[#0F1D42] whitespace-nowrap">
            {ORG_INFO.name}
          </span>
          <span className="mt-1 inline-flex w-fit items-center rounded-sm bg-[#9B1C23] px-1.5 py-0.5 text-[9.5px] font-bold tracking-[0.09em] text-white uppercase whitespace-nowrap">
            {ORG_INFO.tagline}
          </span>
        </div>
      )}
    </a>
  );
}
