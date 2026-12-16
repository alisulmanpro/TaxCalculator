// The official sources the site points to. Used by the calculator pages, About and the Tax Guides page.
// Logo files are the ones the owner supplied, in public/sources/. Their paths and pixel sizes are written here
// because the Cloudflare Worker has no file system to look them up in.

/** The Finance Act, 2026 as published by the FBR. The salaried rate table is in it; compare it when rates change. */
export const financeAct2026Url = "https://download1.fbr.gov.pk/Docs/20266291261044366FinanceAct2026.pdf";

/** The official pages the filing guide links to. Open each one again when the guide is updated. */
export const filingLinks = {
  iris: "https://iris.fbr.gov.pk/",
  irisHelp: "https://e.fbr.gov.pk/SOP/IRIS/help/index.html",
  ntn: "https://www.fbr.gov.pk/categ/apply-for-ntn/51147/30849/71148",
  fileReturn: "https://fbr.gov.pk/categ/file-income-tax-return/51147/80860/71160",
  reviseReturn: "https://fbr.gov.pk/categ/file-income-tax-return/51147/80860/71161",
  dueDates: "https://fbr.gov.pk/categ/income-tax-due-dates/51147/40846/81148",
  atl: "https://www.fbr.gov.pk/categ/income-tax/51148/30859/71169",
  ordinance: "https://www.fbr.gov.pk/Categ/income-tax-income-tax-ordinance/326",
  fbr: "https://www.fbr.gov.pk/",
  pakistanCode: "https://pakistancode.gov.pk/",
} as const;

/** The table under "Official Sources and Salary Tax Calculation Methodology" on the home page. */
export const methodologySources: { name: string; use: string; href: string }[] = [
  {
    name: "FBR Tax Rate Cards",
    use: "Current and historical rates",
    href: "https://www.fbr.gov.pk/withholding-tax-rate-card/174298/174301",
  },
  {
    name: "FBR Finance Act 2026",
    use: "Current legislation",
    href: "https://fbr.gov.pk/Budget2026-27/FinanceAct.html",
  },
  {
    name: "Income Tax Ordinance 2001",
    // Amended up to 30 June 2026. Newer editions are listed at filingLinks.ordinance.
    use: "Applicable legal provisions",
    href: "https://download1.fbr.gov.pk/Docs/2026724177725705IncomeTaxOrdinanace2001.pdf",
  },
  { name: "FBR IRIS Portal", use: "Official tax filing", href: filingLinks.iris },
];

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
