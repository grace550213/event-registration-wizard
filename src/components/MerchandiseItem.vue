<script setup>
  import { computed } from 'vue'
  import { useI18n } from '@/i18n'

  const props = defineProps({
    item: {
      type: Object,
      required: true,
    },
    quantity: {
      type: Number,
      default: 0,
    },
    size: {
      type: String,
      default: '',
    },
    error: {
      type: String,
      default: '',
    },
  })

  const emit = defineEmits(['update:quantity', 'update:size'])
  const { t } = useI18n()

  const hasSizes = computed(
    () => Array.isArray(props.item.sizes) && props.item.sizes.length > 0,
  )
  const canDecrease = computed(() => props.quantity > 0)
  const canIncrease = computed(
    () => props.quantity < (props.item.maxQuantity ?? 1),
  )
  const isAdded = computed(() => props.quantity > 0)

  const updateQuantity = (nextQuantity) => {
    const normalized = Math.max(
      0,
      Math.min(nextQuantity, props.item.maxQuantity ?? 1),
    )
    emit('update:quantity', normalized)
  }

  const handleSizeChange = (event) => {
    emit('update:size', event.target.value)
  }
</script>

<template>
  <div
    class="merch-card w-full rounded-[8px] border border-solid p-4 transition-all duration-200 flex flex-col gap-2"
    :class="[
      isAdded
        ? 'border-brand-emphasis bg-brand-muted-rest'
        : 'border-neutral-muted bg-surface-l0',
    ]"
  >
    <div class="flex items-start justify-between gap-4">
      <div class="flex-1">
        <h3 class="text-subtitle1 text-neutral">{{ item.name }}</h3>
        <p class="text-sm text-neutral-muted mt-1">{{ item.description }}</p>
      </div>
      <span class="text-subtitle1 text-neutral whitespace-nowrap"
        >${{ item.price }}</span
      >
    </div>
    <div class="flex items-center gap-2">
      <div
        v-if="hasSizes"
        class="flex items-center gap-2"
      >
        <label class="text-xs font-medium text-neutral-muted"
          >{{ t('addons.selectSize') }}:</label
        >
        <select
          class="rounded border border-neutral-muted bg-surface-l0 px-1 py-1 text-sm text-neutral"
          :value="size"
          @change="handleSizeChange"
        >
          <option value="">--</option>
          <option
            v-for="sizeOption in item.sizes"
            :key="sizeOption"
            :value="sizeOption"
          >
            {{ sizeOption }}
          </option>
        </select>
      </div>

      <div
        class="flex flex-col sm:flex-row sm:items-center gap-2 sm:justify-between"
      >
        <label class="text-xs font-medium text-neutral-muted"
          >{{ t('addons.quantity') }}:</label
        >
        <div class="flex items-center gap-1 w-fit">
          <button
            type="button"
            class="h-7 w-7 rounded-[6px] border-none bg-surface-l2 text-neutral font-semibold transition hover:bg-neutral-muted"
            :disabled="!canDecrease"
            :class="{ 'opacity-50 cursor-not-allowed': !canDecrease }"
            @click="updateQuantity(quantity - 1)"
          >
            −
          </button>
          <span
            class="min-w-[2rem] text-center text-sm font-semibold text-neutral"
            >{{ quantity }}</span
          >
          <button
            type="button"
            class="h-7 w-7 rounded-[6px] border-none bg-surface-l2 text-neutral font-semibold transition hover:bg-neutral-muted"
            :disabled="!canIncrease"
            :class="{ 'opacity-50 cursor-not-allowed': !canIncrease }"
            @click="updateQuantity(quantity + 1)"
          >
            +
          </button>
        </div>

        <span class="text-xs text-neutral-quiet">{{
          t('addons.maxQuantity', { count: item.maxQuantity })
        }}</span>
      </div>
    </div>

    <div
      v-if="error"
      class="text-xs text-danger font-medium"
    >
      {{ error }}
    </div>

    <div
      v-if="isAdded"
      class="border-t border-success-emphasis text-sm font-semibold text-success-emphasis"
    >
      ✓ {{ t('addons.addedToOrder') }}
    </div>
  </div>
</template>

<style scoped>
  .merch-card {
    min-height: auto;
  }
</style>
