<script setup>
import FormField from './FormField.vue'
import { useI18n } from '@/i18n'

const { t } = useI18n()

/**
 * Attendee information form — all five required fields plus conditional shipping address.
 *
 * @prop {Object}  modelValue     - Attendee info object
 * @prop {Object}  errors         - Per-field error message strings
 * @prop {boolean} shippingRequired - True when merchandise is selected in Step 3
 *
 * @emits update-field  - { fieldName, value } when a field value changes
 * @emits field-blur    - fieldName when a field loses focus (triggers validation)
 */
const props = defineProps({
  modelValue: {
    type: Object,
    required: true,
    validator: (v) =>
      ['fullName', 'email', 'phone', 'company', 'jobTitle', 'shippingAddress'].every(
        (k) => k in v,
      ),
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

const updateField = (fieldName, value) => emit('update-field', { fieldName, value })
const handleBlur = (fieldName) => emit('field-blur', fieldName)
</script>

<template>
  <section class="attendee-form flex flex-col gap-6">
    <h3 class="text-h3 text-neutral">{{ t('attendeeInfo.title') }}</h3>

    <div class="flex flex-col gap-6">
      <div class="grid grid-cols-2 gap-4">
        <FormField
          :model-value="modelValue.fullName"
          :label="t('attendeeInfo.fields.fullName.label')"
          :placeholder="t('attendeeInfo.fields.fullName.placeholder')"
          type="text"
          :required="true"
          :error="errors.fullName"
          @update:model-value="updateField('fullName', $event)"
          @blur="handleBlur('fullName')"
        />

        <FormField
          :model-value="modelValue.email"
          :label="t('attendeeInfo.fields.email.label')"
          :placeholder="t('attendeeInfo.fields.email.placeholder')"
          type="email"
          :required="true"
          :error="errors.email"
          @update:model-value="updateField('email', $event)"
          @blur="handleBlur('email')"
        />
      </div>

      <div class="grid grid-cols-2 gap-4">
        <FormField
          :model-value="modelValue.phone"
          :label="t('attendeeInfo.fields.phone.label')"
          :placeholder="t('attendeeInfo.fields.phone.placeholder')"
          type="tel"
          :required="true"
          :error="errors.phone"
          @update:model-value="updateField('phone', $event)"
          @blur="handleBlur('phone')"
        />

        <FormField
          :model-value="modelValue.company"
          :label="t('attendeeInfo.fields.company.label')"
          :placeholder="t('attendeeInfo.fields.company.placeholder')"
          type="text"
          :required="true"
          :error="errors.company"
          @update:model-value="updateField('company', $event)"
          @blur="handleBlur('company')"
        />
      </div>

      <div class="grid grid-cols-1 gap-4">
        <FormField
          :model-value="modelValue.jobTitle"
          :label="t('attendeeInfo.fields.jobTitle.label')"
          :placeholder="t('attendeeInfo.fields.jobTitle.placeholder')"
          type="text"
          :required="true"
          :error="errors.jobTitle"
          @update:model-value="updateField('jobTitle', $event)"
          @blur="handleBlur('jobTitle')"
        />
      </div>

      <div class="grid grid-cols-1 gap-4">
        <FormField
          :model-value="modelValue.shippingAddress"
          :label="t('attendeeInfo.fields.shippingAddress.label')"
          :placeholder="t('attendeeInfo.fields.shippingAddress.placeholder')"
          type="text"
          :required="shippingRequired"
          :is-optional="!shippingRequired"
          :error="errors.shippingAddress"
          @update:model-value="updateField('shippingAddress', $event)"
          @blur="handleBlur('shippingAddress')"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.attendee-form {
  width: 100%;
}

@media (max-width: 768px) {
  .grid-cols-2 {
    grid-template-columns: 1fr;
  }
}
</style>
