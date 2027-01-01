import React, { useState } from "react";

/**
 * Fast-loading image with seamless fallback so external/slow network never shows broken icons.
 */
export function SmartImage({
  src,
  alt,
  className = "",
  fit = "cover",
  position = "center",
  fallbackTitle = "Sarva Siksha Sewa Samiti",
  fallbackSubtitle = "Balrampur · Uttar Pradesh",
}) {
  const [status, setStatus] = useState(src ? "loading" : "fallback");
  const fitClass = fit === "contain" ? "object-contain" : "object-cover";
  const posClass = position === "top" ? "object-top" : "object-center";

  return (
    <div className={`relative overflow-hidden ${fit === "contain" ? "bg-white" : "bg-[#F8FAFC]"} ${className}`}>
      {src && status !== "fallback" && (
        <img
          src={src}
          alt={alt}
          loading="eager"
          decoding="async"
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("fallback")}
          className={`h-full w-full ${fitClass} ${posClass} transition-opacity duration-300 ${
            status === "loaded" ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {/* Clean editorial classroom illustration fallback shown while loading or if offline */}
      {status !== "loaded" && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center bg-[#F3F4F6] p-8 text-center"
          role="img"
          aria-label={alt}
        >
          <svg
            viewBox="0 0 440 320"
            className="h-full w-full max-h-[280px]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Soft architectural classroom backdrop */}
            <rect x="24" y="20" width="392" height="280" rx="20" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
            <rect x="52" y="44" width="210" height="106" rx="10" fill="#111E4A" />
            <rect x="62" y="54" width="190" height="86" rx="6" fill="#172A63" />
            {/* Chalkboard lines */}
            <path d="M82 82H196" stroke="#C99B3B" strokeWidth="4" strokeLinecap="round" />
            <path d="M82 100H225" stroke="#FFFFFF" strokeOpacity="0.85" strokeWidth="3" strokeLinecap="round" />
            <path d="M82 116H172" stroke="#FFFFFF" strokeOpacity="0.6" strokeWidth="3" strokeLinecap="round" />
            {/* Sunlit window */}
            <rect x="284" y="44" width="104" height="106" rx="10" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="2" />
            <line x1="336" y1="44" x2="336" y2="150" stroke="#BFDBFE" strokeWidth="2" />
            <line x1="284" y1="97" x2="388" y2="97" stroke="#BFDBFE" strokeWidth="2" />
            {/* Students at desks */}
            {[95, 195, 295].map((x, idx) => (
              <g key={x}>
                <circle
                  cx={x + 25}
                  cy="192"
                  r="17"
                  fill={idx === 1 ? "#1D4ED8" : idx === 0 ? "#111E4A" : "#8F141C"}
                />
                <path
                  d={`M${x} 245C${x} 226 ${x + 50} 226 ${x + 50} 245V265H${x}V245Z`}
                  fill={idx === 1 ? "#3B82F6" : idx === 0 ? "#1E3A8A" : "#B91C1C"}
                  fillOpacity="0.85"
                />
                <rect x={x - 10} y="246" width="70" height="14" rx="4" fill="#CBD5E1" />
                <rect x={x + 8} y="238" width="26" height="8" rx="2" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
              </g>
            ))}
          </svg>
          <div className="mt-2">
            <p className="text-sm font-bold text-[#111E4A]">{fallbackTitle}</p>
            <p className="text-xs font-medium text-[#64748B]">{fallbackSubtitle}</p>
          </div>
        </div>
      )}
    </div>
  );
}
