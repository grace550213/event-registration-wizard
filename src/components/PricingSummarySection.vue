<script setup>
import { computed } from 'vue'
import { useI18n } from '@/i18n'
import { useRegistrationForm } from '@/composables/useRegistrationForm'
import { addons } from '@/mocks/addons'
import { event } from '@/mocks/event'
import ReviewCard from './ReviewCard.vue'

const { t } = useI18n()
const { formState } = useRegistrationForm()

/** Currency formatter — outputs $X,XXX.XX */
const fmt = (value) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)

const ticketType = computed(() =>
  event.ticketTypes.find((tt) => tt.id === formState.selectedTicketId) ?? { price: 0, name: '' },
)
const ticketName = computed(() => t(ticketType.value.name))
const ticketPrice = computed(() => ticketType.value.price)

const workshopItems = computed(() =>
  formState.selectedAddons.workshops
    .map((id) => addons.find((a) => a.id === id))
    .filter(Boolean),
)

const mealItems = computed(() =>
  formState.selectedAddons.meals
    .map((id) => addons.find((a) => a.id === id))
    .filter(Boolean),
)

const merchandiseItems = computed(() =>
  Object.entries(formState.selectedAddons.merchandise)
    .filter(([, sel]) => sel.quantity > 0)
    .map(([id, sel]) => {
      const item = addons.find((a) => a.id === id)
      return item ? { ...item, quantity: sel.quantity } : null
    })
    .filter(Boolean),
)

const workshopsSubtotal = computed(() =>
  workshopItems.value.reduce((sum, a) => sum + a.price, 0),
)
const mealsSubtotal = computed(() =>
  mealItems.value.reduce((sum, a) => sum + a.price, 0),
)
const merchandiseSubtotal = computed(() =>
  merchandiseItems.value.reduce((sum, a) => sum + a.price * a.quantity, 0),
)

/** VIP gets 10 % off workshops */
const workshopDiscount = computed(() =>
  formState.selectedTicketId === 'vip'
    ? Number((workshopsSubtotal.value * 0.1).toFixed(2))
    : 0,
)

const grandTotal = computed(
  () =>
    ticketPrice.value +
    workshopsSubtotal.value +
    mealsSubtotal.value +
    merchandiseSubtotal.value -
    workshopDiscount.value,
)
</script>

<template>
  <ReviewCard :title="t('review.pricingSummary')">
    <!-- Ticket -->
    <div class="flex items-center justify-between gap-2 py-1 text-sm text-neutral-muted">
      <span>{{ ticketName }} {{ t('addons.ticket') }}</span>
      <span>{{ fmt(ticketPrice) }}</span>
    </div>

    <!-- Workshops -->
    <div
      v-for="item in workshopItems"
      :key="item.id"
      class="flex items-center justify-between gap-2 py-1 text-sm text-neutral-muted"
    >
      <span>{{ item.name }}</span>
      <span>{{ fmt(item.price) }}</span>
    </div>

    <!-- Meals -->
    <div
      v-for="item in mealItems"
      :key="item.id"
      class="flex items-center justify-between gap-2 py-1 text-sm text-neutral-muted"
    >
      <span>{{ item.name }}</span>
      <span>{{ fmt(item.price) }}</span>
    </div>

    <!-- Merchandise -->
    <div
      v-for="item in merchandiseItems"
      :key="item.id"
      class="flex items-center justify-between gap-2 py-1 text-sm text-neutral-muted"
    >
      <span>{{ item.name }} ×{{ item.quantity }}</span>
      <span>{{ fmt(item.price * item.quantity) }}</span>
    </div>

    <!-- Discount -->
    <div
      v-if="workshopDiscount > 0"
      class="flex items-center justify-between gap-2 py-1 text-sm text-brand"
    >
      <span>{{ t('review.workshopDiscount') }}</span>
      <span>-{{ fmt(workshopDiscount) }}</span>
    </div>

    <!-- Divider -->
    <div class="h-px my-1 divider-default border-b-none border-x-none border-t border-solid" />

    <!-- Grand Total -->
    <div class="flex items-center justify-between gap-2 py-1 text-sm font-semibold text-neutral">
      <span>{{ t('review.grandTotal') }}</span>
      <span>{{ fmt(grandTotal) }}</span>
    </div>
  </ReviewCard>
</template>
