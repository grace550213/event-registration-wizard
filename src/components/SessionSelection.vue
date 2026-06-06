<script setup>
  import { computed, ref } from 'vue'
  import { QLayout, QPageContainer, QPage } from 'quasar'
  import { sessions } from '@/mocks/sessions'
  import { useRegistrationForm } from '@/composables/useRegistrationForm'
  import { useI18n } from '@/i18n'
  import StepHeader from './StepHeader.vue'
  import Stepper from './Stepper.vue'
  import ActionBar from './ActionBar.vue'
  import DateTabs from './DateTabs.vue'
  import SessionCard from './SessionCard.vue'

  const emit = defineEmits(['complete', 'previous'])

  const { formState, selectSession } = useRegistrationForm()
  const { t, locale } = useI18n()

  /**
   * Get all unique dates from sessions, sorted chronologically
   */
  const uniqueDates = computed(() => {
    const dateSet = new Set()
    sessions.forEach((session) => {
      dateSet.add(session.date.slice(0, 10))
    })
    return Array.from(dateSet).sort()
  })

  /**
   * Currently selected date for tab filtering
   */
  const selectedDate = ref(uniqueDates.value[0] || '')

  /**
   * Filter and group sessions by selected date
   */
  const sessionsForSelectedDate = computed(() => {
    return sessions
      .filter((session) => session.date.startsWith(selectedDate.value))
      .sort((a, b) => new Date(a.date) - new Date(b.date))
  })

  /**
   * Check if session is selected
   */
  const isSessionSelected = (sessionId) =>
    formState.selectedSessionIds.includes(sessionId)

  /**
   * Check if session is full (no availability)
   */
  const isSessionFull = (session) => session.registered >= session.capacity

  /**
   * Handle session selection toggle
   */
  const handleSessionToggle = (sessionId) => {
    selectSession(sessionId)
  }

  /**
   * Handle "Next" button click
   */
  const handleNext = () => {
    emit('complete', {
      selectedSessionIds: [...formState.selectedSessionIds],
    })
  }

  /**
   * Handle "Previous" button click
   */
  const handlePrevious = () => {
    emit('previous')
  }
</script>

<template>
  <QLayout view="hHh lR fFf">
    <StepHeader />

    <QPageContainer>
      <QPage class="flex flex-col">
        <div
          class="h-px divider-default border-b-none border-x-none border-t border-solid"
        />

        <!-- Stepper Section -->
        <div class="px-12 py-6 bg-surface-l0">
          <Stepper
            class="max-w-[1200px] mx-auto"
            :current-step="2"
          />
        </div>

        <div
          class="h-px divider-default border-b-none border-x-none border-t border-solid"
        />

        <!-- Main Content -->
        <div class="flex-1 px-12 py-8 overflow-y-auto bg-surface-l0">
          <div class="max-w-[1200px] mx-auto flex flex-col gap-6">
            <!-- Header Section -->
            <h2 class="text-h3 text-neutral">
              {{ t('sessionSelection.title') }}
            </h2>

            <!-- Date Tabs -->
            <DateTabs
              v-model="selectedDate"
              :dates="uniqueDates"
              :locale="locale"
            />

            <div class="flex items-center gap-2">
              <span class="text-sm text-brand-emphasis font-medium">
                {{
                  t('sessionSelection.selectedCount', {
                    count: formState.selectedSessionIds.length,
                  })
                }}
              </span>
            </div>

            <!-- Sessions Grid -->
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
                  @select="handleSessionToggle(session.id)"
                />
              </div>
            </div>

            <!-- Empty State -->
            <div
              v-if="sessionsForSelectedDate.length === 0"
              class="text-center py-12"
            >
              <p class="text-neutral-muted text-body2">
                No sessions available for this date.
              </p>
            </div>
          </div>
        </div>

        <div
          class="h-px divider-default border-b-none border-x-none border-t border-solid"
        />

        <!-- Action Bar -->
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
      </QPage>
    </QPageContainer>
  </QLayout>
</template>
