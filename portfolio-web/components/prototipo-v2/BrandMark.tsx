export function BrandMark({
  size = 28,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={`p2-brand-mark ${className}`.trim()}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="1.5" y="1.5" width="29" height="29" className="p2-mark-frame" />
      <path d="M8 7v18h9" className="p2-mark-l" />
      <path
        d="M25 10.5c-2.5-2.6-7-2.6-9.2.5-2.4 3.4-.7 8.5 3.3 9.6 2.3.7 4.5.1 5.9-1.4"
        className="p2-mark-c"
      />
      <circle cx="25" cy="7" r="1.5" className="p2-mark-dot" />
    </svg>
  );
}
