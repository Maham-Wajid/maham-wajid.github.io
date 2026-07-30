export function Glint({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`glint pointer-events-none absolute inset-0 rounded-[inherit] ${className}`}
    />
  );
}
