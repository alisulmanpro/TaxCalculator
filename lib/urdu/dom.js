/*
 * The Urdu view: swaps the English text of the page for the Urdu text of public/i18n/ur.json, and back.
 * React keeps owning every node: only the text inside nodes changes, so nothing is added, moved or removed.
 * Plain JavaScript, so the script that lists untranslated text can run exactly the same rules.
 */

/** Text that is never translated: code, the Arabic verses, and anything marked data-no-translate. */
const SKIP = 'script,style,noscript,code,meta,link,[data-no-translate],[lang="ar"],nextjs-portal';
const ATTRIBUTES = ["placeholder", "aria-label", "title", "alt"];
const NUMBER = /\d+(?:[.,]\d+)*/g;

/**
 * The dictionary key of a piece of text: spaces tidied and every number replaced by {0}, {1}…, so one entry
 * serves "Showing 10 of 16 pages" and "Showing 3 of 3 pages". Returns null for text with no English words.
 */
export function toKey(text) {
  const tidy = text.replace(/\s+/g, " ").trim();
  if (!/[A-Za-z]/.test(tidy.replace(/\b(?:Rs|FY|[KMB])\b/g, ""))) return null;
  const numbers = [];
  const key = tidy.replace(NUMBER, (number) => `{${numbers.push(number) - 1}}`);
  return { key, numbers };
}

/* A range ("2026–27") or an amount ("Rs. 500") would be shown back to front inside right-to-left text. */
const AMOUNT = String.raw`(?:Rs\.\s?)?\d+(?:[.,]\d+)*(?:[KMk%])?`;
const LEFT_TO_RIGHT = new RegExp(String.raw`${AMOUNT}(?:\s?[–-]\s?${AMOUNT})+|Rs\.(?:\s?\d+(?:[.,]\d+)*(?:[KM])?)?`, "g");

/** Marks every range and rupee amount as left-to-right (invisible Unicode isolate characters around it). */
export const keepOrder = (text) => text.replace(LEFT_TO_RIGHT, "\u2066$&\u2069");

/** The Urdu for a piece of English, keeping the spaces around it; null when there is no entry. */
export function translate(text, dictionary) {
  const found = toKey(text);
  if (!found || !Object.hasOwn(dictionary, found.key)) return null;
  const urdu = dictionary[found.key].replace(/\{(\d+)\}/g, (all, index) => found.numbers[index] ?? all);
  return text.match(/^\s*/)[0] + urdu + text.match(/\s*$/)[0];
}

const isText = (node) => node?.nodeType === 3;
/** React separates neighbouring pieces of one sentence with comments in the server HTML. */
const sticks = (node) => node && (node.nodeType === 3 || node.nodeType === 8);

/** The runs of neighbouring text nodes directly inside an element: each run is one piece of a sentence. */
export function textGroups(element) {
  const groups = [];
  let group = [];
  for (const child of element.childNodes) {
    if (isText(child)) group.push(child);
    else if (child.nodeType !== 8 && group.length) {
      groups.push(group);
      group = [];
    }
  }
  if (group.length) groups.push(group);
  return groups;
}

/** Starts translating the whole document; the returned function puts the English back. */
export function startTranslating(dictionary) {
  const texts = new WeakMap(); // text node → { en, ur }
  const attributes = new WeakMap(); // element → { name: { en, ur } }
  const english = (node) => {
    const record = texts.get(node);
    return record && node.data === record.ur ? record.en : node.data;
  };

  function write(node, en, ur) {
    texts.set(node, { en, ur });
    if (node.data !== ur) node.data = ur;
  }

  function doGroup(nodes) {
    const originals = nodes.map(english);
    const urdu = translate(originals.join(""), dictionary);
    nodes.forEach((node, index) =>
      write(node, originals[index], urdu === null ? keepOrder(originals[index]) : index ? "" : keepOrder(urdu)),
    );
  }

  function doAttributes(element) {
    for (const name of ATTRIBUTES) {
      const value = element.getAttribute(name);
      if (value === null) continue;
      const record = attributes.get(element)?.[name];
      const en = record && value === record.ur ? record.en : value;
      const ur = translate(en, dictionary) ?? en;
      attributes.set(element, { ...attributes.get(element), [name]: { en, ur } });
      if (ur !== value) element.setAttribute(name, ur);
    }
  }

  const skipped = (element) => !element || element.closest(SKIP) !== null;

  function doElement(element) {
    if (skipped(element)) return;
    doAttributes(element);
    textGroups(element).forEach(doGroup);
    for (const child of element.children) doElement(child);
  }

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type === "attributes") {
        if (!skipped(mutation.target)) doAttributes(mutation.target);
      } else if (mutation.type === "characterData") {
        const parent = mutation.target.parentElement;
        if (skipped(parent)) continue;
        let first = mutation.target;
        while (sticks(first.previousSibling)) first = first.previousSibling;
        const group = [];
        for (let node = first; sticks(node); node = node.nextSibling) if (isText(node)) group.push(node);
        doGroup(group);
      } else if (!skipped(mutation.target)) {
        textGroups(mutation.target).forEach(doGroup);
        mutation.addedNodes.forEach((node) => node.nodeType === 1 && doElement(node));
      }
    }
    observer.takeRecords(); // our own changes
  });

  doElement(document.documentElement);
  observer.observe(document.documentElement, {
    subtree: true,
    childList: true,
    characterData: true,
    attributes: true,
    attributeFilter: ATTRIBUTES,
  });

  return function restore() {
    observer.disconnect();
    const walker = document.createTreeWalker(document.documentElement, 4 /* text nodes */);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const en = english(node);
      if (node.data !== en) node.data = en;
    }
    for (const element of document.querySelectorAll("*")) {
      for (const [name, { en, ur }] of Object.entries(attributes.get(element) ?? {})) {
        if (element.getAttribute(name) === ur) element.setAttribute(name, en);
      }
    }
  };
}
