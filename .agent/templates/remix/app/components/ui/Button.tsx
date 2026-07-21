import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, initGsap } from "~/lib/gsap";
import { cn } from "~/lib/utils";

// Initialise GSAP once (browser-only; no-op on server)
initGsap();

type Variant = "primary" | "secondary" | "ghost";
type Size    = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

// Soft precision: quiet radius (theme default). Primary uses accent.fill
// (deeper gold), never accent.DEFAULT, so content-inverse text always
// clears AA contrast. See DESIGN.md §1.
const variants: Record<Variant, string> = {
  primary:   "bg-accent-fill text-content-inverse font-medium hover:shadow-gold",
  secondary: "border border-accent text-accent bg-transparent hover:bg-accent-8",
  ghost:     "text-content-secondary hover:text-content-primary hover:bg-base-hover",
};

const sizes: Record<Size, string> = {
  sm: "px-sm py-3xs text-xs",
  md: "px-lg py-sm text-sm",
  lg: "px-xl py-md text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  onClick,
  children,
  ...props
}: ButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const { contextSafe } = useGSAP();

  const handleClick = contextSafe((e: React.MouseEvent<HTMLButtonElement>) => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!prefersReducedMotion) {
      gsap.timeline()
        .to(btnRef.current, { scale: 0.98, duration: 0.12, ease: "power1.in" })
        .to(btnRef.current, { scale: 1,    duration: 0.35, ease: "back.out(1.05)" });
    }
    onClick?.(e);
  });

  return (
    <button
      ref={btnRef}
      onClick={handleClick}
      className={cn(
        "inline-flex items-center justify-center gap-xs rounded",
        "select-none cursor-pointer transition-shadow duration-200",
        "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent",
        "disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
