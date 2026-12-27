"use client";

import { useEffect, useSyncExternalStore } from "react";
import { getLanguage, subscribe } from "@/lib/preferences";
import { startTranslating } from "@/lib/urdu/dom";
import "./urdu.css";

let dictionary: Record<string, string> | null = null;

/**
 * Shows the site in Urdu when the header's Urdu button is chosen. The English pages stay as they are for search
 * engines; the Urdu text (public/i18n/ur.json) is downloaded only by visitors who ask for it.
 */
export default function UrduTranslator() {
  const language = useSyncExternalStore(subscribe, getLanguage, () => "en" as const);

  useEffect(() => {
    if (language !== "ur") return;
    let restore: (() => void) | undefined;
    let cancelled = false;
    const root = document.documentElement;

    (async () => {
      try {
        if (!dictionary) {
          const response = await fetch("/i18n/ur.json");
          if (!response.ok) return;
          dictionary = await response.json();
        }
      } catch {
        return; // offline before the first Urdu visit: the page stays in English
      }
      if (cancelled || !dictionary) return;
      root.lang = "ur";
      root.dir = "rtl";
      restore = startTranslating(dictionary);
    })();

    return () => {
      cancelled = true;
      restore?.();
      root.lang = "en";
      root.removeAttribute("dir");
    };
  }, [language]);

  return null;
}
