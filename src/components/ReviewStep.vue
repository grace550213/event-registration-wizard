<script setup>
import { ref, computed } from 'vue'
import { useRegistrationForm } from '@/composables/useRegistrationForm'
import { useI18n } from '@/i18n'
import StepHeader from './StepHeader.vue'
import Stepper from './Stepper.vue'
import ActionBar from './ActionBar.vue'
import AttendeeInfoSection from './AttendeeInfoSection.vue'
import SessionsSection from './SessionsSection.vue'
import AddonsSection from './AddonsSection.vue'
import PricingSummarySection from './PricingSummarySection.vue'
import ValidationErrorBanner from './ValidationErrorBanner.vue'
import SuccessScreen from './SuccessScreen.vue'

/**
 * ReviewStep — Step 4 of the registration wizard.
 *
 * @emits previous          - Navigate back to Step 3
 * @emits navigate-to-step  - Jump to a specific step number (1–3)
 * @emits home              - Reset and return to Step 1 (after successful submit)
 */
const emit = defineEmits(['previous', 'navigate-to-step', 'home'])

const { t } = useI18n()
const {
  validateAllFields,
  hasAnyErrors,
  step1HasErrors,
  step2HasErrors,
  step3HasErrors,
} = useRegistrationForm()

const isLoading = ref(false)
const submitAttempted = ref(false)
const isSubmitted = ref(false)

/** Pseudo-random confirmation number generated on successful submit. */
const confirmationNumber = ref('')

/**
 * Generates a formatted confirmation string like "WDS-2028-A3F7".
 * @returns {string}
 */
const generateConfirmationNumber = () => {
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase()
  return `WDS-2028-${rand}`
}

const handleSubmit = async () => {
  submitAttempted.value = true
  const valid = validateAllFields()

  if (!valid) return

  isLoading.value = true
  try {
    await new Promise((resolve) => setTimeout(resolve, 800))
    confirmationNumber.value = generateConfirmationNumber()
    isSubmitted.value = true
  } finally {
    isLoading.value = false
  }
}

/**
 * Per-step error map — only populated after a submit attempt.
 * Passed to Stepper to show the red "!" indicator on errored steps.
 */
const stepErrors = computed(() => ({
  1: submitAttempted.value && step1HasErrors.value,
  2: submitAttempted.value && step2HasErrors.value,
  3: submitAttempted.value && step3HasErrors.value,
}))

const handlePrevious = () => emit('previous')
const handleNavigateToStep = (step) => emit('navigate-to-step', step)
const handleHome = () => emit('home')
</script>

<template>
  <!-- Success screen replaces the entire step layout -->
  <SuccessScreen
    v-if="isSubmitted"
    :confirmation-number="confirmationNumber"
    @home="handleHome"
  />

  <QLayout v-else view="hHh lR fFf">
    <StepHeader />

    <QPageContainer>
      <QPage class="flex flex-col">
        <!-- Top divider -->
        <div class="h-px divider-default border-b-none border-x-none border-t border-solid" />

        <!-- Stepper bar -->
        <div class="px-12 py-6 bg-surface-l0">
          <Stepper
            class="max-w-[1200px] mx-auto"
            :current-step="4"
            :step-errors="stepErrors"
          />
        </div>

        <!-- Divider -->
        <div class="h-px divider-default border-b-none border-x-none border-t border-solid" />

        <!-- Main content -->
        <div class="flex-1 px-12 py-8 overflow-y-auto bg-surface-l0">
          <div class="max-w-[1200px] mx-auto flex flex-col gap-6">
            <!-- Validation error banner (shown only after first submit attempt) -->
            <Transition name="fade">
              <ValidationErrorBanner
                v-if="submitAttempted && hasAnyErrors"
                @navigate-to-step="handleNavigateToStep"
              />
            </Transition>

            <!-- Page title -->
            <h2 class="text-h3 font-bold text-neutral-default">
              {{ t('review.title') }}
            </h2>

            <!-- Review section cards -->
            <AttendeeInfoSection @edit="handleNavigateToStep(1)" />
            <SessionsSection @edit="handleNavigateToStep(2)" />
            <AddonsSection @edit="handleNavigateToStep(3)" />
            <PricingSummarySection />
          </div>
        </div>

        <!-- Divider -->
        <div class="h-px divider-default border-b-none border-x-none border-t border-solid" />

        <!-- Action bar -->
        <div class="px-12 py-4 bg-surface-l0">
          <div class="max-w-[1200px] mx-auto">
            <ActionBar
              :is-next-disabled="false"
              :is-previous-hidden="false"
              :is-loading="isLoading"
              :next-label="t('review.submit')"
              :previous-label="t('actionBar.back')"
              @next="handleSubmit"
              @previous="handlePrevious"
            />
          </div>
        </div>
      </QPage>
    </QPageContainer>
  </QLayout>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 200ms ease, transform 200ms ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
