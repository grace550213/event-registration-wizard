<script setup>
import { useI18n } from '@/i18n'

const props = defineProps({
  session: { type: Object, required: true },
  isSelected: { type: Boolean, default: false },
  isDisabled: { type: Boolean, default: false },
  locale: { type: String, default: 'en' },
})

const emit = defineEmits(['select'])

const { t } = useI18n()

const getTrackClasses = () => {
  switch (props.session.track) {
    case 'main':    return 'bg-gray-50 text-gray-700 text-xs font-medium px-3 py-1 rounded-full'
    case 'devops':  return 'bg-orange-50 text-orange-600 text-xs font-medium px-3 py-1 rounded-full'
    case 'backend': return 'bg-blue-50 text-blue-600 text-xs font-medium px-3 py-1 rounded-full'
    case 'frontend': return 'bg-yellow-200 text-yellow-900 text-xs font-medium px-3 py-1 rounded-full'
    default:        return 'bg-surface-l2 text-neutral text-xs font-medium px-3 py-1 rounded-full'
  }
}

const formatTimeRange = () => {
  const fmt = (iso) => new Date(iso).toLocaleTimeString(props.locale, { hour: '2-digit', minute: '2-digit' })
  return `${fmt(props.session.date)} – ${fmt(props.session.endDate)}`
}

const remaining = () => props.session.capacity - props.session.registered
const remainingRatio = () => remaining() / props.session.capacity

const getCapacityText = () => {
  if (remaining() <= 0) return t('sessionSelection.soldOut')
  return t('sessionSelection.remaining', { count: remaining() })
}

const getCapacityPercent = () => (remaining() <= 0 ? 100 : Math.round(100 - remainingRatio() * 100))

// High ratio = many spots left = safe (brand); low ratio = few spots = warning (orange)
const getCapacityClasses = () => {
  if (remaining() <= 0) return 'text-danger-emphasis'
  return remainingRatio() > 0.5 ? 'text-brand-emphasis' : 'text-orange-700'
}

const getProgressClasses = () => {
  if (remaining() <= 0) return 'bg-orange-600'
  return remainingRatio() > 0.5 ? 'bg-brand-emphasis-rest' : 'bg-orange-600'
}

const handleClick = () => {
  if (!props.isDisabled) emit('select')
}
</script>

<template>
  <button
    class="session-card w-full text-left rounded-[6px] border-solid transition-all duration-200 p-4"
    :class="[
      isDisabled
        ? 'border-1 border-neutral-muted bg-surface-l2 text-neutral-muted cursor-not-allowed'
        : isSelected
          ? 'border-2 border-brand-emphasis bg-brand-muted-rest text-neutral'
          : 'border-1 border-neutral-muted bg-surface-l0 text-neutral hover:border-brand-emphasis',
    ]"
    :disabled="isDisabled"
    @click="handleClick"
  >
    <div class="row items-start justify-between gap-3 mb-2">
      <div :class="getTrackClasses()">{{ session.track.toUpperCase() }}</div>
      <div class="flex-shrink-0">
        <div
          class="flex items-center justify-center w-6 h-6 rounded border-solid border-1 transition-all duration-150"
          :class="[isSelected ? 'bg-brand-emphasis-rest border-brand-emphasis' : 'bg-surface-l1 border-neutral-emphasis']"
        >
          <q-icon v-if="isSelected" name="check" class="text-[14px] text-inverse" />
        </div>
      </div>
    </div>

    <h4 class="text-subtitle1 text-neutral mb-1 line-clamp-2">{{ session.title }}</h4>
    <div class="text-sm text-neutral-muted mb-1">{{ session.speaker }}, {{ session.speakerTitle }}</div>
    <div class="text-xs text-neutral-quiet mb-1">{{ formatTimeRange() }}</div>

    <div class="mb-1">
      <div class="h-2 w-full overflow-hidden rounded-full bg-surface-l2">
        <div class="h-full rounded-full" :class="getProgressClasses()" :style="`width: ${getCapacityPercent()}%`" />
      </div>
    </div>

    <div :class="['text-xs font-medium', getCapacityClasses()]">{{ getCapacityText() }}</div>
  </button>
</template>

<style scoped>
.session-card {
  box-shadow:
    0px 1px 3px rgba(0, 0, 0, 0.04),
    0px 4px 16px rgba(0, 0, 0, 0.08);
}

.session-card:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.12);
}

.line-clamp-2 {
  display: -webkit-box;
  line-clamp: 2;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
