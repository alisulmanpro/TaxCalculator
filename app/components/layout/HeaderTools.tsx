"use client";

import { useSyncExternalStore } from "react";
import { getLanguage, getTheme, setLanguage, setTheme, subscribe } from "@/lib/preferences";

/** Right end of the header: English / Urdu buttons and the dark theme button. */
export default function HeaderTools() {
  const language = useSyncExternalStore(subscribe, getLanguage, () => "en" as const);
  const theme = useSyncExternalStore(subscribe, getTheme, () => "light" as const);
  const dark = theme === "dark";

  return (
    <div className="header-tools">
      {/* The two names stay in their own language in both modes. */}
      <div className="lang-switch" role="group" aria-label="Language" data-no-translate>
        <button type="button" lang="en" aria-pressed={language === "en"} aria-label="English" onClick={() => setLanguage("en")}>
          <span className="lang-long">English</span>
          <span className="lang-short">EN</span>
        </button>
        <button type="button" lang="ur" aria-pressed={language === "ur"} aria-label="اردو" onClick={() => setLanguage("ur")}>
          اردو
        </button>
      </div>

      <button
        type="button"
        className="theme-toggle"
        aria-label="Dark theme"
        aria-pressed={dark}
        title={dark ? "Switch to light theme" : "Switch to dark theme"}
        onClick={() => setTheme(dark ? "light" : "dark")}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {dark ? (
            <>
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </>
          ) : (
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
          )}
        </svg>
      </button>
    </div>
  );
}
