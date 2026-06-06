<script setup>
import { computed } from 'vue'
import { useI18n } from '@/i18n'
import { useRegistrationForm } from '@/composables/useRegistrationForm'
import { addons } from '@/mocks/addons'
import ReviewCard from './ReviewCard.vue'

const emit = defineEmits(['edit'])

const { t } = useI18n()
const { formState, step3HasErrors } = useRegistrationForm()

/**
 * Builds a flat list of selected add-on line items for display.
 * @returns {{ label: string, value: string }[]}
 */
const addonLines = computed(() => {
  const lines = []

  // Workshops
  formState.selectedAddons.workshops.forEach((id) => {
    const item = addons.find((a) => a.id === id)
    if (item)
      lines.push({
        label: t('review.workshopLabel'),
        value: `${item.name} ($${item.price})`,
      })
  })

  // Meals
  formState.selectedAddons.meals.forEach((id) => {
    const item = addons.find((a) => a.id === id)
    if (item)
      lines.push({
        label: t('review.mealLabel'),
        value: `${item.name} ($${item.price})`,
      })
  })

  // Merchandise
  Object.entries(formState.selectedAddons.merchandise).forEach(
    ([id, sel]) => {
      if (sel.quantity > 0) {
        const item = addons.find((a) => a.id === id)
        if (item) {
          const sizeNote = sel.size ? ` · ${sel.size}` : ''
          const subtotal = item.price * sel.quantity
          lines.push({
            label: t('review.merchandiseLabel'),
            value: `${item.name} ×${sel.quantity}${sizeNote} ($${subtotal})`,
            hasError:
              !!formState.selectedAddons.merchandise[id] &&
              step3HasErrors.value &&
              item.sizes?.length &&
              !sel.size,
          })
        }
      }
    },
  )

  return lines
})

const hasAnyAddon = computed(() => addonLines.value.length > 0)
</script>

<template>
  <ReviewCard :title="t('review.addons')" :step-number="3" :has-error="step3HasErrors" @edit="emit('edit')">
    <p v-if="!hasAnyAddon" class="text-sm text-neutral-muted py-1">
      {{ t('review.noAddons') }}
    </p>

    <div v-for="(line, i) in addonLines" :key="i"
      class="flex items-start justify-between gap-2 py-1 border-b border-neutral-muted last:border-0">
      <span class="text-sm text-neutral-muted flex-shrink-0 w-36">{{
        line.label
        }}</span>
      <span :class="[
        'text-sm text-right flex-1',
        line.hasError ? 'text-danger' : 'text-neutral-default',
      ]">
        {{ line.value }}
      </span>
    </div>

    <p v-if="step3HasErrors" class="mt-3 text-xs text-danger">
      {{ t('review.validation.errors.sizeRequired') }}
    </p>
  </ReviewCard>
</template>
