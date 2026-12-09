import Link from "next/link";
import "./news.css";

/* The pages behind the news, grouped by topic. Link texts say what each page answers (docs/keyword-map.md). */
const topics = [
  {
    title: "Salary tax rates",
    links: [
      { href: "/income-tax-slabs", label: "Income tax slabs for every fiscal year" },
      { href: "/tax-guides/income-tax-slabs", label: "How income tax slabs work" },
      { href: "/", label: "Salary tax calculator for FY 2026–27" },
    ],
  },
  {
    title: "Filing a return",
    links: [
      { href: "/tax-guides/filing-your-tax-return", label: "How to file your income tax return" },
      { href: "/tax-guides/tax-deductions-and-credits", label: "Tax deductions and credits" },
      { href: "/faqs", label: "Income tax questions and answers" },
    ],
  },
  {
    title: "Comparing years",
    links: [
      { href: "/multi-year-calculator", label: "Multi-year salary tax calculator" },
      { href: "/income-tax-slabs#what-changed", label: "What changed from 2025–26 to 2026–27" },
      { href: "/tax-guides", label: "All tax guides" },
    ],
  },
];

export default function NewsTopics() {
  return (
    <section className="ft-band nw-topics" data-tone="tint" aria-labelledby="news-topics">
      <div className="ft-wrap">
        <div className="ft-band-head">
          <h2 id="news-topics">Guides behind these updates</h2>
          <p>Pick a topic to read the rules in full or to work out your own figures.</p>
        </div>
        <ul className="nw-topic-grid">
          {topics.map((topic) => (
            <li key={topic.title}>
              <h3>{topic.title}</h3>
              <ul>
                {topic.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
