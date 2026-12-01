export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <circle cx="32" cy="32" r="30" fill="#e23b2b" />
      <circle cx="32" cy="30" r="12" fill="#f3d36b" />
      <path
        d="M10 36c8-2 11-14 14-20 1 8 3 14 11 16-8 2-13 5-18 12-2-3-5-6-7-8z"
        fill="#1f7a3a"
      />
      <path
        d="M54 36c-8-2-11-14-14-20-1 8-3 14-11 16 8 2 13 5 18 12 2-3 5-6 7-8z"
        fill="#2f9a4a"
      />
    </svg>
  );
}
