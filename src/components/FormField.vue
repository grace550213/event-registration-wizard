<script setup>
import { QInput } from 'quasar'

/**
 * FormField component - Reusable form input with label and error handling
 *
 * Props:
 * - modelValue: Current input value
 * - label: Field label text
 * - placeholder: Input placeholder text
 * - type: Input type (text, email, tel, etc.)
 * - required: Whether field is required
 * - error: Error message to display
 * - hint: Helper text below input
 * - isOptional: Whether to show "(Optional)" in label
 *
 * Emits:
 * - update:modelValue: When input value changes
 * - blur: When input loses focus
 */
defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  label: {
    type: String,
    required: true,
  },
  placeholder: {
    type: String,
    default: '',
  },
  type: {
    type: String,
    default: 'text',
    validator: (value) => ['text', 'email', 'tel', 'number'].includes(value),
  },
  required: {
    type: Boolean,
    default: true,
  },
  error: {
    type: String,
    default: '',
  },
  hint: {
    type: String,
    default: '',
  },
  isOptional: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['update:modelValue', 'blur'])
</script>

<template>
  <div class="form-field flex flex-col gap-1.5">
    <label :class="['text-sm font-medium', error ? 'text-danger' : 'text-neutral']">
      {{ label }}
      <span v-if="isOptional" class="text-neutral-muted">(Optional)</span>
      <span v-else-if="required" class="text-danger">*</span>
    </label>

    <QInput
      :model-value="modelValue"
      :type="type"
      :placeholder="placeholder"
      :error="!!error"
      outlined
      dense
      hide-bottom-space
      class="form-input"
      input-class="text-sm font-normal text-neutral placeholder:text-neutral-quiet"
      :style="{ minHeight: '48px' }"
      @update:model-value="$emit('update:modelValue', $event)"
      @blur="$emit('blur')"
    />

    <span v-if="error" class="text-xs text-danger">{{ error }}</span>
    <span v-else-if="hint" class="text-xs text-neutral-muted">{{ hint }}</span>
  </div>
</template>

<style scoped>
.form-field {
  width: 100%;
}

:deep(.q-field__control) {
  background-color: var(--bg-surface-l0);
  border-color: var(--border-neutral-muted);
  border-radius: 0.375rem;
}

:deep(.q-field--outlined .q-field__control:before) {
  border-color: var(--border-neutral-muted);
}

:deep(.q-field--outlined.q-field--focused .q-field__control:before) {
  border-color: var(--bg-brand-emphasis-rest);
}

:deep(.q-field--error .q-field__control:before) {
  border-color: var(--bg-danger-emphasis-rest);
}

:deep(.q-field__native,
.q-field__input) {
  color: var(--text-neutral-default);
  font-size: 0.9375rem;
  line-height: 1.5rem;
  font-weight: 400;
}

:deep(.q-field__native::placeholder,
.q-field__input::placeholder) {
  color: var(--text-neutral-quiet);
  font-weight: 400;
}
</style>
