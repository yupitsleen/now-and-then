import type { ReactNode } from "react";
import type { LocationId } from "../../config/locations";

// Drawn rather than emoji: Windows shows flag emoji as two letters.
const PALESTINE_FLAG = (
  <>
    <path fill="#000" d="M0 0h60v10H0z" />
    <path fill="#fff" d="M0 10h60v10H0z" />
    <path fill="#009639" d="M0 20h60v10H0z" />
    <path fill="#ed2e38" d="M0 0l20 15L0 30z" />
  </>
);

const FLAGS: Record<LocationId, ReactNode> = {
  gaza: PALESTINE_FLAG,
  "west-bank": PALESTINE_FLAG,
  lebanon: (
    <>
      <path fill="#ed1c24" d="M0 0h60v30H0z" />
      <path fill="#fff" d="M0 7.5h60v15H0z" />
      <path fill="#00a651" d="M30 8l3.5 4h-2l3.5 3.5h-2l4 4h-6V22h-2v-2.5h-6l4-4h-2l3.5-3.5h-2z" />
    </>
  ),
  cuba: (
    <>
      <path fill="#002a8f" d="M0 0h60v30H0z" />
      <path fill="#fff" d="M0 6h60v6H0zM0 18h60v6H0z" />
      <path fill="#cb1515" d="M0 0l26 15L0 30z" />
      <path fill="#fff" d="M8.7 10l2.9 9.1-7.7-5.6h9.5l-7.7 5.6z" />
    </>
  ),
  ukraine: (
    <>
      <path fill="#0057b7" d="M0 0h60v15H0z" />
      <path fill="#ffd700" d="M0 15h60v15H0z" />
    </>
  ),
};

/** Small flag for a location. Decorative: the name is always beside it or in the label. */
export function FlagIcon({ location }: { location: LocationId }) {
  return (
    <svg
      viewBox="0 0 60 30"
      className="w-6 h-3 flex-shrink-0 ring-1 ring-white/30"
      aria-hidden="true"
      data-flag={location}
    >
      {FLAGS[location]}
    </svg>
  );
}
