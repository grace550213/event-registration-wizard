<script setup>
	import { computed } from 'vue'
	import { useI18n } from '@/i18n'
	import { useRegistrationForm } from '@/composables/useRegistrationForm'
	import { event } from '@/mocks/event'
	import StepHeader from './StepHeader.vue'

	/**
	 * Full-page confirmation screen shown after successful registration.
	 *
	 * @prop {string} confirmationNumber - Unique confirmation identifier to display
	 * @emits home - User clicked "Back to Home"; parent should reset form and go to Step 1
	 */
	defineProps({
		confirmationNumber: { type: String, required: true },
	})

	defineEmits(['home'])

	const { t } = useI18n()
	const { formState, resetForm } = useRegistrationForm()

	const ticketType = computed(() =>
		event.ticketTypes.find((tt) => tt.id === formState.selectedTicketId),
	)

	const ticketLabel = computed(() =>
		ticketType.value ? t(ticketType.value.name) : '',
	)

	const handleBackToHome = (emit) => {
		resetForm()
		emit('home')
	}
</script>

<template>
  <div class="min-h-screen flex flex-col bg-surface-l0">
    <StepHeader />
  
    <div class="flex-1 flex items-center justify-center px-6 py-16">
      <div class="w-full max-w-[480px] flex flex-col items-center gap-4 text-center">
        <!-- Success icon -->
        <div class="flex items-center justify-center w-20 h-20 rounded-full bg-success-muted-rest">
          <q-icon name="check" class="text-success-emphasis text-[40px]" />
        </div>
  
        <!-- Title -->
        <h2 class="text-h2 font-bold text-success-emphasis">
          {{ t('success.title') }}
        </h2>
  
        <!-- Confirmation number -->
        <p class="text-subtitle1 font-semibold text-neutral-default">
          {{ t('success.confirmationNumber', { number: confirmationNumber }) }}
        </p>
  
        <div>
          <!-- Personalised message -->
          <p class="text-sm text-neutral-muted leading-relaxed">
            {{
            t('success.personalMessage', {
            name: formState.attendeeInfo.fullName,
            ticketType: ticketLabel,
            eventName: event.name,
            })
            }}
          </p>
  
          <!-- Email note -->
          <p class="text-sm text-neutral-muted">
            {{
            t('success.emailNote', { email: formState.attendeeInfo.email })
            }}
          </p>
        </div>
  
        <!-- Back to Home -->
        <q-btn :label="t('success.backToHome')" color="accent" class="btn-next rounded-[10px]" no-caps unelevated
          @click="handleBackToHome($emit)" />
      </div>
    </div>
  </div>
</template>
