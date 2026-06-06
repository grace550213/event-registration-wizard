<script setup>
import { ref, watch } from 'vue'
import StepHeader from './StepHeader.vue'
import Stepper from './Stepper.vue'
import TicketSelector from './TicketSelector.vue'
import AttendeeForm from './AttendeeForm.vue'
import ActionBar from './ActionBar.vue'
import { useRegistrationForm } from '@/composables/useRegistrationForm'
import { useI18n } from '@/i18n'

const emit = defineEmits(['complete'])

const {
  formState,
  errors,
  updateAttendeeInfo,
  selectTicket,
  hasMerchandiseSelected,
  validateField,
  validationMode,
} = useRegistrationForm()
const { t } = useI18n()

const isLoading = ref(false)

const handleNext = async () => {
  isLoading.value = true
  try {
    await new Promise((resolve) => setTimeout(resolve, 500))
    emit('complete', {
      selectedTicket: formState.selectedTicketId,
      attendeeInfo: formState.attendeeInfo,
    })
  } finally {
    isLoading.value = false
  }
}

// Clear stored error when user starts typing so the field recovers immediately
const handleFieldUpdate = ({ fieldName, value }) => {
  updateAttendeeInfo(fieldName, value)
  if (errors[fieldName]) {
    errors[fieldName] = ''
  }
}

// Re-validate on blur only after the user has attempted a Step 4 submit
const handleFieldBlur = (fieldName) => {
  if (validationMode.value) {
    validateField(fieldName, formState.attendeeInfo[fieldName] ?? '')
  }
}

// Clear the shipping error whenever merchandise is deselected from Step 3
watch(hasMerchandiseSelected, (nowSelected) => {
  if (!nowSelected) errors.shippingAddress = ''
})
</script>

<template>
  <QLayout view="hHh lR fFf">
    <StepHeader />

    <QPageContainer>
      <QPage class="flex flex-col">
        <div class="h-px divider-default border-b-none border-x-none border-t border-solid" />

        <div class="px-12 py-6 bg-surface-l0">
          <Stepper class="max-w-[1200px] mx-auto" :current-step="1" />
        </div>

        <div class="h-px divider-default border-b-none border-x-none border-t border-solid" />

        <div class="flex-1 px-12 py-8 overflow-y-auto bg-surface-l0">
          <div class="max-w-[1200px] mx-auto flex flex-col gap-8">
            <TicketSelector
              :model-value="formState.selectedTicketId"
              @update:model-value="selectTicket"
            />

            <AttendeeForm
              :model-value="formState.attendeeInfo"
              :errors="errors"
              :shipping-required="hasMerchandiseSelected"
              @update-field="handleFieldUpdate"
              @field-blur="handleFieldBlur"
            />
          </div>
        </div>

        <div class="h-px divider-default border-b-none border-x-none border-t border-solid" />

        <div class="px-12 py-4 bg-surface-l0 border-t border-neutral-muted">
          <div class="max-w-[1200px] mx-auto">
            <ActionBar
              :is-next-disabled="false"
              :is-previous-hidden="true"
              :is-loading="isLoading"
              :next-label="t('actionBar.nextStepLabel')"
              @next="handleNext"
            />
          </div>
        </div>
      </QPage>
    </QPageContainer>
  </QLayout>
</template>

<style scoped>
:deep(.q-page) {
  padding: 0;
}
</style>
