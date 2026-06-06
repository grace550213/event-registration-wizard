<script setup>
import { computed, ref } from 'vue'
import { addons } from '@/mocks/addons'
import { sessions } from '@/mocks/sessions'
import { event } from '@/mocks/event'
import { useRegistrationForm } from '@/composables/useRegistrationForm'
import { useI18n } from '@/i18n'
import StepHeader from './StepHeader.vue'
import Stepper from './Stepper.vue'
import ActionBar from './ActionBar.vue'
import TabSelector from './TabSelector.vue'
import AddonCard from './AddonCard.vue'
import MerchandiseItem from './MerchandiseItem.vue'
import OrderSummary from './OrderSummary.vue'
import ShippingBanner from './ShippingBanner.vue'

const emit = defineEmits(['complete', 'previous'])

const {
  formState,
  errors,
  selectWorkshopAddon,
  toggleMealAddon,
  setMerchandiseQuantity,
  setMerchandiseSize,
  hasMerchandiseSelected,
} = useRegistrationForm()

const { t } = useI18n()

const isLoading = ref(false)
const selectedCategory = ref('workshops')

const categoryItems = computed(() => [
  { value: 'workshops', label: t('addons.workshopSection') },
  { value: 'meals', label: t('addons.mealSection') },
  { value: 'merchandise', label: t('addons.merchandiseSection') },
])

const workshopItems = computed(() => addons.filter((a) => a.category === 'workshop'))
const mealItems = computed(() => addons.filter((a) => a.category === 'meal'))
const merchandiseItems = computed(() => addons.filter((a) => a.category === 'merchandise'))

const displayedItems = computed(() => {
  if (selectedCategory.value === 'workshops') return workshopItems.value
  if (selectedCategory.value === 'meals') return mealItems.value
  if (selectedCategory.value === 'merchandise') return merchandiseItems.value
  return []
})

const selectedSessionItems = computed(() =>
  sessions.filter((s) => formState.selectedSessionIds.includes(s.id)),
)

const parseTimestamp = (ts) => new Date(ts).getTime()

const hasTimeConflict = (workshop) =>
  selectedSessionItems.value.some(
    (s) =>
      parseTimestamp(s.date) < parseTimestamp(workshop.endDate) &&
      parseTimestamp(workshop.date) < parseTimestamp(s.endDate),
  )

const isWorkshopSelected = (addon) => formState.selectedAddons.workshops.includes(addon.id)
const isMealSelected = (addon) => formState.selectedAddons.meals.includes(addon.id)
const merchandiseSelection = computed(() => formState.selectedAddons.merchandise)

const selectedWorkshopItems = computed(() => workshopItems.value.filter(isWorkshopSelected))
const selectedMealItems = computed(() => mealItems.value.filter(isMealSelected))
const selectedMerchandiseItems = computed(() =>
  Object.entries(merchandiseSelection.value)
    .filter(([, sel]) => sel.quantity > 0)
    .map(([id, sel]) => {
      const item = merchandiseItems.value.find((a) => a.id === id)
      return item ? { ...item, quantity: sel.quantity, size: sel.size } : null
    })
    .filter(Boolean),
)

const ticketType = computed(
  () => event.ticketTypes.find((ticket) => ticket.id === formState.selectedTicketId) ?? { price: 0, name: '' },
)
const ticketName = computed(() => t(ticketType.value.name))
const ticketPrice = computed(() => ticketType.value.price)

const workshopsSubtotal = computed(() =>
  selectedWorkshopItems.value.reduce((sum, a) => sum + a.price, 0),
)
const mealsSubtotal = computed(() =>
  selectedMealItems.value.reduce((sum, a) => sum + a.price, 0),
)
const merchandiseSubtotal = computed(() =>
  selectedMerchandiseItems.value.reduce((sum, i) => sum + i.price * i.quantity, 0),
)
const workshopDiscount = computed(() =>
  formState.selectedTicketId === 'vip'
    ? Number((workshopsSubtotal.value * 0.1).toFixed(2))
    : 0,
)
const totalPrice = computed(
  () =>
    ticketPrice.value +
    workshopsSubtotal.value +
    mealsSubtotal.value +
    merchandiseSubtotal.value -
    workshopDiscount.value,
)

const isWorkshopDisabled = (addon) => addon.registered >= addon.capacity || hasTimeConflict(addon)

const disabledReason = (addon) => {
  if (addon.registered >= addon.capacity) return t('addons.soldOut')
  if (hasTimeConflict(addon)) return t('addons.workshopConflict')
  return ''
}

// Clear size error as soon as the user picks a size
const handleSizeUpdate = (itemId, value) => {
  setMerchandiseSize(itemId, value)
  if (errors.merchandise[itemId]) {
    errors.merchandise[itemId] = ''
  }
}

const handleNext = async () => {
  isLoading.value = true
  try {
    await new Promise((resolve) => setTimeout(resolve, 300))
    emit('complete', {
      addons: {
        workshops: [...formState.selectedAddons.workshops],
        meals: [...formState.selectedAddons.meals],
        merchandise: { ...formState.selectedAddons.merchandise },
      },
    })
  } finally {
    isLoading.value = false
  }
}

const handlePrevious = () => emit('previous')
</script>

<template>
  <q-layout>
    <StepHeader />

    <q-page-container>
      <q-page class="flex flex-col">
        <div class="h-px divider-default border-b-none border-x-none border-t border-solid" />

        <div class="px-12 py-6 bg-surface-l0">
          <Stepper class="max-w-[1200px] mx-auto" :current-step="3" />
        </div>

        <div class="h-px divider-default border-b-none border-x-none border-t border-solid" />

        <div class="flex-1 px-12 py-8 overflow-y-auto bg-surface-l0">
          <div class="max-w-[1200px] mx-auto grid gap-8 lg:grid-cols-[1fr_320px]">
            <!-- Main Content -->
            <div class="space-y-6">
              <section class="flex flex-col gap-6">
                <h2 class="text-h3 text-neutral-default">{{ t('addons.title') }}</h2>

                <TabSelector v-model="selectedCategory" :items="categoryItems" />

                <!-- Shipping banner shown on any tab whenever merchandise is in the cart -->
                <ShippingBanner v-if="hasMerchandiseSelected" />

                <div class="space-y-6">
                  <template v-if="selectedCategory === 'workshops'">
                    <AddonCard v-for="addon in displayedItems" :key="addon.id" :addon="addon"
                      :is-selected="isWorkshopSelected(addon)" :is-disabled="isWorkshopDisabled(addon)"
                      :disabled-reason="disabledReason(addon)" @select="selectWorkshopAddon(addon.id)" />
                  </template>

                  <template v-else-if="selectedCategory === 'meals'">
                    <AddonCard v-for="addon in displayedItems" :key="addon.id" :addon="addon"
                      :is-selected="isMealSelected(addon)" @select="toggleMealAddon(addon.id)" />
                  </template>

                  <template v-else-if="selectedCategory === 'merchandise'">
                    <MerchandiseItem v-for="item in displayedItems" :key="item.id" :item="item"
                      :quantity="merchandiseSelection[item.id]?.quantity ?? 0"
                      :size="merchandiseSelection[item.id]?.size ?? ''" :error="errors.merchandise[item.id] || ''"
                      @update:quantity="(v) => setMerchandiseQuantity(item.id, v)"
                      @update:size="(v) => handleSizeUpdate(item.id, v)" />
                  </template>
                </div>
              </section>
            </div>

            <!-- Right Sidebar: Order Summary -->
            <div class="sticky top-8 h-fit">
              <OrderSummary :ticket-name="ticketName" :ticket-price="ticketPrice"
                :selected-workshops="selectedWorkshopItems" :selected-meals="selectedMealItems"
                :selected-merchandise="selectedMerchandiseItems" :workshop-discount="workshopDiscount"
                :total="totalPrice" />
            </div>
          </div>
        </div>

        <div class="h-px divider-default border-b-none border-x-none border-t border-solid" />

        <div class="px-12 py-4 bg-surface-l0 border-t border-neutral-muted">
          <div class="max-w-[1200px] mx-auto">
            <ActionBar :is-next-disabled="false" :is-previous-hidden="false" :is-loading="isLoading"
              :next-label="t('actionBar.reviewStepLabel')" :previous-label="t('actionBar.back')" @next="handleNext"
              @previous="handlePrevious" />
          </div>
        </div>
      </q-page>
    </q-page-container>
  </q-layout>
</template>
