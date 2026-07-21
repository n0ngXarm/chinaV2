<script lang="ts">
  import { onMount } from "svelte";
  import { afterNavigate } from "$app/navigation";
  import { gsap, initGsap } from "$lib/gsap";

  let wrapperEl: HTMLDivElement;

  onMount(() => {
    initGsap();
  });

  afterNavigate(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReducedMotion) {
      gsap.from(wrapperEl, {
        opacity: 0,
        y: 16,
        duration: 0.5,
        ease: "power1.out",
        clearProps: "all",
      });
    } else {
      gsap.set(wrapperEl, { opacity: 1 });
    }
  });
</script>

<div bind:this={wrapperEl} class="min-h-dvh">
  <slot />
</div>
