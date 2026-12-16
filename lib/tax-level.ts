// The colour a tax figure gets on the home page: green (very low), yellow (medium), red (high).

export type TaxLevel = "low" | "mid" | "high";

/** For a tax amount: judged by the share of the salary it takes (percent). */
export const shareLevel = (percent: number): TaxLevel => (percent < 5 ? "low" : percent < 12 ? "mid" : "high");

/** For a slab's rate (percent). */
export const slabLevel = (percent: number): TaxLevel => (percent <= 1 ? "low" : percent <= 20 ? "mid" : "high");
