<script setup>
import { QBtn, QLinearProgress } from 'quasar'

/**
 * ActionBar component - Navigation buttons for registration steps
 *
 * Props:
 * - isNextDisabled: Whether next button should be disabled
 * - isPreviousHidden: Whether previous button should be hidden
 * - isLoading: Whether buttons are in loading state
 * - nextLabel: Label for next button
 * - previousLabel: Label for previous button
 *
 * Emits:
 * - next: When next button is clicked
 * - previous: When previous button is clicked
 */
defineProps({
  isNextDisabled: {
    type: Boolean,
    default: false,
  },
  isPreviousHidden: {
    type: Boolean,
    default: false,
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
  nextLabel: {
    type: String,
    default: 'Next',
  },
  previousLabel: {
    type: String,
    default: 'Previous',
  },
})

defineEmits(['next', 'previous'])
</script>

<template>
  <div class="action-bar flex items-center justify-between bg-surface-l0 border-t border-neutral-muted">
    <!-- Loading Progress -->
    <QLinearProgress
      v-if="isLoading"
      indeterminate
      color="brand"
      class="absolute inset-x-0 top-0 h-1"
    />

    <!-- Previous Button -->
    <QBtn
      v-if="!isPreviousHidden"
      :label="previousLabel"
      no-caps
      unelevated
      size="14px"
      class="btn-previous rounded-[10px] bg-muted-rest text-neutral-muted"
      :disable="isLoading"
      @click="$emit('previous')"
    />
    <div v-else />

    <!-- Next Button -->
    <QBtn
      :label="nextLabel"
      color="accent"
      class="btn-next rounded-[10px]"
      no-caps
      unelevated
      :disable="isNextDisabled || isLoading"
      :loading="isLoading"
      @click="$emit('next')"
    />
  </div>
</template>

<style scoped>
.action-bar {
  background-color: var(--bg-surface-l0);
  gap: 1rem;
}
:deep(.btn-previous),
:deep(.btn-next) {
  min-width: 150px;
  padding: 0.75rem 1.5rem;
  font-weight: 600;
  border-radius: 0.75rem;
  transition: all 150ms cubic-bezier(0.4, 0, 0.2, 1);
}

:deep(.btn-previous) {
  border-color: var(--border-neutral-muted);
  color: var(--text-neutral-default);
  background-color: var(--bg-surface-l1);
}

:deep(.btn-previous:hover:not(.disabled)) {
  background-color: var(--bg-neutral-subtle-hover);
}

:deep(.btn-next) {
  background-color: var(--bg-brand-emphasis-rest);
  color: var(--text-inverse-default);
}

:deep(.btn-next:hover:not(.disabled)) {
  background-color: var(--bg-brand-emphasis-hover);
}

:deep(.btn-next.disabled) {
  background-color: var(--bg-disable);
  color: var(--text-neutral-disabled);
  cursor: not-allowed;
}
</style>
