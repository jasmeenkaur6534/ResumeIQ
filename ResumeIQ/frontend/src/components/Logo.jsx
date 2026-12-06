import { useId } from "react";

export function LogoMark({ size = 40 }) {
  const gid = useId().replace(/:/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2563EB" />
          <stop offset="1" stopColor="#7C5CFF" />
        </linearGradient>
      </defs>
      <path d="M13 5h20a4 4 0 0 1 4 4v30a4 4 0 0 1-4 4H13a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4z" fill="#F1F5FF" stroke="#1E3A8A" strokeWidth="2.4" />
      <circle cx="18" cy="15.5" r="3.6" fill="#1E3A8A" />
      <path d="M11.6 25.5c0-3.6 2.8-5.6 6.4-5.6s6.4 2 6.4 5.6z" fill="#1E3A8A" />
      <rect x="26.5" y="12.5" width="7" height="2.6" rx="1.3" fill="#6B8CFF" />
      <rect x="26.5" y="18" width="5" height="2.6" rx="1.3" fill="#6B8CFF" />
      <rect x="13" y="29" width="15" height="2.6" rx="1.3" fill="#6B8CFF" />
      <rect x="13" y="34.5" width="10" height="2.6" rx="1.3" fill="#6B8CFF" />
      <path d="M4 30C2 43 19 52 38 44" fill="none" stroke={`url(#${gid})`} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M43 42l7 7" stroke="#1E3A8A" strokeWidth="4.4" strokeLinecap="round" />
      <circle cx="35.5" cy="34.5" r="10.5" fill="#fff" stroke="#1E3A8A" strokeWidth="3.2" />
      <text x="35.5" y="38.7" textAnchor="middle" fontFamily="Inter, Arial, Helvetica, sans-serif" fontWeight="800" fontSize="11.5" fill="#1E3A8A" letterSpacing="-0.3">IQ</text>
      <path d="M45 6c.5 3 1.5 4 4.5 4.5-3 .5-4 1.5-4.5 4.5-.5-3-1.5-4-4.5-4.5C43.5 10 44.5 9 45 6z" fill="#3B5BDB" />
      <path d="M51 15c.3 1.7.9 2.3 2.6 2.6-1.7.3-2.3.9-2.6 2.6-.3-1.7-.9-2.3-2.6-2.6 1.7-.3 2.3-.9 2.6-2.6z" fill="#3B5BDB" />
    </svg>
  );
}

export default function Logo({ size = 40, variant = "dark" }) {
  return (
    <span className={`logo ${variant === "light" ? "logo-light" : ""}`}>
      {variant === "light" ? (
        <span className="logo-tile"><LogoMark size={size - 8} /></span>
      ) : (
        <LogoMark size={size} />
      )}
      <span className="logo-name">
        Resume<span className="logo-iq">IQ</span>
      </span>
    </span>
  );
}
