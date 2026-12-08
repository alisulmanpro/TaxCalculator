import { sourceLogo, type OfficialSourceId } from "@/lib/official-sources";

/** The logo of an official source. Decorative: the source's name is written next to it. */
export default function SourceMark({ id }: { id: OfficialSourceId }) {
  const logo = sourceLogo(id);
  return (
    <span className="ft-source-logo" data-source={id}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logo.src} alt="" width={logo.width} height={logo.height} loading="lazy" decoding="async" />
    </span>
  );
}
