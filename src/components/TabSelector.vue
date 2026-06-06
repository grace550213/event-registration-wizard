<script setup>
defineProps({
  items: { type: Array, required: true },
  modelValue: { type: String, required: true },
})
defineEmits(['update:modelValue'])
</script>

<template>
  <div class="flex gap-2 bg-surface-l2 rounded-[10px] p-1 w-fit">
    <button v-for="item in items" :key="item.value" type="button"
      class="px-4 py-2 rounded-[8px] border-none text-sm font-medium transition-all duration-150 cursor-pointer" :class="[
        modelValue === item.value
          ? 'bg-brand-emphasis-rest text-inverse'
          : 'bg-surface-l2 text-neutral-muted hover:bg-surface-l0',
      ]" @click="$emit('update:modelValue', item.value)">
      {{ item.label }}
    </button>
  </div>
</template>
