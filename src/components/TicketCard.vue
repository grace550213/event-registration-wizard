<script setup>
import { useI18n } from '@/i18n'

const { t } = useI18n()

/**
   * TicketCard component - Displays a single ticket option with perks
   *
   * Props:
   * - ticket: Ticket object with id, name, price, description, perks
   * - isSelected: Boolean indicating if this ticket is selected
   *
   * Emits:
   * - select: Emitted when ticket is clicked
   */
  defineProps({
    ticket: {
      type: Object,
      required: true,
      validator: (ticket) =>
        ticket.id &&
        ticket.name &&
        ticket.price !== undefined &&
        Array.isArray(ticket.perks),
    },
    isSelected: {
      type: Boolean,
      default: false,
    },
  })

  defineEmits(['select'])
</script>

<template>
  <button
    class="ticket-card flex flex-col p-5 rounded-[6px] text-left text-neutral-muted transition-all duration-200 gap-4 hover:cursor-pointer"
    :class="[
      isSelected
        ? 'border-2 border-brand-emphasis bg-brand-muted-rest'
        : 'border border-neutral-muted hover:border-brand-emphasis bg-surface-l1',
    ]"
    @click="$emit('select')"
  >
    <div class="flex items-start justify-between gap-4">
      <h3 class="text-subtitle1 text-neutral">{{ t(ticket.name) }}</h3>
      <span class="text-subtitle1 text-neutral">${{ ticket.price }}</span>
    </div>

    <p class="text-sm text-neutral-muted">{{ t(ticket.description) }}</p>

    <ul class="flex flex-col gap-3 pl-0">
      <li
        v-for="perk in ticket.perks"
        :key="perk"
        class="flex items-start gap-2"
      >
        <q-icon
          name="check"
          class="h-3.5 w-3.5 text-[10px] text-inverse rounded-full bg-brand-emphasis-rest"
        />
        <span class="text-sm text-neutral-muted leading-6">{{ t(perk) }}</span>
      </li>
    </ul>

    <div
      v-if="isSelected"
      class="mt-auto"
    >
      <span
        class="inline-flex items-center text-xs font-medium px-3 py-1 text-inverse gap-1 rounded-full bg-green-700"
      >
        <q-icon
          name="check"
          class="text-[11px]"
        />
        {{ t('ticket.selected') }}
      </span>
    </div>
  </button>
</template>

<style scoped>
  .ticket-card {
    box-shadow:
      0px 4px 16px 0px rgba(0, 0, 0, 0.08),
      0px 1px 3px 0px rgba(0, 0, 0, 0.04);
    width: 100%;
    height: 100%;
  }

  .ticket-card:hover:not(:disabled) {
    transform: translateY(-1px);
  }

  .ticket-card:active:not(:disabled) {
    transform: translateY(0);
  }
</style>
