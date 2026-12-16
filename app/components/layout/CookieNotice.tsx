"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import "./cookie-notice.css";

/** The only thing this notice keeps: that it was accepted. The Privacy Policy says so. */
const KEY = "ftc-cookie-notice";

let closedNow = false; // also covers browsers where storage is blocked
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function isOpen() {
  if (closedNow) return false;
  try {
    return window.localStorage.getItem(KEY) === null;
  } catch {
    return true;
  }
}

function accept() {
  closedNow = true;
  try {
    window.localStorage.setItem(KEY, "accepted");
  } catch {
    // Storage is blocked: the notice stays closed until the page is reloaded.
  }
  listeners.forEach((listener) => listener());
}

/** Bar at the bottom of the screen. The site has no advertising or analytics cookies; Accept only closes the notice. */
export default function CookieNotice() {
  const open = useSyncExternalStore(subscribe, isOpen, () => false);
  if (!open) return null;

  return (
    <section className="cookie-notice" aria-label="Cookie notice">
      <p>
        We do not use advertising or tracking cookies. Pages are saved on your device so they work offline.{" "}
        <Link href="/privacy-policy#cookies">Privacy Policy</Link>
      </p>
      <button type="button" onClick={accept}>
        Accept
      </button>
    </section>
  );
}
