import React, { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export function LightboxModal({ items, index, titlePrefix = "Image", onClose, onSelectIndex }) {
  const isOpen = Number.isInteger(index) && index >= 0 && index < items.length;

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onSelectIndex((index - 1 + items.length) % items.length);
      if (event.key === "ArrowRight") onSelectIndex((index + 1) % items.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, index, items.length, onClose, onSelectIndex]);

  if (!isOpen) return null;
  const src = items[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${titlePrefix} ${index + 1} of ${items.length}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B173D]/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="surface-gradient-panel relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl p-4 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="eyebrow-gradient-pill rounded-full px-3 py-1 text-xs font-bold tabular-nums">
            {titlePrefix} {index + 1} of {items.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectIndex((index - 1 + items.length) % items.length)}
              aria-label="Previous"
              className="btn-secondary-gradient inline-flex h-9 w-9 items-center justify-center rounded-lg"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onSelectIndex((index + 1) % items.length)}
              aria-label="Next"
              className="btn-secondary-gradient inline-flex h-9 w-9 items-center justify-center rounded-lg"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="btn-brand-gradient inline-flex h-9 w-9 items-center justify-center rounded-lg"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto rounded-xl bg-white/80 p-2">
          <img
            src={src}
            alt={`${titlePrefix} ${index + 1}`}
            className="max-h-[76vh] w-auto max-w-full rounded-lg object-contain"
          />
        </div>
      </div>
    </div>
  );
}
