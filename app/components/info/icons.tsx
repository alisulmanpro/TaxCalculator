/*
 * The website's icons (Lucide, https://lucide.dev, ISC licence), by the names the pages use.
 * Decorative: the text beside them carries the meaning.
 * The shapes come from the data-only `lucide` package and are drawn here as plain SVG, so pages that use them in
 * server components send no icon code to the browser. (`lucide-react` did: its base icon is a client component.)
 */
import { createElement } from "react";
import {
  BookOpen,
  Briefcase,
  CalendarDays,
  CalendarRange,
  Calculator,
  ChartColumn,
  CircleCheck,
  CircleHelp,
  CircleX,
  Clock,
  Cookie,
  Copyright,
  Database,
  ExternalLink,
  Eye,
  FileCheck2,
  FileText,
  Globe,
  House,
  Info,
  Link2,
  Lock,
  LogIn,
  Mail,
  MapPin,
  Megaphone,
  Newspaper,
  Printer,
  ReceiptText,
  RefreshCw,
  Scale,
  Send,
  Share2,
  Gift,
  ShieldCheck,
  SlidersHorizontal,
  Table2,
  Target,
  TrendingUp,
  TriangleAlert,
  UserCheck,
  UserRound,
  Wallet,
  Zap,
  type IconNode,
} from "lucide";

const icons = {
  info: Info,
  document: FileText,
  database: Database,
  calculator: Calculator,
  sliders: SlidersHorizontal,
  cookie: Cookie,
  chart: ChartColumn,
  megaphone: Megaphone,
  external: ExternalLink,
  shield: ShieldCheck,
  clock: Clock,
  share: Share2,
  gift: Gift,
  user: UserRound,
  globe: Globe,
  refresh: RefreshCw,
  mail: Mail,
  pin: MapPin,
  check: CircleCheck,
  book: BookOpen,
  scale: Scale,
  alert: TriangleAlert,
  copyright: Copyright,
  link: Link2,
  eye: Eye,
  home: House,
  calendar: CalendarDays,
  calendarRange: CalendarRange,
  wallet: Wallet,
  table: Table2,
  receipt: ReceiptText,
  fileCheck: FileCheck2,
  help: CircleHelp,
  news: Newspaper,
  trending: TrendingUp,
  zap: Zap,
  lock: Lock,
  userCheck: UserCheck,
  briefcase: Briefcase,
  target: Target,
  cross: CircleX,
  login: LogIn,
  printer: Printer,
  send: Send,
} satisfies Record<string, IconNode>;

export type IconName = keyof typeof icons;

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {icons[name].map(([tag, attrs], index) => createElement(tag, { ...attrs, key: index }))}
    </svg>
  );
}
