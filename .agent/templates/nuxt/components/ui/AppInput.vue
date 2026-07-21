<script setup lang="ts">
defineProps<{
  label?: string;
  error?: string;
  hint?: string;
  modelValue?: string;
}>();

defineEmits<{ "update:modelValue": [value: string] }>();
</script>

<template>
  <div class="flex flex-col gap-2xs">
    <label v-if="label" class="eyebrow">{{ label }}</label>
    <input
      :value="modelValue"
      :class="[
        'bg-base-surface border border-base-border rounded',
        'px-md py-sm text-base text-content-primary',
        'placeholder:text-content-disabled',
        'focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent',
        'disabled:opacity-40 disabled:cursor-not-allowed',
        error ? 'border-status-error focus:border-status-error focus:ring-status-error' : '',
      ]"
      v-bind="$attrs"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
    <span v-if="error" class="text-2xs text-status-errorText">{{ error }}</span>
    <span v-else-if="hint" class="text-2xs text-content-secondary">{{ hint }}</span>
  </div>
</template>
