<script setup>
import { computed } from 'vue'
import { useI18n } from '@/i18n'
import { formatCurrency } from '@/utils/currency'

const props = defineProps({
  addon: {
    type: Object,
    required: true,
  },
  isSelected: {
    type: Boolean,
    default: false,
  },
  isDisabled: {
    type: Boolean,
    default: false,
  },
  disabledReason: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['select'])
const { t, locale } = useI18n()

const hasTime = computed(() => !!props.addon.date)

const formatTimeRange = () => {
  if (!props.addon.date || !props.addon.endDate) return ''

  const start = new Date(props.addon.date).toLocaleTimeString(locale.value, {
    hour: '2-digit',
    minute: '2-digit',
  })
  const end = new Date(props.addon.endDate).toLocaleTimeString(locale.value, {
    hour: '2-digit',
    minute: '2-digit',
  })

  return `${start} – ${end}`
}

const remainingSpots = computed(() => {
  if (props.addon.capacity === undefined || props.addon.registered === undefined) {
    return ''
  }

  const remaining = props.addon.capacity - props.addon.registered
  if (remaining <= 0) {
    return ''
  }
  return t('addons.remaining', { count: remaining })
})

const buttonClasses = computed(() => {
  if (props.isDisabled) {
    return 'border-solid border-1 border-neutral-muted bg-surface-l1 text-neutral-muted cursor-not-allowed'
  }

  return props.isSelected
    ? 'border-solid border-2 border-brand-emphasis bg-brand-muted-rest text-neutral'
    : 'border-solid border-1 border-neutral-muted bg-surface-l0 text-neutral hover:border-brand-emphasis'
})
</script>

<template>
  <button
    type="button"
    class="addon-card w-full text-left rounded-[6px] p-4 transition-all duration-200 text-left"
    :class="[buttonClasses, 'flex flex-col gap-2']"
    :disabled="isDisabled"
    @click="!isDisabled && emit('select')"
  >
    <div class="flex items-start justify-between gap-2">
      <div class="flex-1">
        <h3 class="text-subtitle1">
          {{ addon.name }}
        </h3>
        <p class="text-sm text-neutral-muted mt-2">
          {{ addon.description }}
        </p>
      </div>
      <span class="text-subtitle1 text-brand-emphasis">
        {{ formatCurrency(addon.price) }}
      </span>
    </div>

    <div class="grid gap-2 text-xs text-neutral-quiet">
      <div v-if="hasTime">{{ formatTimeRange() }}</div>
      <div v-if="remainingSpots">{{ remainingSpots }}</div>
      <div v-if="isDisabled && disabledReason" class="text-xs text-danger font-medium">
        {{ disabledReason }}
      </div>
    </div>
  </button>
</template>

<style scoped>
.addon-card {
  box-shadow: 0px 4px 16px rgba(0, 0, 0, 0.06);
}
.addon-card:hover:not(:disabled) {
  transform: translateY(-1px);
}
</style>
