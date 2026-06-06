<script setup>
  /**
   * Registration step definitions
   */
  const STEPS = [
    { id: 1, label: 'Attendee Info' },
    { id: 2, label: 'Sessions' },
    { id: 3, label: 'Add-ons' },
    { id: 4, label: 'Review' },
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
    <template
      v-for="(step, index) in STEPS"
      :key="step.id"
    >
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
          <q-icon
            v-if="isStepCompleted(step.id)"
            name="check"
            class="text-[23px]"
          />
          <span
            v-else
            class="text-sm font-medium"
          >
            {{ step.id }}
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

      <div
        v-if="index < STEPS.length - 1"
        class="connector flex-1 flex items-center"
      >
        <div
          :class="[
            'connector-line h-px rounded-full w-full transition-colors duration-200',
            isStepCompleted(step.id)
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
