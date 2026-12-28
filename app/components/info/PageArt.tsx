/*
 * One decorative illustration per page for the hero, in the style of the home page drawing: same halo, same
 * colours, a subject that belongs to the page. Original drawings in inline SVG: no image request, no script,
 * no real logos or emblems. Styles: page-hero.css.
 */
import type { ReactNode } from "react";
import { salaryExamples } from "@/lib/examples";
import { TAX_RULES } from "@/lib/tax";

const paper = "#f4fbf7";
const green = "#0f5c45";
const forest = "#0a3f30";
const line = "#c4dbce";
const mid = "#7fa893";
const edge = "#6fbf9b";
const mint = "#7fe0b4";
const orange = "#f28c28";
const amber = "#ffb259";
const brown = "#7d4300";

/** Rounded bars that stand for lines of text. */
function Lines({ x, y, widths, gap = 14, fill = line, h = 7 }: { x: number; y: number; widths: number[]; gap?: number; fill?: string; h?: number }) {
  return (
    <>
      {widths.map((width, index) => (
        <rect key={index} x={x} y={y + index * gap} width={width} height={h} rx={h / 2} fill={fill} />
      ))}
    </>
  );
}

function Tick({ x, y, size = 1, color = "#fff", width = 3 }: { x: number; y: number; size?: number; color?: string; width?: number }) {
  return (
    <path
      d={`M${x - 6 * size} ${y}l${4 * size} ${4 * size}l${8 * size} ${-9 * size}`}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

/** The round orange sticker that sits on a corner of most drawings. */
function Badge({ x, y, r = 25, children }: { x: number; y: number; r?: number; children: ReactNode }) {
  return (
    <g className="page-art-pop">
      <circle cx={x} cy={y} r={r} fill={orange} />
      {children}
    </g>
  );
}

function Label({ x, y, size = 12, fill = "#fff", children }: { x: number; y: number; size?: number; fill?: string; children: ReactNode }) {
  return (
    <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight="750" fill={fill}>
      {children}
    </text>
  );
}

/* ── Multi-year calculator: three fiscal years, split at 30 June ── */
function MultiYear() {
  const years = [
    { label: "24–25", x: 20, y: 90 },
    { label: "25–26", x: 96, y: 62 },
    { label: "26–27", x: 172, y: 34 },
  ];
  return (
    <>
      <path d="M32 200H238" stroke={mint} strokeWidth="4" strokeLinecap="round" />
      {years.map(({ label, x, y }, index) => (
        <g key={label}>
          <rect x={x} y={y} width="78" height="90" rx="12" fill={paper} />
          <path d={`M${x} ${y + 26}V${y + 12}a12 12 0 0 1 12-12h54a12 12 0 0 1 12 12v14z`} fill={index === 2 ? orange : green} />
          <path d={`M${x + 22} ${y - 6}v14M${x + 56} ${y - 6}v14`} stroke="#fff" strokeWidth="4" strokeLinecap="round" />
          <Label x={x + 39} y={y + 52} size={17} fill={forest}>
            {label}
          </Label>
          {[0, 1, 2, 3].map((dot) => (
            <rect key={dot} x={x + 13 + dot * 14} y={y + 65} width="9" height="9" rx="3" fill={dot < 3 ? line : mid} />
          ))}
          <path d={`M${x + 39} ${y + 90}V200`} stroke="#fff" strokeOpacity="0.35" strokeWidth="2" strokeDasharray="3 5" />
          <circle cx={x + 39} cy="200" r="7" fill={forest} stroke={mint} strokeWidth="3" />
        </g>
      ))}
      <g className="page-art-pop">
        <rect x="76" y="212" width="42" height="17" rx="8.5" fill={orange} />
        <Label x={97} y={224} size={10} fill={forest}>
          30 Jun
        </Label>
      </g>
    </>
  );
}

/* ── Income tax slabs: the FY 2026–27 salaried rates as steps (read from lib/tax.ts) ── */
function Slabs() {
  const rates = TAX_RULES["2026"].rates.map((rate) => Math.round(rate * 100));
  return (
    <>
      <path d="M22 198H252" stroke="#fff" strokeOpacity="0.35" strokeWidth="2" />
      {rates.map((rate, index) => {
        const height = 14 + rate * 3.7;
        const x = 28 + index * 27.5;
        return (
          <g key={rate}>
            <rect x={x} y={196 - height} width="22" height={height} rx="5" fill={index === rates.length - 1 ? orange : index % 2 ? edge : paper} />
            <Label x={x + 11} y={190 - height} size={10}>
              {rate}%
            </Label>
          </g>
        );
      })}
      <Badge x={58} y={62}>
        <Label x={58} y={69} size={20}>
          %
        </Label>
      </Badge>
      <Label x={137} y={218} size={11}>
        FY 2026–27
      </Label>
    </>
  );
}

/* ── Tax guides: four guides on a shelf ── */
function Guides() {
  return (
    <>
      <rect x="30" y="186" width="212" height="10" rx="5" fill={edge} />
      <g transform="translate(-22 0)">
        <rect x="56" y="66" width="44" height="120" rx="8" fill={paper} />
        <rect x="56" y="84" width="44" height="12" fill={green} />
        <Lines x={66} y={112} widths={[24, 18]} gap={13} />
        <Label x={78} y={170} size={15} fill={forest}>
          1
        </Label>
      </g>
      <g transform="translate(-22 0)">
        <rect x="106" y="46" width="46" height="140" rx="8" fill={amber} />
        <rect x="106" y="66" width="46" height="12" fill={brown} />
        <Lines x={116} y={96} widths={[26, 20]} gap={13} fill="#fff1de" />
        <Label x={129} y={170} size={15} fill={brown}>
          2
        </Label>
      </g>
      <g>
        <rect x="136" y="58" width="44" height="128" rx="8" fill={green} stroke={edge} strokeWidth="2" />
        <rect x="136" y="78" width="44" height="12" fill={mint} />
        <Lines x={146} y={106} widths={[24, 18]} gap={13} fill={edge} />
        <Label x={158} y={170} size={15}>
          3
        </Label>
      </g>
      <g transform="translate(20 0) rotate(14 190 186)">
        <rect x="164" y="74" width="42" height="112" rx="8" fill={forest} stroke={edge} strokeWidth="2" />
        <rect x="164" y="92" width="42" height="11" fill={mint} />
        <Lines x={174} y={118} widths={[22, 16]} gap={13} fill={edge} />
        <Label x={185} y={170} size={15}>
          4
        </Label>
      </g>
      <path className="page-art-pop" d="M99 46v44l8-8l8 8V46z" fill={orange} />
      <Badge x={212} y={58}>
        <path d="M200 52c6-3 9-2 12 1c3-3 6-4 12-1v15c-6-3-9-2-12 1c-3-3-6-4-12-1zM212 53v15" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
      </Badge>
    </>
  );
}

/* ── The tax system: one authority, the places the money comes from ── */
function GuideSystem() {
  return (
    <>
      <path d="M135 96v26M55 150v-28h160v28M135 122v28" fill="none" stroke={mint} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M92 44l43-24l43 24z" fill={orange} />
      <rect x="96" y="48" width="78" height="8" rx="3" fill={paper} />
      {[104, 122, 140, 158].map((x) => (
        <rect key={x} x={x} y="59" width="8" height="24" rx="2" fill={paper} />
      ))}
      <rect x="92" y="86" width="86" height="8" rx="3" fill={paper} />
      {[22, 102, 182].map((x) => (
        <rect key={x} x={x} y="150" width="66" height="52" rx="12" fill={paper} />
      ))}
      <rect x="39" y="164" width="32" height="24" rx="5" fill={green} />
      <rect x="57" y="171" width="18" height="10" rx="3" fill={amber} />
      <path d="M118 176l17-15l17 15v14h-34z" fill={green} />
      <circle cx="215" cy="176" r="16" fill={green} />
      <Label x={215} y={181} size={13}>
        Rs
      </Label>
      <Badge x={216} y={56}>
        <Label x={216} y={65} size={24}>
          %
        </Label>
      </Badge>
    </>
  );
}

/* ── How slabs work: the page's worked example, one salary cut into its slab parts ── */
function GuideSlabs() {
  const slabs = salaryExamples[2].slabs; // Rs. 200,000 a month
  const heights = [44, 44, 66, 30];
  const fills = [paper, "#cdeede", edge, orange];
  const tops = heights.reduce<number[]>((list, height) => [...list, (list.at(-1) ?? 206) - height], []);
  return (
    <>
      <Label x={96} y={16} size={11}>
        Rs. 2,400,000
      </Label>
      {slabs.map((slab, index) => (
        <g key={slab.rate}>
          <rect x="52" y={tops[index] + 2} width="88" height={heights[index] - 3} rx="7" fill={fills[index]} />
          <Label x={96} y={tops[index] + heights[index] / 2 + 4} size={11.5} fill={forest}>
            {slab.income >= 1_000_000 ? `${slab.income / 1_000_000}M` : `${slab.income / 1000}k`}
          </Label>
          <path d={`M146 ${tops[index] + heights[index] / 2}h26`} stroke={mint} strokeWidth="2.5" strokeDasharray="2 6" strokeLinecap="round" />
          <rect x="176" y={tops[index] + heights[index] / 2 - 12} width="50" height="24" rx="12" fill={index === 3 ? orange : forest} stroke={edge} strokeWidth="1.5" />
          <Label x={201} y={tops[index] + heights[index] / 2 + 4.5}>{slab.rate}%</Label>
        </g>
      ))}
    </>
  );
}

/* ── Deductions and credits: a receipt with amounts taken off ── */
function Deductions() {
  return (
    <>
      <path d="M62 30h112a10 10 0 0 1 10 10v166l-16-9l-16 9l-17-9l-16 9l-17-9l-16 9l-16-9l-16 9V40a10 10 0 0 1 10-10z" fill={paper} />
      <rect x="72" y="48" width="66" height="10" rx="5" fill={green} />
      {[78, 104, 130].map((y) => (
        <g key={y}>
          <circle cx="78" cy={y + 4} r="7" fill="#e3f1e9" />
          <path d={`M74 ${y + 4}h8`} stroke={green} strokeWidth="2.5" strokeLinecap="round" />
          <rect x="92" y={y} width="40" height="8" rx="4" fill={line} />
          <rect x="144" y={y} width="28" height="8" rx="4" fill={mid} />
        </g>
      ))}
      <path d="M72 156h100" stroke={line} strokeWidth="2" strokeDasharray="4 5" />
      <rect x="72" y="168" width="42" height="9" rx="4.5" fill={green} />
      <rect x="130" y="165" width="42" height="15" rx="7.5" fill={orange} />
      <g className="page-art-pop">
        <circle cx="197" cy="118" r="34" fill={forest} stroke={mint} strokeWidth="3" />
        <Tick x={197} y={119} size={1.8} color={mint} width={5} />
      </g>
      <Badge x={58} y={186}>
        <path d="M47 186h22" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
      </Badge>
    </>
  );
}

/* ── Filing a return: the form, its steps and the due date ── */
function Filing() {
  return (
    <>
      <rect x="54" y="24" width="132" height="182" rx="14" fill={paper} />
      <rect x="72" y="42" width="70" height="10" rx="5" fill={green} />
      <rect x="72" y="60" width="46" height="7" rx="3.5" fill={mid} />
      {[82, 112, 142].map((y, index) => (
        <g key={y}>
          <rect x="72" y={y} width="20" height="20" rx="6" fill={index < 2 ? green : "#e3f1e9"} />
          {index < 2 ? <Tick x={82} y={y + 11} size={0.8} width={2.5} /> : null}
          <rect x="100" y={y + 3} width="66" height="6" rx="3" fill={line} />
          <rect x="100" y={y + 13} width="40" height="5" rx="2.5" fill={line} />
        </g>
      ))}
      <rect x="72" y="174" width="96" height="20" rx="10" fill={orange} />
      <rect x="100" y="181" width="40" height="6" rx="3" fill="#fff" />
      <g className="page-art-pop">
        <circle cx="206" cy="82" r="33" fill={forest} stroke={mint} strokeWidth="3" />
        <path d="M206 100V68M192 81l14-14l14 14" fill="none" stroke={mint} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="page-art-pop">
        <rect x="168" y="158" width="76" height="50" rx="11" fill="#fff" />
        <path d="M168 176v-7a11 11 0 0 1 11-11h54a11 11 0 0 1 11 11v7z" fill={orange} />
        <Label x={206} y={198} size={14} fill={forest}>
          30 Sep
        </Label>
      </g>
    </>
  );
}

/* ── FAQs: a question and its answer ── */
function Faqs() {
  return (
    <>
      <path d="M38 40h108a16 16 0 0 1 16 16v58a16 16 0 0 1-16 16H84l-30 24v-24H38a16 16 0 0 1-16-16V56a16 16 0 0 1 16-16z" fill={paper} />
      <Label x={92} y={109} size={68} fill={green}>
        ?
      </Label>
      <g className="page-art-pop">
        <path d="M124 100h110a16 16 0 0 1 16 16v54a16 16 0 0 1-16 16h-14v22l-28-22h-68a16 16 0 0 1-16-16v-54a16 16 0 0 1 16-16z" fill={forest} stroke={edge} strokeWidth="2" />
        <Lines x={126} y={120} widths={[96, 106, 70]} gap={17} fill={edge} h={8} />
        <circle cx="218" cy="165" r="12" fill={mint} />
        <Tick x={218} y={166} size={0.85} color={forest} />
      </g>
      <Badge x={202} y={56}>
        <Label x={202} y={64} size={22}>
          !
        </Label>
      </Badge>
    </>
  );
}

/* ── Tax news: a front page and a new-item signal ── */
function News() {
  return (
    <>
      <g transform="rotate(6 150 120)">
        <rect x="76" y="44" width="150" height="160" rx="12" fill={edge} fillOpacity="0.55" />
      </g>
      <rect x="42" y="36" width="160" height="170" rx="14" fill={paper} />
      <rect x="58" y="52" width="128" height="26" rx="6" fill={green} />
      <Label x={122} y={70} size={14}>
        TAX NEWS
      </Label>
      <rect x="58" y="90" width="60" height="46" rx="6" fill="#e3f1e9" />
      <path d="M64 128l14-12l12 7l20-24" fill="none" stroke={green} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <Lines x={128} y={92} widths={[58, 50, 58, 36]} gap={13} />
      <Lines x={58} y={148} widths={[128, 116, 128, 82]} gap={13} />
      <Badge x={212} y={50}>
        <path d="M201 56h22c-3-3-4-6-4-11a7 7 0 0 0-14 0c0 5-1 8-4 11zM208 61a4 4 0 0 0 8 0" fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </Badge>
      <path d="M240 24c8 7 11 15 11 24M185 24c-7 7-10 14-10 22" fill="none" stroke={mint} strokeWidth="3.5" strokeLinecap="round" />
    </>
  );
}

/* ── Blog: a stack of articles and a search glass ── */
function Blog() {
  return (
    <>
      <g transform="rotate(-7 110 120)">
        <rect x="44" y="40" width="130" height="164" rx="14" fill={edge} fillOpacity="0.55" />
      </g>
      <rect x="62" y="30" width="146" height="176" rx="14" fill={paper} />
      <rect x="78" y="46" width="114" height="54" rx="8" fill="#e3f1e9" />
      <path d="M86 92l28-24l18 14l24-28l28 38" fill="none" stroke={green} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="78" y="112" width="78" height="10" rx="5" fill={green} />
      <Lines x={78} y={134} widths={[114, 96, 110, 70]} gap={15} />
      <g className="page-art-pop">
        <path d="M214 172l26 28" stroke={amber} strokeWidth="14" strokeLinecap="round" />
        <circle cx="196" cy="152" r="30" fill="#e3f1e9" fillOpacity="0.92" stroke={orange} strokeWidth="8" />
        <Lines x={182} y={142} widths={[28, 22]} gap={13} fill={green} />
      </g>
    </>
  );
}

/* ── A blog post: an open article with a highlighted answer, a small table and a calculator ── */
function Article() {
  return (
    <>
      <rect x="40" y="26" width="150" height="182" rx="14" fill={paper} />
      <rect x="56" y="42" width="84" height="11" rx="5.5" fill={green} />
      <Lines x={56} y={62} widths={[118, 96]} gap={13} />
      <rect x="56" y="92" width="118" height="40" rx="8" fill="#e3f1e9" stroke={edge} strokeWidth="2" />
      <rect x="64" y="101" width="5" height="22" rx="2.5" fill={orange} />
      <Lines x={76} y={102} widths={[88, 70]} gap={12} fill={mid} />
      <g>
        {[0, 1, 2].map((row) => (
          <g key={row}>
            <rect x="56" y={144 + row * 18} width="54" height="12" rx="4" fill={row === 0 ? green : line} />
            <rect x="116" y={144 + row * 18} width="58" height="12" rx="4" fill={row === 0 ? green : "#e3f1e9"} />
          </g>
        ))}
      </g>
      <g className="page-art-pop">
        <rect x="170" y="108" width="68" height="88" rx="12" fill={forest} stroke={mint} strokeWidth="4" />
        <rect x="180" y="118" width="48" height="18" rx="4" fill={mint} />
        {[0, 1, 2].map((row) =>
          [0, 1, 2].map((col) => (
            <rect key={`${row}-${col}`} x={180 + col * 17} y={144 + row * 16} width="12" height="10" rx="3" fill={row === 2 && col === 2 ? orange : edge} />
          )),
        )}
      </g>
      <Badge x={196} y={48}>
        <Tick x={196} y={49} size={1.4} width={4} />
      </Badge>
    </>
  );
}

/* ── About: looking closely at a salary slip ── */
function About() {
  return (
    <>
      <g transform="rotate(-6 100 115)">
        <rect x="40" y="30" width="128" height="170" rx="14" fill={paper} />
        <rect x="56" y="48" width="62" height="10" rx="5" fill={green} />
        <Lines x={56} y={72} widths={[96, 80, 96, 66, 90]} gap={18} h={8} />
        <rect x="56" y="168" width="96" height="18" rx="9" fill="#e3f1e9" />
        <rect x="108" y="171" width="38" height="12" rx="6" fill={orange} />
      </g>
      <g className="page-art-pop">
        <path d="M194 164l34 36" stroke={amber} strokeWidth="15" strokeLinecap="round" />
        <circle cx="166" cy="130" r="48" fill={forest} stroke={mint} strokeWidth="7" />
        <Label x={166} y={142} size={34}>
          Rs
        </Label>
      </g>
      <Badge x={204} y={52}>
        <Tick x={204} y={53} size={1.4} width={4} />
      </Badge>
    </>
  );
}

/* ── Contact: a letter on its way ── */
function Contact() {
  return (
    <>
      <path d="M16 62c30-34 62-38 92-22" fill="none" stroke={mint} strokeWidth="3.5" strokeDasharray="2 9" strokeLinecap="round" />
      <path d="M112 22l34 14l-34 16l7-15z" fill={mint} />
      <path d="M52 112l83-58l83 58z" fill={edge} />
      <rect x="76" y="78" width="118" height="96" rx="10" fill={paper} />
      <rect x="92" y="94" width="54" height="9" rx="4.5" fill={green} />
      <Lines x={92} y={112} widths={[86, 72, 80]} gap={14} />
      <path d="M52 112l83 58l83-58v80a14 14 0 0 1-14 14H66a14 14 0 0 1-14-14z" fill={forest} stroke={edge} strokeWidth="2" />
      <path d="M56 202l60-48M214 202l-60-48" stroke={edge} strokeWidth="2" />
      <Badge x={212} y={80}>
        <Label x={212} y={88} size={25}>
          @
        </Label>
      </Badge>
    </>
  );
}

/* ── Privacy: a browser window and a lock ── */
function Privacy() {
  return (
    <>
      <rect x="30" y="40" width="178" height="142" rx="14" fill={paper} />
      <path d="M30 68V54a14 14 0 0 1 14-14h150a14 14 0 0 1 14 14v14z" fill={edge} />
      {[46, 60, 74].map((x, index) => (
        <circle key={x} cx={x} cy="54" r="4.5" fill={index === 0 ? orange : "#fff"} />
      ))}
      <Lines x={46} y={86} widths={[92, 72, 86, 60, 78]} gap={17} h={8} />
      <g className="page-art-pop">
        <path d="M184 80l52 18v38c0 36-22 58-52 70c-30-12-52-34-52-70V98z" fill={forest} stroke={mint} strokeWidth="4" strokeLinejoin="round" />
        <rect x="164" y="136" width="40" height="32" rx="7" fill="#fff" />
        <path d="M172 136v-9a12 12 0 0 1 24 0v9" fill="none" stroke="#fff" strokeWidth="5" />
        <circle cx="184" cy="150" r="4.5" fill={green} />
        <path d="M184 152v8" stroke={green} strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </>
  );
}

/* ── Terms: the agreement and a pair of scales ── */
function Terms() {
  return (
    <>
      <rect x="40" y="28" width="132" height="178" rx="14" fill={paper} />
      <rect x="58" y="46" width="72" height="10" rx="5" fill={green} />
      {[72, 100, 128].map((y, index) => (
        <g key={y}>
          <circle cx="65" cy={y + 8} r="8" fill="#e3f1e9" />
          <Label x={65} y={y + 12} size={10} fill={green}>
            {index + 1}
          </Label>
          <Lines x={80} y={y + 1} widths={[74, 54]} gap={11} h={6} />
        </g>
      ))}
      <path d="M58 180c8-12 12 8 20-2s10-6 16 0s14-2 22-4" fill="none" stroke={green} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M58 190h74" stroke={mid} strokeWidth="2" />
      <g className="page-art-pop">
        <circle cx="188" cy="128" r="54" fill={forest} stroke={edge} strokeWidth="2" />
        <path d="M188 96v62M172 160h32M160 104h56" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
        <circle cx="188" cy="98" r="5" fill={orange} />
        <path d="M162 106l-13 27h26zM214 106l-13 27h26z" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M148 133a14 10 0 0 0 28 0zM200 133a14 10 0 0 0 28 0z" fill={amber} />
      </g>
    </>
  );
}

/* ── Sitemap: pages branching from the home page ── */
function Sitemap() {
  return (
    <>
      <path d="M135 72v34M55 138v-32h160v32M135 106v32M55 170v18M215 170v18" fill="none" stroke={mint} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="101" y="26" width="68" height="48" rx="12" fill={orange} />
      <path d="M121 52l14-13l14 13M125 50v12h20V50" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      {[22, 102, 182].map((x) => (
        <g key={x}>
          <rect x={x} y="136" width="66" height="36" rx="9" fill={paper} />
          <Lines x={x + 12} y={146} widths={[42, 28]} gap={11} fill={mid} h={6} />
        </g>
      ))}
      {[34, 194].map((x) => (
        <rect key={x} className="page-art-pop" x={x} y="188" width="42" height="26" rx="8" fill={forest} stroke={edge} strokeWidth="2" />
      ))}
    </>
  );
}

/* ── 404: a search that found nothing ── */
function NotFoundArt() {
  return (
    <>
      <path d="M20 190c40 4 36-52 80-48s30 44 70 30" fill="none" stroke={mint} strokeWidth="3.5" strokeDasharray="2 10" strokeLinecap="round" />
      <path d="M170 140l46 48" stroke={amber} strokeWidth="17" strokeLinecap="round" />
      <circle cx="128" cy="100" r="66" fill={paper} stroke={mint} strokeWidth="8" />
      <Label x={128} y={115} size={42} fill={green}>
        404
      </Label>
      <Badge x={216} y={56}>
        <Label x={216} y={65} size={26}>
          ?
        </Label>
      </Badge>
    </>
  );
}

const drawings = {
  multiYear: MultiYear,
  slabs: Slabs,
  guides: Guides,
  guideSystem: GuideSystem,
  guideSlabs: GuideSlabs,
  guideDeductions: Deductions,
  guideFiling: Filing,
  faqs: Faqs,
  news: News,
  blog: Blog,
  article: Article,
  about: About,
  contact: Contact,
  privacy: Privacy,
  terms: Terms,
  sitemap: Sitemap,
  notFound: NotFoundArt,
};

export type ArtName = keyof typeof drawings;

export default function PageArt({ name }: { name: ArtName }) {
  const Drawing = drawings[name];
  return (
    <svg className="page-art" viewBox="0 0 270 232" aria-hidden="true" focusable="false">
      <circle cx="135" cy="116" r="98" fill="#ffffff" fillOpacity="0.07" />
      <circle cx="135" cy="116" r="112" fill="none" stroke="#ffffff" strokeOpacity="0.16" strokeDasharray="3 9" />
      <Drawing />
    </svg>
  );
}
