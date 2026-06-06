<script setup>
import { useI18n } from '@/i18n'

const { t } = useI18n()

/**
 * Reusable review section card.
 *
 * @prop {string} title - Section heading
 * @prop {number|null} stepNumber - When set, renders an "Edit → Step N" button
 * @prop {boolean} hasError - Highlights the card border in danger colour
 * @emits edit - Fired when the user clicks the edit link
 */
defineProps({
  title: { type: String, required: true },
  stepNumber: { type: Number, default: null },
  hasError: { type: Boolean, default: false },
})

defineEmits(['edit'])
</script>

<template>
  <section
    :class="[
      'rounded-[14px] border-solid bg-surface-l1 overflow-hidden transition-colors duration-150',
      hasError ? 'border-danger-emphasis border-2' : 'border-1 border-neutral-muted',
    ]"
  >
    <!-- Header row -->
    <div
      :class="[
        'flex items-center justify-between px-5 pt-5 pb-2 border-b',
        hasError ? 'border-danger-muted' : 'border-neutral-muted',
      ]"
    >
      <h3
        :class="[
          'text-subtitle1 font-semibold',
          hasError ? 'text-danger' : 'text-neutral',
        ]"
      >
        {{ title }}
      </h3>

      <button
        v-if="stepNumber"
        type="button"
        class="text-sm font-semibold border-none bg-transparent text-brand-emphasis hover:cursor-pointer underline underline-offset-2 transition-opacity hover:opacity-80"
        @click="$emit('edit')"
      >
        {{ t('review.editStep', { step: stepNumber }) }}
      </button>
    </div>

    <!-- Content slot -->
    <div class="p-5 pt-0">
      <slot />
    </div>
  </section>
</template>
