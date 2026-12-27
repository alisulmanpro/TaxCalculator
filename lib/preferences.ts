// The visitor's two display choices: dark theme and Urdu. Each is kept in this browser's local storage
// (the Privacy Policy says so) and nowhere else. Used by the header buttons and the Urdu translator.

export type Theme = "light" | "dark";
export type Language = "en" | "ur";

export const THEME_KEY = "ftc-theme";
export const LANGUAGE_KEY = "ftc-lang";

/** Runs in <head>, before the first paint, so a dark-theme visitor never sees a white flash. */
export const themeScript = `try{if(localStorage.getItem("${THEME_KEY}")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;

const listeners = new Set<() => void>();
// The choice of this visit; also works where storage is blocked.
let theme: Theme | null = null;
let language: Language | null = null;

function read(key: string) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Storage is blocked: the choice lasts until the page is reloaded.
  }
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export const getTheme = (): Theme => (theme ??= read(THEME_KEY) === "dark" ? "dark" : "light");
export const getLanguage = (): Language => (language ??= read(LANGUAGE_KEY) === "ur" ? "ur" : "en");

export function setTheme(next: Theme) {
  theme = next;
  write(THEME_KEY, next);
  if (next === "dark") document.documentElement.dataset.theme = "dark";
  else delete document.documentElement.dataset.theme;
  listeners.forEach((listener) => listener());
}

export function setLanguage(next: Language) {
  language = next;
  write(LANGUAGE_KEY, next);
  listeners.forEach((listener) => listener());
}
