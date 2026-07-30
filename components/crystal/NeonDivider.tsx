export function NeonDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`h-px w-full bg-gradient-to-r from-transparent via-cyan-neon/50 to-transparent ${className}`}
    />
  );
}
