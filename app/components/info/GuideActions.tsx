"use client";

import { useState } from "react";
import { Icon } from "./icons";

/*
 * The two buttons of a guide that need the browser: print only its checklists, and share its address.
 * Nothing is stored or sent anywhere by this code.
 */

export function PrintButton({ className, label = "Print checklist" }: { className?: string; label?: string }) {
  function printChecklist() {
    const root = document.documentElement;
    // The print styles (filing-guide.css) keep only the .fr-print blocks while this attribute is set.
    root.dataset.print = "checklist";
    window.addEventListener("afterprint", () => delete root.dataset.print, { once: true });
    window.print();
  }

  return (
    <button type="button" className={className} onClick={printChecklist}>
      <Icon name="printer" size={17} />
      {label}
    </button>
  );
}

export function ShareButton({ className, title, url }: { className?: string; title: string; url: string }) {
  const [status, setStatus] = useState("");

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        // Closing the share sheet is not an error. Anything else falls back to copying the link.
        if ((error as Error).name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setStatus("Link copied");
    } catch {
      setStatus("Copy the address bar");
    }
    window.setTimeout(() => setStatus(""), 3000);
  }

  return (
    <>
      <button type="button" className={className} onClick={share}>
        <Icon name="share" size={17} />
        {status || "Share"}
      </button>
      <span className="sr-only" role="status">
        {status}
      </span>
    </>
  );
}
