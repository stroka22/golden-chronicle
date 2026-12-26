import type { GoldenId } from "@/lib/rescue-challenge/types";

const pine = "#1f3d2e";
const cranberry = "#8e2c3f";
const gold = "#d9a441";
const goldDeep = "#b8842e";
const cream = "#fcf7ee";
const navy = "#143047";

function Face({
  cx,
  cy,
  scale = 1,
  muzzle = gold,
  earTilt = 0,
}: {
  cx: number;
  cy: number;
  scale?: number;
  muzzle?: string;
  earTilt?: number;
}) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <ellipse cx="-28" cy="6" rx="14" ry="22" fill={goldDeep} transform={`rotate(${-18 + earTilt} -28 6)`} />
      <ellipse cx="28" cy="6" rx="14" ry="22" fill={goldDeep} transform={`rotate(${18 - earTilt} 28 6)`} />
      <circle cx="0" cy="0" r="32" fill={gold} />
      <ellipse cx="0" cy="14" rx="16" ry="12" fill={muzzle} />
      <ellipse cx="0" cy="12" rx="5" ry="3.5" fill={navy} />
      <circle cx="-11" cy="-4" r="3.2" fill={navy} />
      <circle cx="11" cy="-4" r="3.2" fill={navy} />
      <circle cx="-10" cy="-5" r="1" fill={cream} />
      <circle cx="12" cy="-5" r="1" fill={cream} />
      <path d="M-8 20c4 4 12 4 16 0" fill="none" stroke={navy} strokeWidth="1.6" strokeLinecap="round" />
    </g>
  );
}

export function RescuePortrait({
  id,
  name,
  className = "",
}: {
  id: GoldenId;
  name: string;
  className?: string;
}) {
  const label = `${name}, illustrated rescue Golden`;
  if (id === "barnaby") {
    return (
      <svg viewBox="0 0 200 200" role="img" aria-label={label} className={className}>
        <rect width="200" height="200" rx="28" fill="#efe2c4" />
        <ellipse cx="100" cy="168" rx="62" ry="14" fill="rgba(31,61,46,0.12)" />
        <ellipse cx="100" cy="138" rx="48" ry="32" fill={gold} />
        <ellipse cx="58" cy="142" rx="16" ry="22" fill={goldDeep} />
        <ellipse cx="142" cy="142" rx="16" ry="22" fill={goldDeep} />
        <path d="M148 128c18 8 22 28 8 36" fill="none" stroke={goldDeep} strokeWidth="10" strokeLinecap="round" />
        <Face cx={100} cy={78} muzzle="#efe6d2" />
        <ellipse cx="100" cy="92" rx="18" ry="8" fill="#f4efe4" />
        <path d="M78 96c8 6 36 6 44 0" fill="none" stroke="#c4b08a" strokeWidth="3" />
        <circle cx="100" cy="168" r="5" fill={pine} />
      </svg>
    );
  }
  if (id === "sunny") {
    return (
      <svg viewBox="0 0 200 200" role="img" aria-label={label} className={className}>
        <rect width="200" height="200" rx="28" fill="#f3e4b8" />
        <ellipse cx="100" cy="172" rx="58" ry="12" fill="rgba(142,44,63,0.12)" />
        <ellipse cx="96" cy="132" rx="44" ry="30" fill={gold} />
        <path d="M132 118c22-18 28 6 18 22" fill="none" stroke={goldDeep} strokeWidth="11" strokeLinecap="round" />
        <ellipse cx="70" cy="158" rx="10" ry="16" fill={goldDeep} />
        <ellipse cx="118" cy="160" rx="10" ry="16" fill={goldDeep} />
        <Face cx={100} cy={74} earTilt={8} />
        <ellipse cx="100" cy="96" rx="6" ry="8" fill={cranberry} />
        <circle cx="154" cy="150" r="12" fill="#d9a441" />
        <path d="M148 146c4 4 8 4 12 0" fill="none" stroke={cream} strokeWidth="1.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 200 200" role="img" aria-label={label} className={className}>
      <rect width="200" height="200" rx="28" fill="#f6ead0" />
      <ellipse cx="100" cy="170" rx="50" ry="12" fill="rgba(20,48,71,0.1)" />
      <ellipse cx="100" cy="142" rx="36" ry="26" fill={gold} />
      <ellipse cx="72" cy="158" rx="12" ry="10" fill={goldDeep} />
      <ellipse cx="128" cy="158" rx="12" ry="10" fill={goldDeep} />
      <Face cx={100} cy={86} scale={0.86} earTilt={-14} />
      <ellipse cx="78" cy="150" rx="14" ry="11" fill={goldDeep} />
      <ellipse cx="122" cy="150" rx="14" ry="11" fill={goldDeep} />
    </svg>
  );
}
