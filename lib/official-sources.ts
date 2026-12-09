// The official sources the site points to. Used by the calculator pages, About and the Tax Guides page.
// Logo files are the ones the owner supplied, in public/sources/. Their paths and pixel sizes are written here
// because the Cloudflare Worker has no file system to look them up in.

/** The Finance Act, 2026 as published by the FBR. The salaried rate table is in it; compare it when rates change. */
export const financeAct2026Url = "https://download1.fbr.gov.pk/Docs/20266291261044366FinanceAct2026.pdf";

export type OfficialSourceId = "fbr" | "iris" | "pakistan-code";

export const officialSources: {
  id: OfficialSourceId;
  name: string;
  text: string;
  href: string;
  logo: { src: string; width: number; height: number };
}[] = [
  {
    id: "fbr",
    name: "Federal Board of Revenue",
    text: "Pakistan's official source for income tax information, notifications and publications.",
    href: "https://www.fbr.gov.pk/",
    logo: { src: "/sources/fbr.png", width: 532, height: 77 },
  },
  {
    id: "iris",
    name: "FBR IRIS portal",
    text: "The FBR's online system for registration and income tax returns.",
    href: "https://iris.fbr.gov.pk/",
    logo: { src: "/sources/iris.png", width: 148, height: 33 },
  },
  {
    id: "pakistan-code",
    name: "Pakistan Code",
    text: "Federal laws published by the Ministry of Law and Justice, including the Income Tax Ordinance, 2001.",
    href: "https://pakistancode.gov.pk/",
    logo: { src: "/sources/pakistan-code.png", width: 195, height: 224 },
  },
];

export function sourceLogo(id: OfficialSourceId) {
  return officialSources.find((source) => source.id === id)!.logo;
}
