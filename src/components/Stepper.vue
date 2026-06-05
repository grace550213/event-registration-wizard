<script setup>
import { useI18n } from '@/i18n'

/**
 * Registration step definitions
 */
const { t } = useI18n()

const STEPS = [
  { id: 1, label: t('step.attendeeInfo') },
  { id: 2, label: t('step.sessions') },
  { id: 3, label: t('step.addons') },
  { id: 4, label: t('step.review') },
]

const props = defineProps({
  /**
   * Current active step number (1-4)
   */
  currentStep: {
    type: Number,
    required: true,
    validator: (value) => value >= 1 && value <= 4,
  },
})

const isStepCompleted = (stepId) => stepId < props.currentStep
const isStepActive = (stepId) => stepId === props.currentStep
</script>

<template>
  <div class="flex items-center justify-center gap-4 bg-surface-l0">
    <template v-for="(step, index) in STEPS" :key="step.id">
      <div class="step flex items-center justify-center gap-2">
        <div
          :class="[
            'step-circle flex items-center justify-center rounded-full transition-all',
            isStepCompleted(step.id)
              ? 'bg-brand-emphasis-rest border border-brand-emphasis text-inverse'
              : isStepActive(step.id)
                ? 'bg-brand-emphasis-rest border border-brand-emphasis text-inverse'
                : 'bg-surface-l2 border border-neutral-muted text-neutral-quiet',
          ]"
        >
          <span class="text-sm font-medium">
            {{ isStepCompleted(step.id) ? '✓' : step.id }}
          </span>
        </div>

        <span
          :class="[
            'text-[0.77rem] leading-4',
            isStepActive(step.id) || isStepCompleted(step.id)
              ? 'text-neutral font-semibold'
              : 'text-neutral-quiet',
          ]"
        >
          {{ step.label }}
        </span>
      </div>

      <div v-if="index < STEPS.length - 1" class="connector flex-1 flex items-center">
        <div
          :class="[
            'connector-line h-px rounded-full w-full transition-colors duration-200',
            isStepCompleted(step.id + 1)
              ? 'bg-brand-emphasis-rest'
              : 'bg-surface-l2',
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
