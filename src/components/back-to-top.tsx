"use client";

import { useEffect, useRef, useState } from "react";

const SHOW_AFTER = 1400;

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [lifted, setLifted] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;
    function onScroll() {
      const y = window.scrollY;
      const delta = lastY.current - y;
      lastY.current = y;
      if (y <= SHOW_AFTER) {
        setVisible(false);
        return;
      }
      if (delta > 12) setVisible(true);
      else if (delta < -12) setVisible(false);
    }
    function onBar() {
      setLifted(Boolean(document.querySelector("[data-sticky-actions]")));
    }

    onBar();
    window.addEventListener("scroll", onScroll, { passive: true });
    const observer = new MutationObserver(onBar);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  function scrollToTop() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <button
      type="button"
      aria-label="Back to top"
      aria-hidden={visible ? undefined : true}
      tabIndex={visible ? 0 : -1}
      onClick={scrollToTop}
      className={`fixed z-20 hidden size-11 items-center justify-center rounded-full bg-[var(--gc-gold)] text-[var(--gc-accent)] shadow-[0_8px_24px_rgba(59,42,26,0.18)] transition-opacity duration-200 motion-reduce:transition-none sm:inline-flex print:hidden max-xl:right-2 max-xl:bottom-[max(0.5rem,env(safe-area-inset-bottom))] xl:right-4 ${
        lifted ? "xl:bottom-28" : "xl:bottom-[max(1rem,env(safe-area-inset-bottom))]"
      } ${visible ? "opacity-100" : "pointer-events-none opacity-0"}`}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 sm:size-5">
        <path
          d="M6 14.5 12 8.5l6 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

/** Plain jump, used below 640px where the floating button is hidden. */
export function BackToTopLink() {
  return (
    <p className="sm:hidden print:hidden">
      <a
        href="#main"
        className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--gc-accent)] underline underline-offset-4"
      >
        Back to top
      </a>
    </p>
  );
}
