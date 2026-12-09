"use client";

import { useEffect, useState } from "react";

const SHOW_AFTER = 1400;

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [lifted, setLifted] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > SHOW_AFTER);
    }
    function onBar() {
      setLifted(Boolean(document.querySelector("[data-sticky-actions]")));
    }

    onScroll();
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
      className={`fixed right-4 z-20 inline-flex size-10 items-center justify-center rounded-full bg-[var(--gc-gold)] text-[var(--gc-accent)] shadow-[0_6px_16px_rgba(59,42,26,0.16)] transition-opacity duration-200 motion-reduce:transition-none print:hidden sm:size-12 ${
        lifted ? "bottom-28" : "bottom-[max(1rem,env(safe-area-inset-bottom))]"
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
