<script setup lang="ts">
import { ref } from "vue";
import { gsap } from "~/composables/useGsap";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const props = withDefaults(defineProps<{
  variant?: Variant;
  size?: Size;
  disabled?: boolean;
}>(), {
  variant: "primary",
  size: "md",
  disabled: false,
});

const emit = defineEmits<{ click: [e: MouseEvent] }>();

const btnRef = ref<HTMLButtonElement | null>(null);

// Soft precision: quiet radius (theme default). Primary uses accent-fill
// (deeper gold), never accent.DEFAULT, so content-inverse text always
// clears AA contrast. See DESIGN.md §1.
const variantClass: Record<Variant, string> = {
  primary:   "bg-accent-fill text-content-inverse font-medium hover:shadow-gold",
  secondary: "border border-accent text-accent bg-transparent hover:bg-accent-8",
  ghost:     "text-content-secondary hover:text-content-primary hover:bg-base-hover",
};

const sizeClass: Record<Size, string> = {
  sm: "px-sm py-3xs text-xs",
  md: "px-lg py-sm text-sm",
  lg: "px-xl py-md text-base",
};

function handleClick(e: MouseEvent) {
  if (props.disabled) return;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReducedMotion && btnRef.value) {
    gsap.timeline()
      .to(btnRef.value, { scale: 0.98, duration: 0.12, ease: "power1.in" })
      .to(btnRef.value, { scale: 1,    duration: 0.35, ease: "back.out(1.05)" });
  }
  emit("click", e);
}
</script>

<template>
  <button
    ref="btnRef"
    :class="[
      'inline-flex items-center justify-center gap-xs rounded',
      'select-none cursor-pointer transition-shadow duration-200',
      'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent',
      'disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none',
      variantClass[variant],
      sizeClass[size],
    ]"
    :disabled="disabled"
    @click="handleClick"
  >
    <slot />
  </button>
</template>
