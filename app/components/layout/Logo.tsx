import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

/**
 * Brand logo. Links home. `footer` puts it on a white chip for the dark footer.
 * public/logo-header.webp is a small copy of public/logo.png: the Worker has no image optimiser, so next/image
 * would send the full-size file to every visitor.
 */
export function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <Link href="/" className={footer ? "footer-logo" : "brand-logo"} aria-label={`${site.name} – home`}>
      <Image src="/logo-header.webp" alt={site.name} width={380} height={130} unoptimized priority={!footer} />
    </Link>
  );
}
