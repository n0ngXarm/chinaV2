<script lang="ts">
  import { gsap, initGsap } from "$lib/gsap";
  import { onMount } from "svelte";
  import { cn } from "$lib/utils";

  export let hover = false;
  export let eyebrow: string | undefined = undefined;  // short tracked label — replaces the old §XX marker
  let className = "";
  export { className as class };

  let cardEl: HTMLDivElement;
  onMount(() => { initGsap(); });

  function onEnter() {
    if (!hover) return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;
    gsap.to(cardEl, { y: -3, boxShadow: "0 2px 8px -2px rgb(43 36 28 / 0.06)", duration: 0.35, ease: "sine.inOut" });
  }
  function onLeave() {
    if (!hover) return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;
    gsap.to(cardEl, { y: 0, boxShadow: "0 1px 2px 0 rgb(43 36 28 / 0.04)", duration: 0.35, ease: "sine.inOut" });
  }
</script>

<!-- Soft precision: hairline border + soft shadow + quiet radius together.
     Default listing primitive — see DESIGN.md §5 "soft card grid". -->
<div
  bind:this={cardEl}
  class={cn("bg-base-surface border border-base-border shadow-xs rounded p-lg", hover && "cursor-pointer", className)}
  on:mouseenter={onEnter}
  on:mouseleave={onLeave}
>
  {#if eyebrow}
    <span class="eyebrow block mb-sm">{eyebrow}</span>
  {/if}
  <slot />
</div>
