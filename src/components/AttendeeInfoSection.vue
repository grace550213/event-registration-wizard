<script setup>
import { computed } from 'vue'
import { useI18n } from '@/i18n'
import { useRegistrationForm } from '@/composables/useRegistrationForm'
import { event } from '@/mocks/event'
import ReviewCard from './ReviewCard.vue'
import ReviewRow from './ReviewRow.vue'

const emit = defineEmits(['edit'])

const { t } = useI18n()
const { formState, errors, step1HasErrors } = useRegistrationForm()

const ticketType = computed(() =>
  event.ticketTypes.find((tt) => tt.id === formState.selectedTicketId) ?? null,
)

const ticketLabel = computed(() => {
  if (!ticketType.value) return '—'
  return `${t(ticketType.value.name)} ($${ticketType.value.price})`
})

const info = computed(() => formState.attendeeInfo)

/**
 * Returns the short parenthetical error label for a given field key,
 * or an empty string when the field has no error.
 * @param {string} fieldKey
 * @returns {string}
 */
const shortError = (fieldKey) => {
  const err = errors[fieldKey]
  if (!err) return ''
  if (fieldKey === 'shippingAddress') return t('review.shortErrors.shippingRequired')
  if (err.includes('valid')) return t('review.shortErrors.invalid')
  return t('review.shortErrors.required')
}
</script>

<template>
  <ReviewCard
    :title="t('review.attendeeInfo')"
    :step-number="1"
    :has-error="step1HasErrors"
    @edit="emit('edit')"
  >
    <ReviewRow
      :label="t('review.fields.name')"
      :value="info.fullName"
      :error="shortError('fullName')"
    />
    <ReviewRow
      :label="t('review.fields.email')"
      :value="info.email"
      :error="shortError('email')"
    />
    <ReviewRow
      :label="t('review.fields.phone')"
      :value="info.phone"
      :error="shortError('phone')"
    />
    <ReviewRow
      :label="t('review.fields.company')"
      :value="info.company"
      :error="shortError('company')"
    />
    <ReviewRow
      :label="t('review.fields.jobTitle')"
      :value="info.jobTitle"
      :error="shortError('jobTitle')"
    />
    <ReviewRow
      :label="t('review.fields.ticketType')"
      :value="ticketLabel"
    />
    <ReviewRow
      v-if="info.shippingAddress || errors.shippingAddress"
      :label="t('review.fields.shippingAddress')"
      :value="info.shippingAddress"
      :error="shortError('shippingAddress')"
    />
  </ReviewCard>
</template>
