// Writes app/dark.css: the dark theme, derived from every colour in the site's style sheets.
// Run `pnpm theme` after changing a colour in any CSS file (tests/theme.test.ts fails until you do).
//
// Every rule that sets a colour is repeated under html[data-theme="dark"] with the colour converted:
// light surfaces become dark, dark text becomes light, dark green bands and buttons stay. All such rules get the
// same extra specificity, so their order of precedence is exactly that of the light theme.
// Fixes that cannot be derived are written by hand in app/dark-extra.css.
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import postcss from "postcss";

const root = fileURLToPath(new URL("..", import.meta.url));
const PREFIX = 'html[data-theme="dark"]';

const sources = readdirSync(join(root, "app"), { recursive: true, encoding: "utf8" })
  .map((file) => `app/${file.replaceAll("\\", "/")}`)
  .filter((file) => file.endsWith(".css") && !file.startsWith("app/dark"))
  // globals and chrome are loaded first by the layout; the others follow their pages.
  .sort((a, b) => Number(!/app\/(globals|chrome)\.css/.test(a)) - Number(!/app\/(globals|chrome)\.css/.test(b)) || (a < b ? -1 : 1));

const NAMED = { white: "#ffffff", black: "#000000" };
const COLOR = /#[0-9a-fA-F]{3,8}\b|rgba?\([^()]*\)|(?<![-\w])(?:white|black)(?![-\w])/g;

/** "#abc", "#aabbccdd", "rgb(1 2 3 / 0.5)", "rgba(1, 2, 3, .5)" → [r, g, b, a] */
function parse(text) {
  const value = NAMED[text] ?? text;
  if (value.startsWith("#")) {
    let hex = value.slice(1);
    if (hex.length < 6) hex = [...hex].map((c) => c + c).join("");
    const n = (i) => parseInt(hex.slice(i, i + 2), 16);
    return [n(0), n(2), n(4), hex.length === 8 ? n(6) / 255 : 1];
  }
  const parts = value.slice(value.indexOf("(") + 1, -1).split(/[\s,/]+/).filter(Boolean);
  if (parts.length < 3 || parts.slice(0, 3).some((p) => Number.isNaN(parseFloat(p)))) return null;
  const alpha = parts[3] === undefined ? 1 : parts[3].endsWith("%") ? parseFloat(parts[3]) / 100 : parseFloat(parts[3]);
  return [...parts.slice(0, 3).map(Number), alpha];
}

function toHsl([r, g, b]) {
  const [x, y, z] = [r / 255, g / 255, b / 255];
  const max = Math.max(x, y, z);
  const min = Math.min(x, y, z);
  const l = (max + min) / 2;
  const d = max - min;
  if (!d) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = max === x ? ((y - z) / d + 6) % 6 : max === y ? (z - x) / d + 2 : (x - y) / d + 4;
  return [h * 60, s, l];
}

function fromHsl(h, s, l, a) {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  const hex = (v) => Math.round((v + m) * 255).toString(16).padStart(2, "0");
  return a === 1 ? `#${hex(r)}${hex(g)}${hex(b)}` : `rgb(${[r, g, b].map((v) => Math.round((v + m) * 255)).join(" ")} / ${a})`;
}

const luminance = ([r, g, b]) => {
  const lin = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
};

/** The dark-theme colour for one colour, by what it paints. */
export function darken(color, role) {
  const rgba = parse(color);
  if (!rgba) return color;
  const [h, s, l] = toHsl(rgba);
  const a = rgba[3];
  const neutral = s < 0.12 || l > 0.985;

  if (role === "background") {
    // A faint white or black wash (on a dark hero, or a shade) works in both themes.
    if (a < 0.5) return color;
    if (l < 0.72) return color;
    // White cards → a raised surface; the page → the darkest; tints keep their hue, between the two.
    const dark = l > 0.985 ? 0.115 : l > 0.945 ? 0.14 : l > 0.9 ? 0.165 : l > 0.83 ? 0.07 : 0.2;
    const page = l > 0.83 && l <= 0.9;
    return fromHsl(neutral ? 158 : h, neutral ? 0.2 : Math.min(s, page ? 0.3 : 0.4), dark, a);
  }
  if (role === "border") {
    if (a < 0.5) return color;
    if (l > 0.72) return fromHsl(neutral ? 158 : h, Math.min(neutral ? 0.18 : s, 0.3), 0.27, a);
    if (l < 0.3) return fromHsl(h, Math.min(s, 0.55), 0.45, a);
    return color;
  }
  // Text, icons and outlines: anything too dark to read on a dark surface is lifted.
  if (luminance(rgba) > 0.34) return color;
  if (neutral || s < 0.25) return fromHsl(neutral ? 150 : h, neutral ? 0.12 : s, l < 0.12 ? 0.94 : 0.82, a);
  return fromHsl(h, Math.min(s, 0.85), h > 90 && h < 200 ? 0.7 : h > 200 && h < 260 ? 0.77 : 0.72, a);
}

/** property → [property to write, what the colour paints] */
function target(prop) {
  if (prop === "background" || prop === "background-color" || prop === "background-image") return [prop, "background"];
  if (/^border(-(top|right|bottom|left|block|inline)(-(start|end))?)?(-color)?$/.test(prop)) {
    return [prop.endsWith("-color") ? prop : `${prop}-color`, "border"];
  }
  if (prop === "outline" || prop === "outline-color") return ["outline-color", "text"];
  if (["color", "fill", "stroke", "caret-color", "text-decoration-color", "-webkit-text-fill-color"].includes(prop)) return [prop, "text"];
  if (prop === "text-decoration") return ["text-decoration-color", "text"];
  return null;
}

export function buildDarkTheme() {
  const sheets = sources.map((file) => [file, postcss.parse(readFileSync(join(root, file), "utf8"))]);

  // Custom properties that hold a colour, so var(--x) can be converted by what it is used for.
  const vars = new Map();
  for (const [, sheet] of sheets) {
    sheet.walkDecls(/^--/, (decl) => {
      if (!vars.has(decl.prop)) vars.set(decl.prop, decl.value.trim());
    });
  }
  const resolve = (value, depth = 0) =>
    depth > 5
      ? value
      : value.replace(/var\((--[\w-]+)(?:\s*,\s*((?:[^()]|\([^()]*\))*))?\)/g, (all, name, fallback) =>
          vars.has(name) ? resolve(vars.get(name), depth + 1) : fallback ? resolve(fallback, depth + 1) : all,
        );

  function convert(decl) {
    const found = target(decl.prop);
    if (!found) return null;
    let [prop, role] = found;
    const value = resolve(decl.value.trim());
    const colors = value.match(COLOR);
    const keyword = /^(none|transparent|inherit|currentcolor|initial|unset)$/i.exec(value)?.[0];

    if (prop === "background") {
      if (keyword) return { prop: "background-color", value: keyword === "none" ? "transparent" : keyword };
      if (!colors) return null;
      if (value.includes("gradient(") || value.includes("url(")) prop = "background-image";
      else prop = "background-color";
      if (prop === "background-image") {
        // Only the image layers; a plain colour after the last layer is written on its own line.
        const converted = value.replace(COLOR, (c) => darken(c, role));
        const layers = postcss.list.comma(converted);
        const last = layers.at(-1);
        const solid = /^(#[0-9a-f]+|rgb\([^()]*\))$/i.test(last) ? layers.pop() : null;
        return [{ prop, value: layers.join(", ") || "none" }, ...(solid ? [{ prop: "background-color", value: solid }] : [])];
      }
      return { prop, value: darken(colors[0], role) };
    }
    if (!colors) {
      // "inherit", "transparent" or "currentColor" must still win over an earlier converted colour.
      const word = /(?<![-\w])(transparent|inherit|currentcolor)(?![-\w])/i.exec(value)?.[0];
      return word ? { prop, value: word } : null;
    }
    // A shorthand (border, outline, text-decoration) is reduced to its colour.
    if (prop !== decl.prop) return { prop, value: darken(colors[0], role) };
    return { prop, value: value.replace(COLOR, (c) => darken(c, role)) };
  }

  /** A bright orange or amber surface stays bright in the dark theme, so the dark text on it must stay dark. */
  function isBright(decl) {
    if (!/^background(-color)?$/.test(decl.prop)) return false;
    const rgba = parse(resolve(decl.value.trim()));
    if (!rgba || rgba[3] < 1) return false;
    const [h, saturation, lightness] = toHsl(rgba);
    return h > 20 && h < 50 && saturation > 0.6 && lightness > 0.4 && lightness < 0.72;
  }

  const prefix = (selector) => {
    if (/^(:root|html)(?![-\w])/.test(selector)) return selector.replace(/^(:root|html)/, PREFIX);
    return `${PREFIX} ${selector}`;
  };

  function walk(node) {
    const out = [];
    for (const child of node.nodes ?? []) {
      if (child.type === "rule") {
        const bright = child.nodes.some((n) => n.type === "decl" && isBright(n));
        const decls = child.nodes
          .filter((n) => n.type === "decl")
          .flatMap((n) => {
            // On a bright surface the text keeps its light-theme colour.
            const result = bright && n.prop === "color" ? { prop: "color", value: resolve(n.value.trim()) } : convert(n);
            return result ? [result].flat().map((d) => postcss.decl({ ...d, important: n.important })) : [];
          });
        if (decls.length) out.push(postcss.rule({ selectors: child.selectors.map(prefix), nodes: decls }));
      } else if (child.type === "atrule" && ["media", "supports", "layer"].includes(child.name) && child.nodes) {
        if (/\bprint\b/.test(child.params)) continue;
        const inner = walk(child);
        if (inner.length) out.push(postcss.atRule({ name: child.name, params: child.params, nodes: inner }));
      }
    }
    return out;
  }

  let css = "/* GENERATED by scripts/dark-theme.mjs — do not edit. Run `pnpm theme` after a colour change. */\n@media screen {\n";
  for (const [file, sheet] of sheets) {
    const nodes = walk(sheet);
    if (!nodes.length) continue;
    const block = postcss.root({ nodes });
    block.walk((n) => {
      n.raws = n.type === "decl" ? { before: "\n    ", between: ": " } : { before: "\n  ", between: " ", after: "\n  ", semicolon: true };
    });
    css += `\n  /* ${relative(root, join(root, file)).replaceAll("\\", "/")} */${block.toString()}\n`;
  }
  return `${css}}\n`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(join(root, "app/dark.css"), buildDarkTheme());
}
