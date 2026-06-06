<script setup>
import { ref, watch, nextTick } from 'vue'
import AttendeeStep from '@/components/AttendeeStep.vue'
import SessionSelection from '@/components/SessionSelection.vue'
import AddonsStep from '@/components/AddonsStep.vue'
import ReviewStep from '@/components/ReviewStep.vue'

const currentStep = ref(1)

watch(currentStep, async () => {
  await nextTick()
  window.scrollTo({ top: 0, behavior: 'instant' })
})

/** Step 1 complete → advance to Step 2 */
const handleAttendeeStepComplete = () => {
  currentStep.value = 2
}

/** Step 2 complete → advance to Step 3 */
const handleSessionStepComplete = () => {
  currentStep.value = 3
}

/** Step 2 back → return to Step 1 */
const handleSessionStepPrevious = () => {
  currentStep.value = 1
}

/** Step 3 complete → advance to Step 4 */
const handleAddonsStepComplete = () => {
  currentStep.value = 4
}

/** Step 3 back → return to Step 2 */
const handleAddonsStepPrevious = () => {
  currentStep.value = 2
}

/** Step 4 back → return to Step 3 */
const handleReviewStepPrevious = () => {
  currentStep.value = 3
}

/**
 * Allows the review page to jump directly to any step for editing.
 * @param {number} step - Target step number (1–3)
 */
const handleNavigateToStep = (step) => {
  currentStep.value = step
}

/**
 * Called after a successful submission when the user clicks "Back to Home".
 * Form state is already reset by SuccessScreen; just return to Step 1.
 */
const handleHome = () => {
  currentStep.value = 1
}
</script>

<template>
  <div>
    <AttendeeStep v-if="currentStep === 1" @complete="handleAttendeeStepComplete" />

    <SessionSelection v-else-if="currentStep === 2" @complete="handleSessionStepComplete"
      @previous="handleSessionStepPrevious" />

    <AddonsStep v-else-if="currentStep === 3" @complete="handleAddonsStepComplete"
      @previous="handleAddonsStepPrevious" />

    <ReviewStep v-else-if="currentStep === 4" @previous="handleReviewStepPrevious"
      @navigate-to-step="handleNavigateToStep" @home="handleHome" />
  </div>
</template>
