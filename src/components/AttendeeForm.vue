<script setup>
import FormField from './FormField.vue'
import { useI18n } from '@/i18n'

const { t } = useI18n()

/**
 * AttendeeForm component - Displays all attendee information fields
 *
 * Props:
 * - modelValue: Object containing attendee info
 * - errors: Object containing field errors
 *
 * Emits:
 * - update-field: When a field value changes
 * - field-blur: When a field loses focus
 */
const props = defineProps({
  modelValue: {
    type: Object,
    required: true,
    validator: (value) =>
      value.fullName !== undefined &&
      value.email !== undefined &&
      value.phone !== undefined &&
      value.company !== undefined &&
      value.jobTitle !== undefined &&
      value.shippingAddress !== undefined,
  },
  errors: {
    type: Object,
    default: () => ({}),
  },
  shippingRequired: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update-field', 'field-blur'])

const updateField = (fieldName, value) => {
  emit('update-field', { fieldName, value })
}

const handleFieldBlur = (fieldName) => {
  emit('field-blur', fieldName)
}
</script>

<template>
  <section class="attendee-form flex flex-col gap-6">
    <h3 class="text-h3 text-neutral">{{ t('attendeeInfo.title') }}</h3>

    <div class="form-grid flex flex-col gap-6">
      <div class="form-row grid grid-cols-2 gap-4">
        <FormField
          :model-value="modelValue.fullName"
          :label="t('attendeeInfo.fields.fullName.label')"
          :placeholder="t('attendeeInfo.fields.fullName.placeholder')"
          type="text"
          :required="false"
          :error="errors.fullName"
          @update:model-value="updateField('fullName', $event)"
        />

        <FormField
          :model-value="modelValue.email"
          :label="t('attendeeInfo.fields.email.label')"
          :placeholder="t('attendeeInfo.fields.email.placeholder')"
          type="email"
          :required="false"
          :error="errors.email"
          @update:model-value="updateField('email', $event)"
        />
      </div>

      <div class="form-row grid grid-cols-2 gap-4">
        <FormField
          :model-value="modelValue.phone"
          :label="t('attendeeInfo.fields.phone.label')"
          :placeholder="t('attendeeInfo.fields.phone.placeholder')"
          type="tel"
          :required="false"
          :error="errors.phone"
          @update:model-value="updateField('phone', $event)"
        />

        <FormField
          :model-value="modelValue.company"
          :label="t('attendeeInfo.fields.company.label')"
          :placeholder="t('attendeeInfo.fields.company.placeholder')"
          type="text"
          :required="false"
          :error="errors.company"
          @update:model-value="updateField('company', $event)"
        />
      </div>

      <div class="form-row grid grid-cols-1 gap-4">
        <FormField
          :model-value="modelValue.jobTitle"
          :label="t('attendeeInfo.fields.jobTitle.label')"
          :placeholder="t('attendeeInfo.fields.jobTitle.placeholder')"
          type="text"
          :required="false"
          :error="errors.jobTitle"
          @update:model-value="updateField('jobTitle', $event)"
        />
      </div>

      <div class="form-row grid grid-cols-1 gap-4">
        <FormField
          :model-value="modelValue.shippingAddress"
          :label="t('attendeeInfo.fields.shippingAddress.label')"
          :placeholder="t('attendeeInfo.fields.shippingAddress.placeholder')"
          type="text"
          :required="shippingRequired"
          :is-optional="!shippingRequired"
          :error="errors.shippingAddress"
          @update:model-value="updateField('shippingAddress', $event)"
          @blur="handleFieldBlur('shippingAddress')"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.attendee-form {
  width: 100%;
}

.form-row {
  width: 100%;
}

@media (max-width: 768px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>
