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

  // Clear merchandise size error as soon as user picks a size
  const handleSizeUpdate = (itemId, value) => {
    setMerchandiseSize(itemId, value)
    if (errors.merchandise[itemId]) {
      errors.merchandise[itemId] = ''
    }
  }
  const { t } = useI18n()

  const isLoading = ref(false)
  const selectedCategory = ref('workshops')

  const categories = [
    { value: 'workshops', label: t('addons.workshopSection') },
    { value: 'meals', label: t('addons.mealSection') },
    { value: 'merchandise', label: t('addons.merchandiseSection') },
  ]

  const workshopItems = computed(() =>
    addons.filter((addon) => addon.category === 'workshop'),
  )
  const mealItems = computed(() =>
    addons.filter((addon) => addon.category === 'meal'),
  )
  const merchandiseItems = computed(() =>
    addons.filter((addon) => addon.category === 'merchandise'),
  )

  const displayedItems = computed(() => {
    if (selectedCategory.value === 'workshops') return workshopItems.value
    if (selectedCategory.value === 'meals') return mealItems.value
    if (selectedCategory.value === 'merchandise') return merchandiseItems.value
    return []
  })

  const selectedSessionItems = computed(() =>
    sessions.filter((session) =>
      formState.selectedSessionIds.includes(session.id),
    ),
  )

  const parseTimestamp = (timestamp) => new Date(timestamp).getTime()
  const hasTimeConflict = (workshop) =>
    selectedSessionItems.value.some((session) => {
      const sessionStart = parseTimestamp(session.date)
      const sessionEnd = parseTimestamp(session.endDate)
      const workshopStart = parseTimestamp(workshop.date)
      const workshopEnd = parseTimestamp(workshop.endDate)
      return sessionStart < workshopEnd && workshopStart < sessionEnd
    })

  const isWorkshopSelected = (addon) =>
    formState.selectedAddons.workshops.includes(addon.id)
  const isMealSelected = (addon) =>
    formState.selectedAddons.meals.includes(addon.id)
  const merchandiseSelection = computed(
    () => formState.selectedAddons.merchandise,
  )

  const selectedWorkshopItems = computed(() =>
    workshopItems.value.filter((addon) => isWorkshopSelected(addon)),
  )
  const selectedMealItems = computed(() =>
    mealItems.value.filter((addon) => isMealSelected(addon)),
  )
  const selectedMerchandiseItems = computed(() =>
    Object.entries(merchandiseSelection.value)
      .filter(([, selection]) => selection.quantity > 0)
      .map(([addonId, selection]) => {
        const item = merchandiseItems.value.find(
          (addon) => addon.id === addonId,
        )
        return item
          ? {
              ...item,
              quantity: selection.quantity,
              size: selection.size,
            }
          : null
      })
      .filter(Boolean),
  )

  const ticketType = computed(
    () =>
      event.ticketTypes.find(
        (ticket) => ticket.id === formState.selectedTicketId,
      ) ?? {
        price: 0,
        name: '',
      },
  )

  const ticketName = computed(() => t(ticketType.value.name))
  const ticketPrice = computed(() => ticketType.value.price)
  const workshopsSubtotal = computed(() =>
    selectedWorkshopItems.value.reduce((sum, addon) => sum + addon.price, 0),
  )
  const mealsSubtotal = computed(() =>
    selectedMealItems.value.reduce((sum, addon) => sum + addon.price, 0),
  )
  const merchandiseSubtotal = computed(() =>
    selectedMerchandiseItems.value.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    ),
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

  const isWorkshopDisabled = (addon) =>
    addon.registered >= addon.capacity || hasTimeConflict(addon)

  const disabledReason = (addon) => {
    if (addon.registered >= addon.capacity) {
      return t('addons.soldOut')
    }
    if (hasTimeConflict(addon)) {
      return t('addons.workshopConflict')
    }
    return ''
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
  <QLayout view="hHh lR fFf">
    <StepHeader />

    <QPageContainer>
      <QPage class="flex flex-col">
        <div
          class="h-px divider-default border-b-none border-x-none border-t border-solid"
        />

        <div class="px-12 py-6 bg-surface-l0">
          <Stepper
            class="max-w-[1200px] mx-auto"
            :current-step="3"
          />
        </div>

        <div
          class="h-px divider-default border-b-none border-x-none border-t border-solid"
        />

        <div class="flex-1 px-12 py-8 overflow-y-auto bg-surface-l0">
          <div
            class="max-w-[1200px] mx-auto grid gap-8 lg:grid-cols-[1fr_320px]"
          >
            <!-- Main Content -->
            <div class="space-y-6">
              <section class="flex flex-col gap-6">
                <!-- Title -->
                <h2 class="text-h3 text-neutral-default">
                  {{ t('addons.title') }}
                </h2>

                <!-- Category Tabs -->
                <div
                  class="category-tab flex gap-2 bg-surface-l2 rounded-[10px] p-1 w-fit"
                >
                  <button
                    v-for="cat in categories"
                    :key="cat.value"
                    type="button"
                    class="px-4 py-2 rounded-[10px] border-none text-sm font-medium transition-all duration-150"
                    :class="[
                      selectedCategory === cat.value
                        ? 'bg-brand-emphasis-rest text-inverse'
                        : 'bg-surface-l2 text-neutral-muted hover:bg-surface-l0',
                    ]"
                    @click="selectedCategory = cat.value"
                  >
                    {{ cat.label }}
                  </button>
                </div>

                <!-- Shipping Banner (shown whenever any merchandise is in the cart) -->
                <div v-if="hasMerchandiseSelected">
                  <ShippingBanner />
                </div>

                <!-- Items Grid - Single Column -->
                <div class="space-y-6">
                  <template v-if="selectedCategory === 'workshops'">
                    <AddonCard
                      v-for="addon in displayedItems"
                      :key="addon.id"
                      :addon="addon"
                      :is-selected="isWorkshopSelected(addon)"
                      :is-disabled="isWorkshopDisabled(addon)"
                      :disabled-reason="disabledReason(addon)"
                      @select="selectWorkshopAddon(addon.id)"
                    />
                  </template>

                  <template v-else-if="selectedCategory === 'meals'">
                    <AddonCard
                      v-for="addon in displayedItems"
                      :key="addon.id"
                      :addon="addon"
                      :is-selected="isMealSelected(addon)"
                      @select="toggleMealAddon(addon.id)"
                    />
                  </template>

                  <template v-else-if="selectedCategory === 'merchandise'">
                    <MerchandiseItem
                      v-for="item in displayedItems"
                      :key="item.id"
                      :item="item"
                      :quantity="merchandiseSelection[item.id]?.quantity ?? 0"
                      :size="merchandiseSelection[item.id]?.size ?? ''"
                      :error="errors.merchandise[item.id] || ''"
                      @update:quantity="(value) => setMerchandiseQuantity(item.id, value)"
                      @update:size="(value) => handleSizeUpdate(item.id, value)"
                    />
                  </template>
                </div>
              </section>
            </div>

            <!-- Right Sidebar: Order Summary -->
            <div class="sticky top-8 h-fit">
              <OrderSummary
                :ticket-name="ticketName"
                :ticket-price="ticketPrice"
                :selected-workshops="selectedWorkshopItems"
                :selected-meals="selectedMealItems"
                :selected-merchandise="selectedMerchandiseItems"
                :workshop-discount="workshopDiscount"
                :total="totalPrice"
              />
            </div>
          </div>
        </div>

        <div
          class="h-px divider-default border-b-none border-x-none border-t border-solid"
        />

        <div class="px-12 py-4 bg-surface-l0 border-t border-neutral-muted">
          <div class="max-w-[1200px] mx-auto">
            <ActionBar
              :is-next-disabled="false"
              :is-previous-hidden="false"
              :is-loading="isLoading"
              :next-label="t('actionBar.reviewStepLabel')"
              :previous-label="t('actionBar.back')"
              @next="handleNext"
              @previous="handlePrevious"
            />
          </div>
        </div>
      </QPage>
    </QPageContainer>
  </QLayout>
</template>

<style scoped>
  .addons-grid {
    display: grid;
    gap: 2rem;
  }
  .category-tab {
    transition: all 150ms cubic-bezier(0.4, 0, 0.2, 1);
  }
</style>
