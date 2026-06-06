<script setup>
import { computed } from 'vue'
import { useI18n } from '@/i18n'
import { useRegistrationForm } from '@/composables/useRegistrationForm'
import { sessions } from '@/mocks/sessions'
import ReviewCard from './ReviewCard.vue'

const emit = defineEmits(['edit'])

const { t } = useI18n()
const { formState, step2HasErrors } = useRegistrationForm()

const selectedSessions = computed(() =>
  sessions
    .filter((s) => formState.selectedSessionIds.includes(s.id))
    .sort((a, b) => new Date(a.date) - new Date(b.date)),
)

/**
 * Formats a UTC ISO timestamp to "Nov 15, 9:00 AM" style.
 * @param {string} iso - ISO 8601 timestamp
 * @returns {string}
 */
const formatTime = (iso) =>
  new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(new Date(iso))
</script>

<template>
  <ReviewCard
    :title="t('review.sessions')"
    :step-number="2"
    :has-error="step2HasErrors"
    @edit="emit('edit')"
  >
    <p v-if="!selectedSessions.length" class="text-sm text-neutral-muted py-1">
      {{ t('review.noSessions') }}
    </p>

    <div
      v-for="session in selectedSessions"
      :key="session.id"
      class="flex items-start justify-between gap-2 py-1 border-b border-neutral-muted last:border-0"
    >
      <span class="text-sm text-neutral-muted flex-shrink-0 w-36">{{ formatTime(session.date) }}</span>
      <span class="text-sm text-neutral-default text-right flex-1">{{ session.title }}</span>
    </div>

    <p v-if="step2HasErrors" class="mt-3 text-xs text-danger">
      {{ t('review.validation.errors.sessionConflict') }}
    </p>
  </ReviewCard>
</template>
