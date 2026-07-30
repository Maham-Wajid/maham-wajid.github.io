export function ButterflyAccent({
  className = "",
  size = 48,
  gradientId = "bf-accent",
}: {
  className?: string;
  size?: number;
  gradientId?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={`float-soft opacity-70 ${className}`}
    >
      <path
        d="M32 34c6-10 18-14 22-8 3 5-2 12-10 14 8 3 11 10 7 14-5 5-16 1-19-8-3 9-14 13-19 8-4-4-1-11 7-14C12 38 7 31 10 26c4-6 16-2 22 8Z"
        fill={`url(#${gradientId})`}
        stroke="rgba(255,255,255,0.75)"
        strokeWidth="1"
      />
      <defs>
        <linearGradient
          id={gradientId}
          x1="10"
          y1="18"
          x2="54"
          y2="50"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#58F1FF" stopOpacity="0.55" />
          <stop offset="1" stopColor="#8BA7FF" stopOpacity="0.35" />
        </linearGradient>
      </defs>
    </svg>
  );
}
