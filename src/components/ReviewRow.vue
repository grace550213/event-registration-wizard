<script setup>
/**
 * @prop {string} label - Left-side field label
 * @prop {string} value - Right-side field value
 * @prop {string} error - Short error description shown as "— (error)" in danger colour.
 *                        When set, replaces the value display.
 */
defineProps({
  label: { type: String, required: true },
  value: { type: String, default: '' },
  error: { type: String, default: '' },
})
</script>

<template>
  <div class="flex items-start justify-between gap-2 py-1 border-b border-neutral-muted last:border-0">
    <span class="text-sm text-neutral-muted flex-shrink-0 w-36">{{ label }}</span>

    <span v-if="error" class="text-sm text-danger text-right flex-1">
      — ({{ error }})
    </span>
    <span v-else class="text-sm text-neutral-default text-right flex-1">
      {{ value || '—' }}
    </span>
  </div>
</template>
