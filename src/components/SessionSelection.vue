<script setup>
import { computed, ref } from 'vue'
import { sessions } from '@/mocks/sessions'
import { useRegistrationForm } from '@/composables/useRegistrationForm'
import { useI18n } from '@/i18n'
import StepHeader from './StepHeader.vue'
import Stepper from './Stepper.vue'
import ActionBar from './ActionBar.vue'
import TabSelector from './TabSelector.vue'
import SessionCard from './SessionCard.vue'

const emit = defineEmits(['complete', 'previous'])

const { formState, selectSession } = useRegistrationForm()
const { t, locale } = useI18n()

const uniqueDates = computed(() => {
  const dateSet = new Set()
  sessions.forEach((s) => dateSet.add(s.date.slice(0, 10)))
  return Array.from(dateSet).sort()
})

const selectedDate = ref(uniqueDates.value[0] || '')

const dateItems = computed(() =>
  uniqueDates.value.map((date) => ({
    value: date,
    label: new Intl.DateTimeFormat(locale.value, {
      month: 'short',
      day: 'numeric',
    }).format(new Date(date)),
  })),
)

const sessionsForSelectedDate = computed(() =>
  sessions
    .filter((s) => s.date.startsWith(selectedDate.value))
    .sort((a, b) => new Date(a.date) - new Date(b.date)),
)

const isSessionSelected = (sessionId) => formState.selectedSessionIds.includes(sessionId)
const isSessionFull = (session) => session.registered >= session.capacity

const handleNext = () => emit('complete', { selectedSessionIds: [...formState.selectedSessionIds] })
const handlePrevious = () => emit('previous')
</script>

<template>
  <q-layout>
    <StepHeader />

    <q-page-container>
      <q-page class="flex flex-col">
        <div class="h-px divider-default border-b-none border-x-none border-t border-solid" />

        <div class="px-12 py-6 bg-surface-l0">
          <Stepper class="max-w-[1200px] mx-auto" :current-step="2" />
        </div>

        <div class="h-px divider-default border-b-none border-x-none border-t border-solid" />

        <div class="flex-1 px-12 py-8 overflow-y-auto bg-surface-l0">
          <div class="max-w-[1200px] mx-auto flex flex-col gap-6">
            <h2 class="text-h3 text-neutral">{{ t('sessionSelection.title') }}</h2>

            <TabSelector v-model="selectedDate" :items="dateItems" />

            <span class="text-sm text-brand-emphasis font-medium">
              {{ t('sessionSelection.selectedCount', { count: formState.selectedSessionIds.length }) }}
            </span>

            <div class="row q-col-gutter-md">
              <div
                v-for="session in sessionsForSelectedDate"
                :key="session.id"
                class="col-12 col-md-6"
              >
                <SessionCard
                  :session="session"
                  :is-selected="isSessionSelected(session.id)"
                  :is-disabled="isSessionFull(session)"
                  :locale="locale"
                  @select="selectSession(session.id)"
                />
              </div>
            </div>

            <div v-if="sessionsForSelectedDate.length === 0" class="text-center py-12">
              <p class="text-neutral-muted text-body2">No sessions available for this date.</p>
            </div>
          </div>
        </div>

        <div class="h-px divider-default border-b-none border-x-none border-t border-solid" />

        <div class="px-12 py-4 bg-surface-l0 border-t border-neutral-muted">
          <div class="max-w-[1200px] mx-auto">
            <ActionBar
              :is-next-disabled="false"
              :is-previous-hidden="false"
              :is-loading="false"
              :next-label="t('sessionSelection.nextStepLabel')"
              :previous-label="t('actionBar.back')"
              @next="handleNext"
              @previous="handlePrevious"
            />
          </div>
        </div>
      </q-page>
    </q-page-container>
  </q-layout>
</template>
