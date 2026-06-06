<script setup>
import { useI18n } from '@/i18n'

const { t } = useI18n()

const STEPS = [
  { id: 1, labelKey: 'step.attendeeInfo' },
  { id: 2, labelKey: 'step.sessions' },
  { id: 3, labelKey: 'step.addons' },
  { id: 4, labelKey: 'step.review' },
]

const props = defineProps({
  /** Current active step number (1–4) */
  currentStep: {
    type: Number,
    required: true,
    validator: (value) => value >= 1 && value <= 4,
  },
  /**
   * Map of step IDs to their error state.
   * When true the step circle shows a red "!" instead of a checkmark.
   * @example { 1: true, 2: false, 3: false }
   */
  stepErrors: {
    type: Object,
    default: () => ({}),
  },
})

const isStepCompleted = (stepId) => stepId < props.currentStep
const isStepActive = (stepId) => stepId === props.currentStep
const isStepError = (stepId) => !!props.stepErrors[stepId]
</script>

<template>
  <div class="flex items-center justify-center gap-4 bg-surface-l0">
    <template v-for="(step, index) in STEPS" :key="step.id">
      <div class="step flex items-center justify-center gap-2">
        <!-- Step circle -->
        <div
          :class="[
            'step-circle flex items-center justify-center rounded-full transition-all',
            isStepError(step.id)
              ? 'bg-danger-emphasis-rest border border-danger-emphasis text-inverse'
              : isStepCompleted(step.id)
                ? 'bg-brand-emphasis-rest border border-brand-emphasis text-inverse'
                : isStepActive(step.id)
                  ? 'bg-brand-emphasis-rest border border-brand-emphasis text-inverse'
                  : 'bg-surface-l2 border border-neutral-muted text-neutral-quiet',
          ]"
        >
          <q-icon v-if="isStepError(step.id)" name="priority_high" class="text-[18px]" />
          <q-icon v-else-if="isStepCompleted(step.id)" name="check" class="text-[23px]" />
          <span v-else class="text-sm font-medium">{{ step.id }}</span>
        </div>

        <!-- Step label -->
        <span
          :class="[
            'text-[0.77rem] leading-4',
            isStepError(step.id)
              ? 'text-danger font-semibold'
              : isStepActive(step.id) || isStepCompleted(step.id)
                ? 'text-neutral font-semibold'
                : 'text-neutral-quiet',
          ]"
        >
          {{ t(step.labelKey) }}
        </span>
      </div>

      <!-- Connector line -->
      <div v-if="index < STEPS.length - 1" class="connector flex-1 flex items-center">
        <div
          :class="[
            'connector-line h-px rounded-full w-full transition-colors duration-200',
            isStepCompleted(step.id) ? 'bg-brand-emphasis-rest' : 'bg-surface-l2',
          ]"
        />
      </div>
    </template>
  </div>
</template>

<style scoped>
.step-circle {
  width: 32px;
  height: 32px;
}

.connector-line {
  min-width: 70px;
}
</style>
