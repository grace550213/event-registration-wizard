<script setup>
import { ref } from 'vue'
import AttendeeStep from '@/components/AttendeeStep.vue'

/**
 * IndexPage - Main registration wizard page
 *
 * Currently displays Step 1 (Attendee Information).
 * Will be extended to handle multi-step navigation.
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

  // Move to next step (will be implemented when Step 2 is added)
  console.log('Step 1 complete:', data)
  console.log('Moving to Step 2: Sessions')
}
</script>

<template>
  <!-- Step 1: Attendee Information -->
  <AttendeeStep @complete="handleAttendeeStepComplete" />
</template>
