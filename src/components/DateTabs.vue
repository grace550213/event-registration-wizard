<script setup>
/**
 * DateTabs Component - Tab selector for session dates
 *
 * @param {Array<String>} dates - Array of unique date strings (YYYY-MM-DD format)
 * @param {String} modelValue - Currently selected date
 * @param {String} locale - Current locale for date formatting
 *
 * @emits update:modelValue - When a different date tab is selected
 */
const props = defineProps({
  dates: {
    type: Array,
    required: true,
    validator: (value) => Array.isArray(value) && value.every((d) => typeof d === 'string'),
  },
  modelValue: {
    type: String,
    required: true,
  },
  locale: {
    type: String,
    default: 'en',
  },
})

const emit = defineEmits(['update:modelValue'])

/**
 * Format date for tab display (e.g., "Nov 15")
 */
const formatTabDate = (dateString) => {
  const date = new Date(dateString)
  return new Intl.DateTimeFormat(props.locale, {
    month: 'short',
    day: 'numeric',
  }).format(date)
}

const isDateSelected = (dateString) => props.modelValue === dateString

const selectDate = (dateString) => {
  emit('update:modelValue', dateString)
}
</script>

<template>
  <div class="date-tabs flex gap-2 bg-surface-l2 rounded-[10px] p-1 w-fit">
    <button
      v-for="date in dates"
      :key="date"
      class="date-tab px-4 py-2 rounded-[8px] border-none text-sm font-medium transition-all duration-150"
      :class="[
        isDateSelected(date)
          ? 'bg-brand-emphasis-rest text-inverse'
          : 'bg-surface-l2 text-neutral-muted hover:bg-surface-l0',
      ]"
      @click="selectDate(date)"
    >
      {{ formatTabDate(date) }}
    </button>
  </div>
</template>

<style scoped>
.date-tab {
  transition: all 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
</style>
