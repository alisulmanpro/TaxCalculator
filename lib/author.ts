// The named author / founder shown on /about and in the structured data (lib/seo.ts).
//
// Write only what the person has confirmed: a role, a degree or an employer is added here when he states it
// (for example from his own LinkedIn profile). Never invent qualifications, and never add a professional
// credential (tax adviser, accountant, lawyer) that he does not hold.

export const author = {
  name: "Mohsin Raza",
  /** Shown above the name and used as `jobTitle` in the structured data. */
  role: "Founder",
  /** One line for the structured data. */
  summary: "Full-stack web developer and SEO specialist in Pakistan, and the founder of FindTaxCalculator.com.",
  /** His own LinkedIn profile. A plain link: nothing is loaded from LinkedIn and nothing is sent to it. */
  linkedinUrl: "https://www.linkedin.com/in/mohsin-raza-82583939a/",
  /** One paragraph each. Written from what he supplied; the site's own scope (salaried people) is kept accurate. */
  bio: [
    "Mohsin Raza is a full-stack web developer and SEO specialist in Pakistan who builds high-performance web applications and data-driven search strategies. He is currently studying for a Bachelor's degree in Software Engineering at Virtual University of Pakistan, and he helps businesses and online platforms improve their Google rankings, attract organic traffic and build a strong digital presence.",
    "His work covers backend and frontend web development, technical SEO, Core Web Vitals optimization, structured data (Schema markup) and Generative Engine Optimization (GEO). He has hands-on experience with Python, Django, Next.js, JavaScript and REST APIs, and he combines clean software engineering with practical SEO to fix technical issues, improve site speed and make sites easier to find in search.",
    "He is the founder of FindTaxCalculator.com, built to help salaried people in Pakistan calculate their income tax and take-home pay and understand the tax slabs through fast, free and accessible online calculators.",
  ],
  /** Areas of work shown as tags under the bio and listed as `knowsAbout` in the structured data. */
  focus: [
    "Full-stack web development",
    "Technical SEO",
    "Core Web Vitals",
    "Structured data (Schema markup)",
    "Generative Engine Optimization",
    "Python and Django",
    "Next.js and JavaScript",
    "REST APIs",
  ],
} as const;

/** Two letters for the round mark on the card ("Mohsin Raza" gives "MR"). */
export function authorInitials(name: string = author.name): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]!.toUpperCase())
    .join("");
}
