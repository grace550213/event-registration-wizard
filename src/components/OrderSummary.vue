<script setup>
import { useI18n } from '@/i18n'

const props = defineProps({
  ticketName: {
    type: String,
    default: '',
  },
  ticketPrice: {
    type: Number,
    default: 0,
  },
  selectedWorkshops: {
    type: Array,
    default: () => [],
  },
  selectedMeals: {
    type: Array,
    default: () => [],
  },
  selectedMerchandise: {
    type: Array,
    default: () => [],
  },
  workshopDiscount: {
    type: Number,
    default: 0,
  },
  total: {
    type: Number,
    default: 0,
  },
})

const { t } = useI18n()

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value)
</script>

<template>
  <section class="order-summary rounded-[14px] border border-neutral-muted bg-surface-l1 p-6">
    <h3 class="text-subtitle1 font-semibold text-neutral mb-4">{{ t('addons.orderSummary') }}</h3>

    <div class="space-y-3 text-sm text-neutral-muted border-b border-neutral-muted pb-4 mb-4">
      <!-- Ticket -->
      <div class="flex items-center justify-between gap-2">
        <span>{{ ticketName }} {{ t('addons.ticket') }}</span>
        <span>{{ formatCurrency(ticketPrice) }}</span>
      </div>

      <!-- Workshops -->
      <div v-for="workshop in selectedWorkshops" :key="workshop.id" class="flex items-center justify-between gap-2">
        <span class="text-xs">{{ workshop.name }}</span>
        <span>{{ formatCurrency(workshop.price) }}</span>
      </div>

      <!-- Meals -->
      <div v-for="meal in selectedMeals" :key="meal.id" class="flex items-center justify-between gap-2">
        <span class="text-xs">{{ meal.name }}</span>
        <span>{{ formatCurrency(meal.price) }}</span>
      </div>

      <!-- Merchandise -->
      <div v-for="item in selectedMerchandise" :key="item.id" class="flex items-center justify-between gap-2">
        <span class="text-xs">{{ item.name }} ×{{ item.quantity }}</span>
        <span>{{ formatCurrency(item.price * item.quantity) }}</span>
      </div>
    </div>

    <!-- Discount -->
    <div v-if="workshopDiscount > 0" class="flex items-center justify-between text-sm text-brand-emphasis">
      <span>{{ t('addons.workshopDiscount') }}</span>
      <span>-{{ formatCurrency(workshopDiscount) }}</span>
    </div>

     <div class="h-px my-4 divider-muted border-b-none border-x-none border-t border-solid" />

    <!-- Total -->
      <div class="flex items-center justify-between font-semibold text-neutral">
        <span>{{ t('addons.total') }}</span>
        <span>{{ formatCurrency(total) }}</span>
      </div>
  </section>
</template>

<style scoped>
.order-summary {
  min-width: 320px;
}
</style>
