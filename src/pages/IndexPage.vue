<script setup>
import { ref } from 'vue'
import AttendeeStep from '@/components/AttendeeStep.vue'
import SessionSelection from '@/components/SessionSelection.vue'
import AddonsStep from '@/components/AddonsStep.vue'

/**
 * IndexPage - Main registration wizard page
 *
 * Displays Step 1, Step 2, and Step 3 as part of the registration wizard.
 */

const currentStep = ref(1)
const registrationData = ref({
  selectedTicket: null,
  attendeeInfo: null,
  sessions: null,
  addons: null,
})

/**
 * Handle completion of attendee step
 */
const handleAttendeeStepComplete = (data) => {
  registrationData.value = {
    ...registrationData.value,
    selectedTicket: data.selectedTicket,
    attendeeInfo: data.attendeeInfo,
  }
  currentStep.value = 2
}

const handleSessionStepComplete = (data) => {
  registrationData.value = {
    ...registrationData.value,
    sessions: data.selectedSessionIds,
  }
  currentStep.value = 3
}

const handleSessionStepPrevious = () => {
  currentStep.value = 1
}

const handleAddonsStepComplete = (data) => {
  registrationData.value = {
    ...registrationData.value,
    addons: data.addons,
  }
  currentStep.value = 4
}

const handleAddonsStepPrevious = () => {
  currentStep.value = 2
}
</script>

<template>
  <div>
    <AttendeeStep v-if="currentStep === 1" @complete="handleAttendeeStepComplete" />

    <SessionSelection
      v-else-if="currentStep === 2"
      @complete="handleSessionStepComplete"
      @previous="handleSessionStepPrevious"
    />

    <AddonsStep
      v-else-if="currentStep === 3"
      @complete="handleAddonsStepComplete"
      @previous="handleAddonsStepPrevious"
    />

    <div v-else class="q-pa-lg text-center text-neutral-muted">
      Step 4 content placeholder
    </div>
  </div>
</template>
