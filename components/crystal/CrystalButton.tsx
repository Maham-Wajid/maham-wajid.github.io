import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const variantClass: Record<Variant, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  ghost: "btn-ghost",
};

type CrystalButtonProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  href?: string;
  external?: boolean;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export function CrystalButton({
  children,
  variant = "primary",
  className = "",
  href,
  external,
  type = "button",
  ...rest
}: CrystalButtonProps) {
  const classes = `btn-crystal ${variantClass[variant]} ${className}`;

  if (href) {
    const isExternal = external ?? href.startsWith("http");
    if (isExternal) {
      return (
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
          <span>{children}</span>
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        <span>{children}</span>
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      <span>{children}</span>
    </button>
  );
}
