const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** A date typed as YYYY-MM-DD, drawn as a calendar leaf. Read aloud as "4 Dec 2026". */
export default function NewsDate({ iso }: { iso: string }) {
  const [year, month, day] = iso.split("-").map(Number);
  return (
    <time className="nw-date" dateTime={iso}>
      <span className="nw-date-day">{day}</span> <span className="nw-date-month">{MONTHS[month - 1]}</span>{" "}
      <span className="nw-date-year">{year}</span>
    </time>
  );
}
