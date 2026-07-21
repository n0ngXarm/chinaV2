<script lang="ts">
  import { cn } from "$lib/utils";

  export let label: string | undefined = undefined;
  export let error: string | undefined = undefined;
  export let hint: string | undefined = undefined;
  export let value = "";
  let className = "";
  export { className as class };
</script>

<div class="flex flex-col gap-2xs">
  {#if label}
    <label class="eyebrow">{label}</label>
  {/if}
  <input
    bind:value
    class={cn(
      "bg-base-surface border border-base-border rounded",
      "px-md py-sm text-base text-content-primary",
      "placeholder:text-content-disabled",
      "focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent",
      "disabled:opacity-40 disabled:cursor-not-allowed",
      error ? "border-status-error focus:border-status-error focus:ring-status-error" : "",
      className
    )}
    {...$$restProps}
    on:input
    on:change
    on:blur
  />
  {#if error}
    <span class="text-2xs text-status-errorText">{error}</span>
  {:else if hint}
    <span class="text-2xs text-content-secondary">{hint}</span>
  {/if}
</div>
