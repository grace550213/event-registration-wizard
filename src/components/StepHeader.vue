<script setup>
import { event } from '@/mocks/event'
import logo from '@/assets/logo.svg'
import { useI18n } from '@/i18n'

const { locale, availableLocales, setLocale, t } = useI18n()
</script>

<template>
  <div class="flex flex-col gap-4 px-12 py-4 bg-surface-l0 border-b border-neutral-muted md:flex-row md:items-center md:justify-between">
    <div class="flex items-center gap-3">
      <div class="logo-container flex items-center justify-center w-10 h-10 rounded-lg bg-brand-emphasis-rest">
        <img :src="logo" alt="Event logo" class="logo-image" />
      </div>

      <h1 class="text-h4 font-semibold text-neutral-default leading-none">{{ event.name }}</h1>
    </div>

    <div class="flex items-center gap-3 text-sm text-neutral-muted">
      <span>{{ t('language.label') }}</span>
      <select
        class="rounded border border-neutral-muted bg-surface-l1 px-3 py-2 text-neutral-default"
        :value="locale"
        @change="setLocale($event.target.value)"
      >
        <option v-for="lang in availableLocales" :key="lang.code" :value="lang.code">
          {{ lang.label }}
        </option>
      </select>
    </div>
  </div>
</template>

<style scoped>
.logo-image {
  width: 28px;
  height: auto;
}
</style>
