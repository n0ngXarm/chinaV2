<script setup lang="ts">
import { ref } from "vue";
import { gsap } from "~/composables/useGsap";

const props = withDefaults(defineProps<{
  hover?: boolean;
  eyebrow?: string;   // short tracked label — replaces the old §XX marker
}>(), {
  hover: false,
});

const cardRef = ref<HTMLDivElement | null>(null);

function onEnter() {
  if (!props.hover || !cardRef.value) return;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;
  gsap.to(cardRef.value, { y: -3, boxShadow: "0 2px 8px -2px rgb(43 36 28 / 0.06)", duration: 0.35, ease: "sine.inOut" });
}
function onLeave() {
  if (!props.hover || !cardRef.value) return;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;
  gsap.to(cardRef.value, { y: 0, boxShadow: "0 1px 2px 0 rgb(43 36 28 / 0.04)", duration: 0.35, ease: "sine.inOut" });
}
</script>

<!-- Soft precision: hairline border + soft shadow + quiet radius together.
     Default listing primitive — see DESIGN.md §5 "soft card grid". -->
<template>
  <div
    ref="cardRef"
    class="bg-base-surface border border-base-border shadow-xs rounded p-lg"
    :class="{ 'cursor-pointer': hover }"
    @mouseenter="onEnter"
    @mouseleave="onLeave"
  >
    <span v-if="eyebrow" class="eyebrow block mb-sm">{{ eyebrow }}</span>
    <slot />
  </div>
</template>
