<script setup>
import { computed } from 'vue'
import { useI18n } from '@/i18n'
import { useRegistrationForm } from '@/composables/useRegistrationForm'

/**
 * Shown at the top of the review page after a failed submit attempt.
 * Renders one bullet per specific field-level error, each clickable to
 * navigate back to the relevant step.
 *
 * @emits navigate-to-step - Fires with the target step number (1–3)
 */
defineEmits(['navigate-to-step'])

const { t } = useI18n()
const { errors, step2HasErrors, step3HasErrors } = useRegistrationForm()

/**
 * Ordered list of error lines, each carrying the step number for navigation.
 * @returns {{ step: number, text: string }[]}
 */
const errorLines = computed(() => {
  const lines = []

  // Step 1 — ticket type
  if (errors.ticketType)
    lines.push({ step: 1, text: t('review.validation.errors.ticketRequired') })

  // Step 1 — attendee field errors
  if (errors.fullName)
    lines.push({ step: 1, text: t('review.validation.errors.fullNameRequired') })

  if (errors.email) {
    const key = errors.email.includes('valid') ? 'emailInvalid' : 'emailRequired'
    lines.push({ step: 1, text: t(`review.validation.errors.${key}`) })
  }

  if (errors.phone) {
    const key = errors.phone.includes('valid') ? 'phoneInvalid' : 'phoneRequired'
    lines.push({ step: 1, text: t(`review.validation.errors.${key}`) })
  }

  if (errors.company)
    lines.push({ step: 1, text: t('review.validation.errors.companyRequired') })

  if (errors.jobTitle)
    lines.push({ step: 1, text: t('review.validation.errors.jobTitleRequired') })

  if (errors.shippingAddress)
    lines.push({ step: 1, text: t('review.validation.errors.shippingRequired') })

  // Step 2 — session conflicts
  if (step2HasErrors.value)
    lines.push({ step: 2, text: t('review.validation.errors.sessionConflict') })

  // Step 3 — missing merchandise sizes
  if (step3HasErrors.value)
    lines.push({ step: 3, text: t('review.validation.errors.sizeRequired') })

  return lines
})
</script>

<template>
  <div
    role="alert"
    class="flex flex-col gap-2 rounded-[6px] border-solid border-danger-muted bg-danger-muted-rest p-4"
  >
    <p class="text-sm font-medium text-danger">
      {{ t('review.validation.title') }}
    </p>

    <ul class="flex flex-col gap-1 pl-none">
      <li v-for="(line, i) in errorLines" :key="i" class="flex items-start gap-1.5">
        <span class="text-sm text-danger select-none">•</span>
        <button
          type="button"
          class="border-none bg-transparent text-sm text-danger text-left hover:underline underline-offset-2 hover:cursor-pointer transition-opacity hover:opacity-80"
          @click="$emit('navigate-to-step', line.step)"
        >
          {{ line.text }}
        </button>
      </li>
    </ul>
  </div>
</template>
