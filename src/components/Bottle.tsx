export function Bottle({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 120 240" className={className} aria-hidden>
      <rect x="52" y="4" width="16" height="14" rx="2" fill="#111111" />
      <rect x="44" y="16" width="32" height="24" rx="4" fill="#1a1a1a" />
      <rect x="50" y="40" width="20" height="18" fill="#222222" />
      <path
        d="M50 58c0 14-24 20-24 40v112c0 14 12 20 34 20s34-6 34-20V98c0-20-24-26-24-40z"
        fill="#141414"
      />
      <path
        d="M46 104c-6 10-8 28-8 70 8-6 14-8 22-8 2-22 2-44 0-62-6 2-10 2-14 0z"
        fill="#ffffff"
        opacity="0.14"
      />
      <rect x="38" y="112" width="44" height="78" rx="4" fill={label} />
      <circle cx="60" cy="128" r="7" fill="#e23b2b" />
      <circle cx="60" cy="128" r="3" fill="#f3d36b" />
      <text
        x="60"
        y="150"
        textAnchor="middle"
        fill="#fff8ea"
        fontSize="7"
        fontFamily="Georgia, serif"
      >
        HIKARI
      </text>
      <rect x="48" y="158" width="24" height="2" fill="#fff8ea" opacity="0.7" />
    </svg>
  );
}
