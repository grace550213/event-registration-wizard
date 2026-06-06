<script setup>
  import { useI18n } from '@/i18n'

  const { t } = useI18n()
</script>

<template>
  <div
    class="rounded-[8px] border border-solid border-info-emphasis bg-info-subtle-rest p-4 text-sm text-neutral flex flex-nowrap items-start gap-3"
  >
      <q-icon
        name="info"
        size="16px"
        class="text-info"
      />
      <div>
        <p class="font-semibold mb-1">{{ t('addons.shippingBannerTitle') }}</p>
        <p>{{ t('addons.shippingBanner') }}</p>
      </div>
  </div>
</template>
