import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

// Quiet radius, hairline border, gold focus ring — see DESIGN.md §5
export function Input({ label, error, hint, className, ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-2xs">
      {label && (
        <label className="eyebrow">
          {label}
        </label>
      )}
      <input
        className={cn(
          "bg-base-surface border border-base-border rounded",
          "px-md py-sm text-base text-content-primary",
          "placeholder:text-content-disabled",
          "focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent",
          "disabled:opacity-40 disabled:cursor-not-allowed",
          error && "border-status-error focus:border-status-error focus:ring-status-error",
          className
        )}
        {...props}
      />
      {error && (
        <span className="text-2xs text-status-errorText">{error}</span>
      )}
      {hint && !error && (
        <span className="text-2xs text-content-secondary">{hint}</span>
      )}
    </div>
  );
}
