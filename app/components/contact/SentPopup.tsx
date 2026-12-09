"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

/** How long the popup stays, and how long it takes to slide away. */
const SHOW_MS = 6000;
const LEAVE_MS = 300;

/**
 * "Message sent" popup. It leaves by itself, can be closed (button or Escape), and waits while the pointer or the
 * keyboard focus is on it. The parent keeps the live region around it, so screen readers hear it appear.
 */
export default function SentPopup({
  text,
  onClose,
  onDismiss,
}: {
  text: string;
  /** Called once it has gone. */
  onClose: () => void;
  /** Called when the close button is pressed, to give the focus somewhere to go. */
  onDismiss: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const remaining = useRef(SHOW_MS);
  const paused = hovered || focused;

  useEffect(() => {
    if (paused || leaving) return;
    const started = Date.now();
    const timer = setTimeout(() => setLeaving(true), remaining.current);
    return () => {
      clearTimeout(timer);
      remaining.current -= Date.now() - started;
    };
  }, [paused, leaving]);

  useEffect(() => {
    if (!leaving) return;
    const timer = setTimeout(onClose, LEAVE_MS);
    return () => clearTimeout(timer);
  }, [leaving, onClose]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLeaving(true);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div
      className="cf-popup dk-panel"
      data-leaving={leaving || undefined}
      data-paused={paused || undefined}
      style={{ "--cf-show": `${SHOW_MS}ms` } as CSSProperties}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      <span className="cf-popup-tick" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </span>
      <div>
        <p className="cf-popup-title">Message sent</p>
        <p className="cf-popup-text">{text}</p>
      </div>
      <button
        type="button"
        className="cf-popup-close"
        aria-label="Close"
        onClick={() => {
          onDismiss();
          setLeaving(true);
        }}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
      <span className="cf-popup-timer" aria-hidden="true" />
    </div>
  );
}
