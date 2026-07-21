<script lang="ts">
  import { onMount } from "svelte";
  import { gsap, initGsap } from "$lib/gsap";
  import { cn } from "$lib/utils";

  type Variant = "primary" | "secondary" | "ghost";
  type Size = "sm" | "md" | "lg";

  export let variant: Variant = "primary";
  export let size: Size = "md";
  export let disabled = false;
  let className = "";
  export { className as class };

  // Soft precision: quiet radius (theme default). Primary uses accent-fill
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

  let btnEl: HTMLButtonElement;

  onMount(() => { initGsap(); });

  function handleClick(e: MouseEvent) {
    if (disabled) return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReducedMotion) {
      gsap.timeline()
        .to(btnEl, { scale: 0.98, duration: 0.12, ease: "power1.in" })
        .to(btnEl, { scale: 1,    duration: 0.35, ease: "back.out(1.05)" });
    }
  }
</script>

<button
  bind:this={btnEl}
  class={cn(
    "inline-flex items-center justify-center gap-xs rounded",
    "select-none cursor-pointer transition-shadow duration-200",
    "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent",
    "disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none",
    variants[variant],
    sizes[size],
    className
  )}
  {disabled}
  on:click={handleClick}
  on:click
>
  <slot />
</button>
