import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/app/components/seo/JsonLd";
import PageHero from "@/app/components/info/PageHero";
import LegalDocument, { type DocSection } from "@/app/components/info/LegalDocument";
import { PrintButton, ShareButton } from "@/app/components/info/GuideActions";
import { Callout, CtaBand, ExternalLink } from "@/app/components/info/parts";
import RelatedPages from "@/app/components/info/RelatedPages";
import { Icon, type IconName } from "@/app/components/info/icons";
import RelatedNews from "@/app/components/news/RelatedNews";
import { filingFaqs } from "@/lib/faqs";
import { filingLinks, financeAct2026Url } from "@/lib/official-sources";
import { articleJsonLd, infoPageJsonLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl, longDate, pageDates, pages } from "@/lib/site";
import { calculateTax, TAX_RULES } from "@/lib/tax";
import "./filing-guide.css";

/*
 * The filing guide for Tax Year 2026 (return for 1 July 2025 to 30 June 2026).
 *
 * WHEN THE TEXT CHANGES: update `pageDates.guideFiling` in lib/site.ts (shown in the hero and written to the
 * sitemap). Keep the section ids: news items and search results link to them.
 *
 * TIME-SENSITIVE: the penalty steps in LATE_STEPS and the notice at the top say which dates have passed.
 * They are written by hand: update them after 31 December 2026 and again after 31 January 2027.
 */

export const metadata: Metadata = pageMetadata("guideFiling");

/** The return in this guide is for Tax Year 2026: lib/tax.ts names a year by the calendar year it starts in. */
const YEAR = "2025";
const rupees = (value: number) => `Rs ${value.toLocaleString("en-US")}`;
const [taxFreeLimit, secondLimit] = TAX_RULES[YEAR].limits;
const secondRate = `${Math.round(TAX_RULES[YEAR].rates[1] * 100)}%`;
const EXAMPLE_SALARY = 700_000;
const exampleTax = calculateTax({ income: EXAMPLE_SALARY, year: YEAR }).tax;

/** The seven steps on IRIS, as shown in the overview. `href` is where the guide explains each one. */
const FLOW: { href: string; label: string; icon: IconName }[] = [
  { href: "#step-1", label: "Log in to IRIS", icon: "login" },
  { href: "#step-2", label: "Pick the tax year", icon: "calendar" },
  { href: "#step-3", label: "Declare income", icon: "wallet" },
  { href: "#step-4", label: "Claim tax deducted", icon: "receipt" },
  { href: "#wealth", label: "Wealth statement", icon: "scale" },
  { href: "#step-6", label: "Pay through PSID", icon: "database" },
  { href: "#step-7", label: "Submit", icon: "send" },
];

const WHO_MUST_FILE = [
  "Your taxable income is above the tax-free limit.",
  "You were charged to tax in either of the two previous tax years.",
  "You are claiming a loss carried forward.",
  `Your business income is between ${rupees(300_000)} and ${rupees(400_000)}, even if no tax is due on it.`,
  "You own property of 500 square yards or more, a flat within municipal, cantonment or Islamabad limits, or a flat of 2,000 square feet or more in a rating area.",
  "You own a vehicle with an engine above 1,000cc.",
  "You have a National Tax Number (NTN).",
  `Your commercial or industrial electricity bills total more than ${rupees(500_000)} a year.`,
  "You are a resident registered with a chamber of commerce, trade body or professional body, such as the Pakistan Engineering Council, PMDC, a bar council or ICAP.",
  "You have to declare foreign income and assets.",
];

const BENEFITS: { title: string; text: string; icon: IconName }[] = [
  {
    title: "Lower tax on everyday deals",
    text: "People on the Active Taxpayers List pay less withholding tax on things like property, vehicles, bank profit and cash withdrawals.",
    icon: "wallet",
  },
  { title: "Refunds", text: "If more tax was deducted than you owe, your return is how you claim it back.", icon: "refresh" },
  { title: "Proof of income", text: "Banks and visa offices often ask for tax returns.", icon: "fileCheck" },
  {
    title: "Fewer problems",
    text: "You avoid penalties and notices. FBR can also restrict SIMs, utility connections or foreign travel for some people who ignore notices to file.",
    icon: "shield",
  },
];

const DOCUMENTS: [string, string][] = [
  ["Identity", "Your CNIC or NICOP."],
  ["Salary or pension", "Salary certificate, and your employer’s name and NTN or CNIC."],
  ["Bank", "Account number or IBAN, balance on 30 June, profit earned and tax deducted."],
  ["Tax already deducted", "Certificates for tax on salary, bank transactions, phone, vehicle or property."],
  ["Other income", "Rent, capital gains, remittances and business records."],
  ["Assets and loans", "Property, vehicles, gold, investments, cash and any money you owe."],
  ["Last year", "Your previous return and wealth statement, if you filed one."],
];

const KEEP_READY = [
  "Your CNIC (or NICOP)",
  "A mobile SIM registered against your own CNIC",
  "Your own email address",
  "Your home address",
  "Your employer’s name and NTN if you are salaried, or your business name and address if you run a business",
];

const NEW_IN_FORM = [
  "Some old tabs are gone, so the form is shorter.",
  "A new Add Income Source option lets you change your income sources without starting over.",
  "Salary and pension entries now require employer details.",
  "Your own pension now sits under Salary. Only family pension stays under Other Sources.",
  "Final Tax and Exempt are now two separate columns.",
  "Tax already deducted is entered inside each income head.",
  "The wealth statement has two parts instead of three.",
  "Assets are grouped into clear categories.",
];

const WEALTH_TERMS: { label: string; icon: IconName; sign?: { symbol: string; word: string } }[] = [
  { label: "Last year’s net assets", icon: "database" },
  { label: "Income and other money received", icon: "wallet", sign: { symbol: "+", word: "plus" } },
  { label: "Expenses", icon: "receipt", sign: { symbol: "−", word: "minus" } },
  { label: "This year’s net assets", icon: "scale", sign: { symbol: "=", word: "equals" } },
];

/** Worked example of the reconciliation: amounts and the part of the income bar each one covers. */
const EXAMPLE_BARS = [
  { label: "Income", value: 700_000, from: 0, tone: "income" },
  { label: "Assets entered", value: 470_000, from: 0, tone: "assets" },
  { label: "Unreconciled (still to explain)", value: 230_000, from: 470_000, tone: "gap" },
];

const SUBMIT_CHECKS = [
  "The tax year is correct.",
  "Every source of income is added, including bank profit.",
  "Employer details are entered.",
  "Tax already deducted is claimed.",
  "The unreconciled amount in the wealth statement is zero.",
  "Bank accounts, vehicles and gold are listed in the wealth statement.",
  "Any tax payable is paid and the payment shows.",
];

const CASES: { title: string; icon: IconName; text: string; link?: { href: string; label: string } }[] = [
  {
    title: "Salaried employees",
    icon: "briefcase",
    text: "A salaried tax return is usually the simplest. Get your salary certificate, add your employer’s details, enter your yearly salary, adjust the tax already deducted and complete the wealth statement. If you changed jobs, include salary and tax from every employer.",
    link: { href: "/", label: "Estimate your salary tax" },
  },
  {
    title: "Freelancers",
    icon: "globe",
    text: "Freelancer tax filing matters even when your bank has already deducted tax on money received from abroad. Keep bank records of every payment. Declare the income under the right head, because IT export receipts follow their own tax rates.",
  },
  {
    title: "Business owners",
    icon: "chart",
    text: "A business tax return needs a Profit and Loss account and a balance sheet. Keep records of sales, expenses, stock and tax deducted. If your accounts are complex, get an accountant to check them.",
  },
  {
    title: "Overseas Pakistanis",
    icon: "pin",
    text: "Start with residency. If you were not in Pakistan for 183 days or more, you will usually answer No to the residency question. Non-residents are generally taxed only on income from Pakistan, such as rent or bank profit.",
  },
];

/** Late filing penalty for Tax Year 2026, counted from the extended due date (31 October 2026). */
const LATE_STEPS = [
  { by: "Filed by 30 November 2026", cut: "75% off", status: "Passed", state: "passed" },
  { by: "Filed by 31 December 2026", cut: "50% off", status: "Open now", state: "open" },
  { by: "Filed by 31 January 2027", cut: "25% off", status: "Later", state: "later" },
  { by: "Filed after that", cut: "No reduction", status: "Full penalty", state: "later" },
];

const ATL_U_STEPS = [
  "File your late return first.",
  "Log in to IRIS with your CNIC and password.",
  "Open Declaration and select Form ATL-U.",
  "Select the tax year of your late return.",
  "Read the undertaking, submit it and complete the verification.",
  "Save the acknowledgement, then check your ATL status by SMS.",
];

const MISTAKES = [
  "Choosing the wrong tax year.",
  "Missing a source of income, such as bank profit.",
  "Leaving out employer details.",
  "Forgetting to claim tax already deducted.",
  "Putting your own pension under Other Sources.",
  "Leaving out bank accounts, vehicles or gold.",
  "Entering made-up expenses just to make the wealth statement balance.",
  "Saving the return but never pressing Submit.",
];

const AFTER: { title: string; text: string; icon: IconName }[] = [
  {
    title: "Check the status",
    text: "A submitted return appears in your completed tasks in IRIS, not in drafts.",
    icon: "eye",
  },
  { title: "Save the acknowledgement", text: "Download your tax return acknowledgement and keep it safe.", icon: "fileCheck" },
  { title: "Keep your records", text: "Keep your payment receipt and records for at least six years.", icon: "document" },
  { title: "Check the ATL", text: "Look for your name on the Active Taxpayers List.", icon: "userCheck" },
];

const SOURCES = [
  { href: filingLinks.iris, name: "FBR IRIS portal", text: "Register, file your return and prepare a PSID." },
  { href: filingLinks.ntn, name: "FBR: apply for NTN", text: "Registration for individuals." },
  { href: filingLinks.irisHelp, name: "IRIS help and user guides", text: "FBR’s own manuals and video tutorials." },
  { href: filingLinks.fileReturn, name: "FBR: file income tax return", text: "What a complete filing includes." },
  { href: filingLinks.dueDates, name: "FBR: income tax due dates", text: "The normal last dates for returns." },
  { href: filingLinks.atl, name: "FBR: check Active Taxpayer status", text: "SMS, online and download options." },
  { href: filingLinks.reviseReturn, name: "FBR: revise a return", text: "How to correct a return you have filed." },
  { href: filingLinks.ordinance, name: "Income Tax Ordinance, 2001", text: "Who must file, penalties and the ATL, on the FBR website." },
  { href: financeAct2026Url, name: "Finance Act, 2026 (PDF)", text: "This year’s changes, including the ATL surcharge." },
  { href: filingLinks.pakistanCode, name: "Pakistan Code", text: "Federal laws published by the Ministry of Law and Justice." },
];

/** The short list kept beside the text on wide screens. */
const SIDE_LINKS = [
  { href: filingLinks.iris, name: "FBR IRIS portal" },
  { href: filingLinks.ntn, name: "Apply for NTN" },
  { href: filingLinks.irisHelp, name: "IRIS user guides" },
  { href: filingLinks.atl, name: "Check ATL status" },
  { href: filingLinks.dueDates, name: "Due dates" },
];

/** A numbered step of the return. */
function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <li id={`step-${n}`}>
      <span className="fr-num" aria-hidden="true">
        {n}
      </span>
      <div className="fr-step-body">
        <h3>
          Step {n}: {title}
        </h3>
        {children}
      </div>
    </li>
  );
}

const sections: DocSection[] = [
  {
    id: "do-you-file",
    title: "Who needs to file an income tax return in Pakistan?",
    navTitle: "Who needs to file",
    icon: "userCheck",
    body: (
      <>
        <p>
          Section 114 of the Income Tax Ordinance, 2001 lists who must file. You need to file a return for Tax Year 2026 if{" "}
          <strong>any</strong> of these apply to you:
        </p>
        <ul className="fr-grid fr-who">
          {WHO_MUST_FILE.map((text) => (
            <li key={text}>
              <Icon name="check" size={18} />
              <span>{text}</span>
            </li>
          ))}
        </ul>
        <Callout title="An exception for some property owners">
          <p>
            Widows, orphans under 25, disabled persons and non-residents do not have to file only because they own certain property.
            Other rules can still apply to them.
          </p>
        </Callout>
        <p>
          Tax deducted from your salary is not the same as filing a return. To see where the tax-free limit sits, read{" "}
          <Link href={pages.guideSlabs.path}>how income tax slabs work</Link>.
        </p>
      </>
    ),
  },
  {
    id: "benefits",
    title: "Benefits of filing an income tax return",
    navTitle: "Why file",
    icon: "target",
    body: (
      <>
        <p>Filing is not just a legal duty. It can save you real money and trouble.</p>
        <ul className="fr-grid fr-cards">
          {BENEFITS.map((item) => (
            <li key={item.title}>
              <span className="ft-icon">
                <Icon name={item.icon} size={20} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: "documents",
    title: "Documents required to file income tax return",
    navTitle: "Documents checklist",
    icon: "document",
    body: (
      <>
        <p>Collect these before you open IRIS. It will save you a lot of back and forth. Tick each one as you get it.</p>
        <div className="fr-print">
          <p className="fr-print-only fr-print-title">Documents for your income tax return (Tax Year 2026)</p>
          <ul className="fr-checklist">
            {DOCUMENTS.map(([name, text]) => (
              <li key={name}>
                <label>
                  <input type="checkbox" />
                  <span>
                    <strong>{name}:</strong> {text}
                  </span>
                </label>
              </li>
            ))}
          </ul>
          <p className="fr-progress" data-total={DOCUMENTS.length} />
          <p className="fr-print-only">{absoluteUrl(pages.guideFiling.path)}</p>
        </div>
        <div className="fr-actions">
          <PrintButton className="fr-btn" />
          <span>Your ticks stay on this screen only. Nothing is saved.</span>
        </div>
      </>
    ),
  },
  {
    id: "register",
    title: "How to register on FBR IRIS portal",
    navTitle: "Register on IRIS",
    icon: "login",
    body: (
      <>
        <div className="fr-key">
          <span className="ft-icon">
            <Icon name="userCheck" size={20} />
          </span>
          <p>
            <strong>For individuals, your 13-digit CNIC is your NTN.</strong> You do not get a separate number. Your NTN
            registration is complete once you sign up on IRIS.
          </p>
        </div>
        <p>
          If you already have an account, skip to <a href="#complete">the filing steps</a>. If not, FBR registration takes only a
          few screens.
        </p>
        <h3>Keep these ready</h3>
        <ul className="fr-grid fr-ready">
          {KEEP_READY.map((text) => (
            <li key={text}>
              <Icon name="check" size={18} />
              <span>{text}</span>
            </li>
          ))}
        </ul>
        <h3>Then follow these steps</h3>
        <ol className="fr-numbered">
          <li>
            <span>
              Open <ExternalLink href={filingLinks.iris}>iris.fbr.gov.pk</ExternalLink> and click the new registration option.
            </span>
          </li>
          <li>
            <span>Enter your CNIC number and personal details.</span>
          </li>
          <li>
            <span>Add your address.</span>
          </li>
          <li>
            <span>Enter your mobile number and email address.</span>
          </li>
          <li>
            <span>Type in the verification codes sent to your phone and email.</span>
          </li>
          <li>
            <span>Set your password. You will get a message confirming your registration.</span>
          </li>
          <li>
            <span>Go back to the portal and log in with your CNIC and password.</span>
          </li>
        </ol>
        <p>
          Having trouble online? You can also register in person at a facilitation counter in an FBR tax office. See{" "}
          <ExternalLink href={filingLinks.ntn}>FBR’s NTN page</ExternalLink>.
        </p>
        <Callout title="Protect your login" tone="warm" icon="lock">
          <p>Use only the official FBR website, and never share your password or verification codes.</p>
        </Callout>
      </>
    ),
  },
  {
    id: "complete",
    title: "How to file income tax return in Pakistan step by step",
    navTitle: "Steps 1–4: your return",
    icon: "sliders",
    body: (
      <>
        <p>
          FBR changed the return form for Tax Year 2026. It looks a lot like last year’s form, but a few changes matter. Even if
          you have filed before, read this part.
        </p>
        <h3>What is new in the 2026 form</h3>
        <ul className="fr-grid fr-new">
          {NEW_IN_FORM.map((text) => (
            <li key={text}>
              <Icon name="zap" size={16} />
              <span>{text}</span>
            </li>
          ))}
        </ul>
        <p>
          FBR has also published <Link href="/tax-news#draft-return-forms-tax-year-2027">draft forms for Tax Year 2027</Link>. They
          are not the form you use for this return.
        </p>

        <ol className="fr-timeline">
          <Step n={1} title="Log in to FBR IRIS">
            <p>
              Go to the <ExternalLink href={filingLinks.iris}>IRIS portal</ExternalLink>, enter your CNIC number and password, and
              log in. You will land on your dashboard.
            </p>
          </Step>
          <Step n={2} title="Select your tax year">
            <p>
              You can open the 2026 return straight from the dashboard. Or go to <strong>Declaration</strong>, choose the original
              return for Tax Year 2026, select it and continue.
            </p>
          </Step>
          <Step n={3} title="Declare your income">
            <p>
              Choose your source of income. IRIS may already have ticked some options, based on tax deducted from your salary,
              rent, bank profit, capital gains or business. Tick any others that apply. A salaried person who also runs a business
              selects both. Students, housewives and others with no income can select <strong>No Income</strong>.
            </p>
            <h4>Answer the residency question</h4>
            <p>
              If you spent 183 days or more in Pakistan during the tax year, you are a resident (section 82), so click{" "}
              <strong>Yes</strong>. Overseas Pakistanis who spent most of the year abroad click <strong>No</strong>. Then click{" "}
              <strong>Start Return Filing</strong>.
            </p>
            <h4>Add your salary</h4>
            <p>
              First click <strong>Employer Details</strong> and enter your employer’s NTN or CNIC. IRIS fetches the name for you.
              Then enter your total salary for the year, plus any allowances or arrears, and click <strong>Calculate</strong>.
            </p>
            <div className="fr-note">
              <p>
                <strong>Employer not registered?</strong> Type 9 eight times, then 8 five times (<code>9999999988888</code>), click
                search and add Unregistered Person.
              </p>
            </div>
            <h4>Add your pension, if you have one</h4>
            <p>
              Enter it in the Salary tab and place it in the <strong>Exempt</strong> column, not under Final Tax. You need the
              former employer’s NTN here too. Family pension (paid to a family member after the pensioner passes away) goes under
              Other Sources. Very large pensions, above {rupees(10_000_000)} a year, can be taxable, so take advice if that is you.
            </p>
            <h4>Add business income</h4>
            <p>
              Fill in the Profit and Loss account. Businesses are broadly of two types: trading or manufacturing, and services.
              Service providers can enter receipts under fee for technical services, or whichever head fits. Then fill in your
              balance sheet.
            </p>
            <h4>Check your tax</h4>
            <p>
              Open <strong>Tax Chargeable</strong>, then <strong>Computation</strong>. For Tax Year 2026, salary up to{" "}
              {rupees(taxFreeLimit)} is tax free. From {rupees(taxFreeLimit)} to {rupees(secondLimit)}, the rate is {secondRate} on
              the amount above {rupees(taxFreeLimit)}. So on a salary of {rupees(EXAMPLE_SALARY)}, the tax is just{" "}
              {rupees(exampleTax)}.
            </p>
            <div className="fr-check-box">
              <p>
                <strong>Earning more?</strong> Choose 2025–26 in our salary tax calculator, or see the{" "}
                <Link href={pages.slabs.path}>income tax slabs</Link>.
              </p>
              <Link className="fr-btn" href="/">
                <Icon name="calculator" size={17} />
                Salary tax calculator
              </Link>
            </div>
          </Step>
          <Step n={4} title="Enter tax deductions and withholding tax">
            <p>If your employer already deducted tax from your salary (section 149), you should get credit for it.</p>
            <ul>
              <li>
                Go to the salary (employment) head and open <strong>Tax Deduction</strong>.
              </li>
              <li>
                Click <strong>Adjustable Tax</strong>. Your salary will already be there.
              </li>
              <li>
                Enter the tax actually deducted and click <strong>Calculate</strong>.
              </li>
            </ul>
            <p>
              If less tax was deducted than you owe, you pay the balance. If more was deducted, enter the real figure so you can
              claim the extra back.
            </p>
            <p>
              Tax linked to a particular income, such as business, is adjusted inside that head. Other withholding taxes are added
              from <strong>Tax Chargeable</strong>, then <strong>Withholding Tax</strong>, under the relevant section. You can also
              read about <Link href={pages.guideDeductions.path}>tax deductions and credits</Link>.
            </p>
          </Step>
        </ol>
      </>
    ),
  },
  {
    id: "wealth",
    title: "Step 5: Complete your wealth statement",
    navTitle: "Step 5: wealth statement",
    icon: "scale",
    body: (
      <>
        <h3>What is a wealth statement in Pakistan?</h3>
        <p>
          A wealth statement is a snapshot of what you own and what you owe on 30 June. It is filed with your return, and resident
          individuals who file must include it. It now has two parts: <strong>Personal Assets and Liabilities</strong>, and{" "}
          <strong>Reconciliation</strong>. Your expenses are now entered inside Reconciliation.
        </p>
        <h3>What to enter</h3>
        <ul>
          <li>
            <strong>Income</strong> fills in by itself. Whatever you entered under each income head, whether normal, exempt or final
            tax, is picked up automatically.
          </li>
          <li>
            <strong>Remittances:</strong> enter the amount, the sender’s name, your relationship and the country. If you sent the
            money to yourself, write your name and “Self”. Enter each sender or country separately.
          </li>
          <li>
            <strong>Inheritance and gifts:</strong> enter the CNIC and details of the person they came from.
          </li>
          <li>
            <strong>Personal expenses:</strong> click the plus button, tick the expense types you need and fill them in.
          </li>
          <li>
            <strong>Net assets of the previous year:</strong> enter the value of savings and assets you already had. Use zero only
            if you truly had none.
          </li>
        </ul>
        <h3>Add your assets</h3>
        <p>
          Add them under <strong>Financial Assets</strong>, <strong>Movable Assets</strong> or <strong>Any Other Asset</strong>:
        </p>
        <ul>
          <li>Bank accounts: add by account number, or search by IBAN so IRIS fetches the account title. Tick the box for a joint or foreign currency account.</li>
          <li>Investments: shares, stocks and bonds.</li>
          <li>Vehicles: registration number, chassis number, make, model and value.</li>
          <li>Household and personal items: TV, fridge, AC, utensils, mobile phone, watch and so on.</li>
          <li>Gold, equipment, animals and cash.</li>
        </ul>

        <h3 id="reconciliation">Wealth reconciliation: make it balance</h3>
        <p>Reconciliation checks that the story adds up:</p>
        <ol className="fr-formula">
          {WEALTH_TERMS.map((term) => (
            <li key={term.label}>
              {term.sign ? (
                <>
                  <span className="fr-op" aria-hidden="true">
                    {term.sign.symbol}
                  </span>
                  <span className="sr-only">{term.sign.word}</span>
                </>
              ) : null}
              <span className="fr-term">
                <Icon name={term.icon} size={20} />
                {term.label}
              </span>
            </li>
          ))}
        </ol>
        <figure className="fr-example">
          <figcaption>
            Example: income of {rupees(700_000)}, assets of {rupees(470_000)}, no earlier assets and no expenses entered
          </figcaption>
          <ul>
            {EXAMPLE_BARS.map((bar) => (
              <li key={bar.label} data-tone={bar.tone}>
                <p>
                  <span>{bar.label}</span>
                  <strong>{rupees(bar.value)}</strong>
                </p>
                <span className="fr-track" aria-hidden="true">
                  <span style={{ marginLeft: `${(bar.from / 700_000) * 100}%`, width: `${(bar.value / 700_000) * 100}%` }} />
                </span>
              </li>
            ))}
          </ul>
        </figure>
        <p>
          IRIS shows {rupees(230_000)} unreconciled. That means something is missing: usually your expenses, or an asset. Enter
          where the money really went, spread across the correct expense heads. <strong>The unreconciled amount should be zero.</strong>
        </p>
        <Callout title="Be honest here" tone="warm">
          <p>
            Money you spent belongs in expenses. Money you saved should show up as cash, bank balance or another asset. If the two
            sides do not match, FBR may ask where the difference came from.
          </p>
        </Callout>
      </>
    ),
  },
  {
    id: "submit",
    title: "Steps 6 and 7: Pay through PSID and submit",
    navTitle: "Steps 6–7: pay and submit",
    icon: "send",
    body: (
      <>
        <ol className="fr-timeline">
          <Step n={6} title="Pay outstanding tax through PSID">
            <p>If you still owe tax:</p>
            <ul>
              <li>Save your return.</li>
              <li>
                Click <strong>Prepare PSID</strong>, then <strong>Generate PSID</strong>.
              </li>
              <li>Print it or note the PSID number.</li>
              <li>Pay through your banking app using the FBR tax payment option.</li>
            </ul>
          </Step>
          <Step n={7} title="Submit your tax return">
            <p>
              Check every figure once more. Make sure the payment shows and the unreconciled amount is zero. Then click{" "}
              <strong>Submit</strong> and complete the PIN verification when IRIS asks for it.
            </p>
          </Step>
        </ol>
        <h3>Check before you press Submit</h3>
        <div className="fr-print">
          <p className="fr-print-only fr-print-title">Before you submit your return</p>
          <ul className="fr-checklist">
            {SUBMIT_CHECKS.map((text) => (
              <li key={text}>
                <label>
                  <input type="checkbox" />
                  <span>{text}</span>
                </label>
              </li>
            ))}
          </ul>
          <p className="fr-progress" data-total={SUBMIT_CHECKS.length} />
        </div>
        <Callout title="Saving is not submitting" tone="warm">
          <p>A saved draft is not a filed return. Submit it, then look for it in your completed tasks.</p>
        </Callout>
      </>
    ),
  },
  {
    id: "filer-status",
    title: "Filer vs non-filer in Pakistan",
    navTitle: "Filer vs non-filer",
    icon: "shield",
    body: (
      <>
        <p>
          A <strong>filer</strong> is someone whose name is on FBR’s Active Taxpayers List (ATL). A <strong>non-filer</strong> is not
          on it.
        </p>
        <div className="ft-table-wrap fr-table">
          <table>
            <caption className="sr-only">Filer and non-filer compared</caption>
            <thead>
              <tr>
                <th scope="col">Point</th>
                <th scope="col">Filer</th>
                <th scope="col">Non-filer</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Name on ATL</th>
                <td>Yes</td>
                <td>No</td>
              </tr>
              <tr>
                <th scope="row">Withholding tax on many transactions</th>
                <td>Lower rates</td>
                <td>Higher rates</td>
              </tr>
              <tr>
                <th scope="row">Risk of notices and restrictions</th>
                <td>Low</td>
                <td>Higher</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Having an NTN alone does not make you a filer. Also, the separate “late filer” rate category was removed from July 2026.
        </p>
        <h3>How to check your filer status on ATL</h3>
        <ul className="fr-grid fr-three">
          <li>
            <h4>By SMS</h4>
            <p>
              Type <code>ATL</code>, a space and your 13-digit CNIC without dashes. Send it to <strong>9966</strong>.
            </p>
          </li>
          <li>
            <h4>Online</h4>
            <p>
              Use the Active Taxpayer verification option on <ExternalLink href={filingLinks.atl}>FBR’s website</ExternalLink>.
            </p>
          </li>
          <li>
            <h4>Download</h4>
            <p>Get the Active Taxpayer List from the FBR website and search for your CNIC.</p>
          </li>
        </ul>
        <p>
          For Azad Jammu and Kashmir, type <code>AJKATL</code> instead of <code>ATL</code>.
        </p>
      </>
    ),
  },
  {
    id: "your-case",
    title: "Income tax return filing for different individuals",
    navTitle: "Your situation",
    icon: "briefcase",
    body: (
      <ul className="fr-grid fr-cards">
        {CASES.map((item) => (
          <li key={item.title}>
            <span className="ft-icon">
              <Icon name={item.icon} size={20} />
            </span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            {item.link ? (
              <p>
                <Link href={item.link.href}>{item.link.label}</Link>
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: "deadline",
    title: "What is the last date to file income tax return in Pakistan?",
    navTitle: "Last date to file",
    icon: "calendar",
    panel: true,
    body: (
      <>
        <p>
          The normal last date for individuals is <strong>30 September</strong> each year. For Tax Year 2026, FBR{" "}
          <Link href="/tax-news#return-deadline-extended-2026">extended it to 15 October and then to 31 October 2026</Link>.
        </p>
        <div className="ft-table-wrap fr-table">
          <table>
            <caption className="sr-only">Last date to file an individual income tax return</caption>
            <thead>
              <tr>
                <th scope="col">Tax year</th>
                <th scope="col">Income earned</th>
                <th scope="col">Last date to file</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">2026</th>
                <td>1 July 2025 to 30 June 2026</td>
                <td>31 October 2026 (extended, now passed)</td>
              </tr>
              <tr>
                <th scope="row">2027</th>
                <td>1 July 2026 to 30 June 2027</td>
                <td>30 September 2027, unless extended</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Missed the 2026 date? You can still file. <a href="#late">See what it costs and how to get back on the ATL</a>.
        </p>
        <Callout title="Check the current notice" tone="warm">
          <p>
            Due dates and procedures can change. Read the latest notices on the{" "}
            <ExternalLink href={filingLinks.fbr}>FBR website</ExternalLink> before you file.
          </p>
        </Callout>
      </>
    ),
  },
  {
    id: "late",
    title: "What happens if you file your tax return late?",
    navTitle: "Late filing and ATL",
    icon: "clock",
    body: (
      <>
        <p>If you missed the date, file as soon as you can. Waiting only makes it costlier.</p>
        <h3>Late filing penalty (section 182)</h3>
        <ul>
          <li>The daily penalty is 0.1% of the tax payable or {rupees(1_000)}, whichever is higher.</li>
          <li>
            The minimum is {rupees(10_000)} if 75% or more of your income is salary, and {rupees(50_000)} for others.
          </li>
          <li>The maximum is 200% of the tax payable.</li>
        </ul>
        <h3>The penalty drops if you file soon after the due date</h3>
        <ol className="fr-penalty">
          {LATE_STEPS.map((step) => (
            <li key={step.by} data-state={step.state}>
              <span className="fr-penalty-cut">{step.cut}</span>
              <span>{step.by}</span>
              <span className="fr-penalty-status">{step.status}</span>
            </li>
          ))}
        </ol>
        <p>
          For Tax Year 2026 the periods are counted from 31 October 2026. If the late form or IRIS problems stopped you, read what
          the <Link href="/tax-news#ombudsman-late-returns-2026">Tax Ombudsman told FBR about extension requests</Link>. It is not a
          new deadline for everyone.
        </p>

        <h3>Getting back on the Active Taxpayers List</h3>
        <p>A late filer is not added to the ATL automatically. An individual can pay a surcharge or submit Form ATL-U.</p>
        <div className="fr-decision">
          <p className="fr-question">Planning to buy a plot, house, flat or shop in the next six months?</p>
          <ul>
            <li>
              <span className="fr-answer-tag">Yes</span>
              <h4>Pay the {rupees(25_000)} surcharge</h4>
              <p>It comes with no property restriction.</p>
            </li>
            <li>
              <span className="fr-answer-tag">No</span>
              <h4>Use Form ATL-U on IRIS</h4>
              <p>No surcharge, but you promise not to buy or acquire property for six months.</p>
            </li>
          </ul>
        </div>
        <p>
          Form ATL-U replaces only the surcharge, <strong>not the late filing penalty</strong>. It was introduced through S.R.O.
          2097(I)/2026 of 10 November 2026.
        </p>
        <Callout title="Before you use Form ATL-U" tone="warm">
          <p>
            You cannot buy or acquire property for six months from the date on your acknowledgement. Selling property you already
            own is not restricted. Even booking a housing society file or paying a token may count, so ask a tax adviser first if
            you are unsure. If you break the promise, the waiver is withdrawn and the surcharge applies.
          </p>
        </Callout>
        <h3>How to submit Form ATL-U on IRIS</h3>
        <ol className="fr-numbered">
          {ATL_U_STEPS.map((text) => (
            <li key={text}>
              <span>{text}</span>
            </li>
          ))}
        </ol>
      </>
    ),
  },
  {
    id: "mistakes",
    title: "Common mistakes to avoid when filing tax returns",
    navTitle: "Common mistakes",
    icon: "alert",
    body: (
      <ul className="fr-grid fr-mistakes">
        {MISTAKES.map((text) => (
          <li key={text}>
            <Icon name="cross" size={18} />
            <span>{text}</span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: "after",
    title: "What to do after submitting your tax return",
    navTitle: "After you submit",
    icon: "fileCheck",
    body: (
      <>
        <ul className="fr-grid fr-cards">
          {AFTER.map((item) => (
            <li key={item.title}>
              <span className="ft-icon">
                <Icon name={item.icon} size={20} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
        <Callout title="Found a mistake? File a revised return" icon="refresh">
          <p>
            You can revise within five years. Within 60 days of filing, approval is generally not needed. After that, you need the
            Commissioner’s approval. See <ExternalLink href={filingLinks.reviseReturn}>FBR’s page on revising a return</ExternalLink>.
          </p>
        </Callout>
      </>
    ),
  },
  {
    id: "sources",
    title: "Official sources and useful links",
    navTitle: "Official sources",
    icon: "link",
    body: (
      <>
        <p>Check rules, dates and amounts against these official pages before you file.</p>
        <ul className="fr-grid fr-sources">
          {SOURCES.map((source) => (
            <li key={source.href}>
              <ExternalLink href={source.href}>{source.name}</ExternalLink>
              <span>{source.text}</span>
            </li>
          ))}
        </ul>
        <p>
          Read <Link href="/about#accuracy">how we check our information</Link>.
        </p>
      </>
    ),
  },
];

export default function FilingReturnPage() {
  const page = pages.guideFiling;
  const updated = pageDates.guideFiling;
  return (
    <main id="main" className="ft-page fr-guide">
      <JsonLd data={infoPageJsonLd("guideFiling", "Home", filingFaqs, "guides")} />
      <JsonLd
        data={articleJsonLd("guideFiling", [
          filingLinks.ordinance,
          filingLinks.dueDates,
          filingLinks.ntn,
          filingLinks.atl,
          filingLinks.reviseReturn,
          financeAct2026Url,
        ])}
      />
      <PageHero
        art="guideFiling"
        eyebrow="Step-by-step tax guide"
        title={page.h1}
        description={page.lead}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: pages.guides.navLabel, href: pages.guides.path },
          { label: page.navLabel },
        ]}
        meta={[
          {
            id: "updated",
            icon: "calendar",
            label: (
              <>
                Updated <time dateTime={updated}>{longDate(updated)}</time>
              </>
            ),
          },
          { id: "workflow", icon: "check", label: "Official IRIS workflow" },
          {
            id: "author",
            icon: "user",
            label: (
              <>
                By <Link href={pages.about.path}>FindTaxCalculator</Link>
              </>
            ),
          },
        ]}
        actions={
          <>
            <a className="ph-button" href={filingLinks.iris} target="_blank" rel="noreferrer noopener">
              Open FBR IRIS
              <Icon name="external" size={17} />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <PrintButton className="ph-button ph-button-ghost" />
            <ShareButton className="ph-button ph-button-ghost" title={page.h1} url={absoluteUrl(page.path)} />
          </>
        }
        warning={
          <>
            <strong>Disclaimer:</strong> This guide is an overview, not tax or legal advice. FindTaxCalculator is not part of the
            FBR and does not file returns. Rules and dates can change, so check FBR IRIS or ask a qualified tax adviser before
            you file.
          </>
        }
      />

      <section className="ft-band fr-overview" aria-labelledby="quick-answer">
        <div className="ft-wrap fr-overview-grid">
          <div className="fr-alert" role="note">
            <Icon name="alert" size={22} />
            <p>
              <strong>The 31 October 2026 deadline has passed, but you can still file.</strong> File by 31 December 2026 and the late
              filing penalty is reduced by 50%.
            </p>
            <a className="fr-btn" href="#late">
              See late filing rules
            </a>
          </div>

          <div className="fr-card fr-answer">
            <h2 id="quick-answer">How do you file a tax return online in Pakistan?</h2>
            <p className="fr-answer-lead">
              Log in to FBR’s IRIS portal with your CNIC, open the return for your tax year, enter your income and the tax already
              deducted, complete your wealth statement, pay any balance and submit.
            </p>
            <p>
              Filing is easier than it looks. Maybe this is your first return, or you just want to know what changed in the form:
              this guide takes you from FBR registration to final submission, one simple step at a time.
            </p>
          </div>

          <div className="fr-card fr-glance">
            <h2>Tax Year 2026 at a glance</h2>
            <dl>
              <div>
                <dt>Income period</dt>
                <dd>1 July 2025 to 30 June 2026</dd>
              </div>
              <div>
                <dt>Where to file</dt>
                <dd>
                  <ExternalLink href={filingLinks.iris}>FBR IRIS portal</ExternalLink>
                </dd>
              </div>
              <div>
                <dt>Due date</dt>
                <dd>30 September 2026, extended to 15 October and then 31 October (now passed)</dd>
              </div>
              <div>
                <dt>Salary with no tax</dt>
                <dd>Up to {rupees(taxFreeLimit)} a year</dd>
              </div>
              <div>
                <dt>Missed the date?</dt>
                <dd>
                  <a href="#late">You can still file</a>
                </dd>
              </div>
            </dl>
          </div>

          <nav className="fr-card fr-journey" aria-labelledby="journey-title">
            <h2 id="journey-title">Your return in 7 steps</h2>
            <p>
              First time? <a href="#register">Register on IRIS</a> and <a href="#documents">collect your documents</a> before step 1.
            </p>
            <ol className="fr-flow">
              {FLOW.map((step, index) => (
                <li key={step.href}>
                  <a href={step.href}>
                    <span className="fr-flow-icon">
                      <Icon name={step.icon} size={20} />
                    </span>
                    <span className="fr-flow-text">
                      <small>Step {index + 1}</small>
                      <strong>{step.label}</strong>
                    </span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      <div className="fr-doc">
        <LegalDocument
          label={page.navLabel}
          sections={sections}
          numbered={false}
          icons
          tocExtra={[{ href: "#faqs", title: "FAQs", icon: "help" }]}
          aside={
            <div className="fr-official">
              <p>Official links</p>
              <ul>
                {SIDE_LINKS.map((link) => (
                  <li key={link.href}>
                    <ExternalLink href={link.href}>
                      <Icon name="external" size={15} />
                      {link.name}
                    </ExternalLink>
                  </li>
                ))}
              </ul>
            </div>
          }
        />
      </div>

      <section className="ft-band fr-faq-band" data-tone="tint" id="faqs" aria-labelledby="faqs-title">
        <div className="ft-wrap fr-faq">
          <div className="fr-faq-head">
            <h2 id="faqs-title">Frequently asked questions</h2>
            <p>Short answers about filing an income tax return in Pakistan.</p>
            <ul>
              <li>
                <Link href={pages.faqs.path}>More income tax FAQs</Link>
              </li>
              <li>
                <Link href={pages.contact.path}>Ask us a question</Link>
              </li>
            </ul>
          </div>
          <div className="ft-faq-group">
            <ol className="ft-faq-list ft-faq-numbered">
              {filingFaqs.map((faq) => (
                <li key={faq.q}>
                  <details>
                    <summary>{faq.q}</summary>
                    <p>{faq.a}</p>
                    {faq.more ? (
                      <p className="ft-faq-more">
                        <Link href={faq.more.href}>{faq.more.label}</Link>
                      </p>
                    ) : null}
                  </details>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <div className="ft-wrap">
        <p className="fr-disclaimer" role="note">
          <Icon name="alert" size={20} />
          <span>
            <strong>Disclaimer:</strong> This guide is general information, not tax or legal advice. FindTaxCalculator is
            independent, is not part of the FBR and does not file returns. Check FBR IRIS or ask a qualified tax adviser before
            you file.
          </span>
        </p>
      </div>

      <RelatedNews path={page.path} />
      <RelatedPages keys={["home", "slabs", "guideSlabs", "guideDeductions", "multiYear", "faqs"]} />
      <CtaBand
        title="Know your estimate before you file"
        text="Use the calculator to estimate the tax on your salary, then compare it with your employer’s statement."
      >
        <Link className="ft-cta-button" href="/">
          Open the calculator
        </Link>
      </CtaBand>
    </main>
  );
}
