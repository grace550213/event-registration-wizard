<script setup>
  import { useI18n } from '@/i18n'

  /**
   * SessionCard Component - Displays a single session with selection state
   *
   * @param {Object} session - Session object with id, title, speaker, track, time info
   * @param {Boolean} isSelected - Whether this session is currently selected
   * @param {Boolean} isDisabled - Whether session is full or otherwise disabled
   * @param {String} locale - Current locale for date/time formatting
   *
   * @emits select - When session is selected/deselected
   */
  const props = defineProps({
    session: {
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
    locale: {
      type: String,
      default: 'en',
    },
  })

  const emit = defineEmits(['select'])

  const { t } = useI18n()

  /**
   * Determine badge styling based on track type
   */
  const getTrackClasses = () => {
    switch (props.session.track) {
      case 'main':
        return 'bg-gray-50 text-gray-700 text-xs font-medium px-3 py-1 rounded-full'
      case 'devops':
        return 'bg-orange-50 text-orange-600 text-xs font-medium px-3 py-1 rounded-full'
      case 'backend':
        return 'bg-blue-50 text-blue-600 text-xs font-medium px-3 py-1 rounded-full'
      case 'frontend':
        return 'bg-yellow-200 text-yellow-900 text-xs font-medium px-3 py-1 rounded-full'
      default:
        return 'bg-surface-l2 text-neutral-default text-xs font-medium px-3 py-1 rounded-full'
    }
  }

  /**
   * Format time range for display
   */
  const formatTimeRange = () => {
    const startTime = new Date(props.session.date).toLocaleTimeString(
      props.locale,
      {
        hour: '2-digit',
        minute: '2-digit',
      },
    )
    const endTime = new Date(props.session.endDate).toLocaleTimeString(
      props.locale,
      {
        hour: '2-digit',
        minute: '2-digit',
      },
    )
    return `${startTime} – ${endTime}`
  }

  /**
   * Get remaining spots text or "Full" status
   */
  const getCapacityText = () => {
    const remaining = props.session.capacity - props.session.registered
    if (remaining <= 0) {
      return t('sessionSelection.soldOut')
    }
    return t('sessionSelection.remaining', { count: remaining })
  }

  const getRemainingPercent = () => {
    const remaining = props.session.capacity - props.session.registered
    if (remaining <= 0) return 0
    return Math.round((remaining / props.session.capacity) * 100)
  }

  const getCapacityClasses = () => {
    const remaining = props.session.capacity - props.session.registered
    if (remaining <= 0) {
      return 'text-danger-emphasis'
    }
 
    const ratio = remaining / props.session.capacity
    return ratio > 0.5 ? 'text-orange-700' : 'text-brand-emphasis'
  }

  const getProgressClasses = () => {
    const remaining = props.session.capacity - props.session.registered
    if (remaining <= 0) {
      return 'bg-orange-600'
    }

    const ratio = remaining / props.session.capacity
    return ratio > 0.5 ? 'bg-orange-600' : 'bg-brand-emphasis-rest'
  }

  const handleClick = () => {
    if (!props.isDisabled) {
      emit('select')
    }
  }
</script>

<template>
  <button
    class="session-card w-full text-left rounded-[6px] border transition-all duration-200"
    :class="[
      'q-pa-md',
      isDisabled
        ? 'border-danger-emphasis bg-danger-quiet text-neutral-muted cursor-not-allowed'
        : isSelected
          ? 'border-2 border-brand-emphasis bg-brand-muted-rest text-neutral-default'
          : 'border border-neutral-muted bg-surface-l0 text-neutral-default hover:border-brand-emphasis',
    ]"
    :disabled="isDisabled"
    @click="handleClick"
  >
    <!-- Top section: Badge and Checkbox -->
    <div class="row items-start justify-between gap-3 q-mb-sm">
      <div :class="getTrackClasses()">
        {{ session.track.toUpperCase() }}
      </div>
      <div class="flex-shrink-0">
        <div
          class="flex items-center justify-center w-6 h-6 rounded border border-neutral-muted transition-all duration-150"
          :class="[
            isSelected
              ? 'bg-brand-emphasis-rest border-brand-emphasis'
              : 'bg-surface-l1',
          ]"
        >
          <q-icon
            v-if="isSelected"
            name="check"
            class="text-[14px] text-inverse"
          />
        </div>
      </div>
    </div>

    <!-- Session Title -->
    <h4 class="text-subtitle1 text-neutral q-mb-xs line-clamp-2">
      {{ session.title }}
    </h4>

    <!-- Speaker Info -->
    <div class="text-sm text-neutral-muted q-mb-xs">
      {{ session.speaker }}, {{ session.speakerTitle }}
    </div>

    <!-- Time and Description -->
    <div class="text-xs text-neutral-quiet q-mb-xs">
      {{ formatTimeRange() }}
    </div>

    <!-- Progress and Capacity -->
    <div class="q-mb-xs">
      <div class="h-2 w-full overflow-hidden rounded-full bg-surface-l2">
        <div
          class="h-full rounded-full"
          :class="getProgressClasses()"
          :style="`width: ${getRemainingPercent()}%`"
        ></div>
      </div>
    </div>

    <div :class="['text-xs font-medium', getCapacityClasses()]">
      {{ getCapacityText() }}
    </div>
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
