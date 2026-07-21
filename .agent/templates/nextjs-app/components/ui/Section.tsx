import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  eyebrow?: string;      // short tracked label, e.g. "THE COLLECTION" or "01 — PROCESS"
  title?: string;
  count?: number | string;
  children: React.ReactNode;
}

// The core layout primitive for section-based, editorial layouts.
// eyebrow · title · count
export function Section({
  eyebrow,
  title,
  count,
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section className={cn("border-t border-base-border pt-2xl pb-4xl", className)} {...props}>
      {(eyebrow || title || count) && (
        <div className="flex items-baseline gap-md mb-xl">
          {eyebrow && (
            <span className="eyebrow eyebrow-rule">{eyebrow}</span>
          )}
          {title && (
            <h2 className="font-serif text-2xl font-normal text-content-primary">
              {title}
            </h2>
          )}
          {count !== undefined && (
            <span className="text-xs text-content-disabled ml-auto">
              {count}
            </span>
          )}
        </div>
      )}
      {children}
    </section>
  );
}

// Inline metadata row — e.g. "185 pieces · updated v0.18.0"
interface MetaRowProps {
  items: { label: string; value?: string }[];
  className?: string;
}

export function MetaRow({ items, className }: MetaRowProps) {
  return (
    <div className={cn("flex items-center gap-xs text-xs text-content-secondary", className)}>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-2xs">
          {i > 0 && <span className="text-content-disabled">·</span>}
          {item.value ? (
            <>
              <span className="text-content-disabled">{item.label}</span>
              <span className="text-content-primary font-medium">{item.value}</span>
            </>
          ) : (
            <span>{item.label}</span>
          )}
        </span>
      ))}
    </div>
  );
}
