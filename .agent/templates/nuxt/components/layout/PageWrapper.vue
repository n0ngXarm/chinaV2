<script setup lang="ts">
import { ref, onMounted } from "vue";
import { gsap } from "~/composables/useGsap";

const wrapperRef = ref<HTMLDivElement | null>(null);

function playIntro() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReducedMotion && wrapperRef.value) {
    gsap.from(wrapperRef.value, {
      opacity: 0,
      y: 16,
      duration: 0.5,
      ease: "power1.out",
      clearProps: "all",
    });
  } else if (wrapperRef.value) {
    gsap.set(wrapperRef.value, { opacity: 1 });
  }
}

// router.afterEach only fires on SUBSEQUENT navigations — by the time this
// component mounts and registers the listener, the initial route resolution
// has usually already completed, so the intro animation would never play on
// first load without this explicit onMounted() call.
onMounted(playIntro);

const router = useRouter();
router.afterEach(playIntro);
</script>

<template>
  <div ref="wrapperRef" class="min-h-dvh">
    <slot />
  </div>
</template>
