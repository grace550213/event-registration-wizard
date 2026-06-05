<script setup>
  import { event } from '@/mocks/event'
  import TicketCard from './TicketCard.vue'
  import { useI18n } from '@/i18n'

  const { t } = useI18n()

  /**
   * TicketSelector component - Displays all available ticket types
   *
   * Props:
   * - modelValue: ID of the selected ticket
   *
   * Emits:
   * - update:modelValue: Emitted when a ticket is selected
   */
  defineProps({
    modelValue: {
      type: String,
      default: null,
    },
  })

  defineEmits(['update:modelValue'])
</script>

<template>
  <section class="ticket-selector flex flex-col">
    <!-- Title -->
    <h2 class="text-subtitle1 text-neutral pb-4">
      {{ t('ticketSelector.title') }}
    </h2>

    <!-- Tickets Grid grid grid-cols-3-->
    <div class="row q-col-gutter-md items-stretch">
      <div
        v-for="ticket in event.ticketTypes"
        :key="ticket.id"
        class="col-12 col-sm-6 col-md-4"
      >
        <TicketCard
          :ticket="ticket"
          :is-selected="modelValue === ticket.id"
          @select="$emit('update:modelValue', ticket.id)"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
  .ticket-selector {
    width: 100%;
  }

  /* @media (max-width: 1024px) {
  .grid {
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  }
} */
</style>
