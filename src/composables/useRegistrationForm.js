import { ref, computed, reactive } from 'vue'

/**
 * Manages the registration form state and validation.
 * Handles ticket selection and attendee information across registration steps.
 *
 * @returns {Object} Form state, validation, and handlers
 */
export function useRegistrationForm() {
  const formState = reactive({
    selectedTicketId: null,
    attendeeInfo: {
      fullName: '',
      email: '',
      phone: '',
      company: '',
      jobTitle: '',
      shippingAddress: '',
    },
  })

  const errors = reactive({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    jobTitle: '',
  })

  const isFormValid = computed(() => {
    return (
      formState.selectedTicketId &&
      formState.attendeeInfo.fullName.trim() &&
      formState.attendeeInfo.email.trim() &&
      formState.attendeeInfo.phone.trim() &&
      formState.attendeeInfo.company.trim() &&
      formState.attendeeInfo.jobTitle.trim()
    )
  })

  /**
   * Validates a single field. This is used by the final review/submit step rather than inline.
   * @param {string} fieldName - Name of the field to validate
   * @param {string} value - Value to validate
   */
  const validateField = (fieldName, value) => {
    errors[fieldName] = ''

    if (!value.trim()) {
      errors[fieldName] = 'This field is required'
      return
    }

    switch (fieldName) {
      case 'email': {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(value)) {
          errors[fieldName] = 'Please enter a valid email'
        }
        break
      }
      case 'phone': {
        const phoneRegex = /^[\d\s\-\+\(\)]+$/
        if (!phoneRegex.test(value)) {
          errors[fieldName] = 'Please enter a valid phone number'
        }
        break
      }
    }
  }

  /**
   * Update attendee info field
   * @param {string} fieldName - Field name
   * @param {string} value - New value
   */
  const updateAttendeeInfo = (fieldName, value) => {
    formState.attendeeInfo[fieldName] = value
  }

  /**
   * Select a ticket
   * @param {string} ticketId - ID of the ticket to select
   */
  const selectTicket = (ticketId) => {
    formState.selectedTicketId = ticketId
  }

  /**
   * Reset form to initial state
   */
  const resetForm = () => {
    formState.selectedTicketId = null
    formState.attendeeInfo = {
      fullName: '',
      email: '',
      phone: '',
      company: '',
      jobTitle: '',
      shippingAddress: '',
    }
    Object.keys(errors).forEach((key) => {
      errors[key] = ''
    })
  }

  return {
    formState,
    errors,
    isFormValid,
    updateAttendeeInfo,
    selectTicket,
    validateField,
    resetForm,
  }
}
