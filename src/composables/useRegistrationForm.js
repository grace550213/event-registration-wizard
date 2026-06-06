import { computed, reactive } from 'vue'

const formState = reactive({
  selectedTicketId: null,
  selectedSessionIds: [],
  attendeeInfo: {
    fullName: '',
    email: '',
    phone: '',
    company: '',
    jobTitle: '',
    shippingAddress: '',
  },
  selectedAddons: {
    workshops: [],
    meals: [],
    merchandise: {},
  },
})

const errors = reactive({
  fullName: '',
  email: '',
  phone: '',
  company: '',
  jobTitle: '',
  shippingAddress: '',
})

const hasMerchandiseSelected = computed(() =>
  Object.values(formState.selectedAddons.merchandise).some(
    (item) => item.quantity > 0,
  ),
)

const isFormValid = computed(() => {
  return (
    formState.selectedTicketId &&
    formState.attendeeInfo.fullName.trim() &&
    formState.attendeeInfo.email.trim() &&
    formState.attendeeInfo.phone.trim() &&
    formState.attendeeInfo.company.trim() &&
    formState.attendeeInfo.jobTitle.trim() &&
    (!hasMerchandiseSelected.value || formState.attendeeInfo.shippingAddress.trim())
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
    if (fieldName === 'shippingAddress' && !hasMerchandiseSelected.value) {
      return
    }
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
 * Toggle a session selection
 * @param {string} sessionId - ID of the session to toggle
 */
const selectSession = (sessionId) => {
  const index = formState.selectedSessionIds.indexOf(sessionId)
  if (index === -1) {
    formState.selectedSessionIds.push(sessionId)
  } else {
    formState.selectedSessionIds.splice(index, 1)
  }
}

/**
 * Toggle a workshop add-on
 * @param {string} addonId - ID of the workshop to toggle
 */
const selectWorkshopAddon = (addonId) => {
  const index = formState.selectedAddons.workshops.indexOf(addonId)
  if (index === -1) {
    formState.selectedAddons.workshops.push(addonId)
  } else {
    formState.selectedAddons.workshops.splice(index, 1)
  }
}

/**
 * Toggle a meal add-on
 * @param {string} addonId - ID of the meal to toggle
 */
const toggleMealAddon = (addonId) => {
  const index = formState.selectedAddons.meals.indexOf(addonId)
  if (index === -1) {
    formState.selectedAddons.meals.push(addonId)
  } else {
    formState.selectedAddons.meals.splice(index, 1)
  }
}

/**
 * Update merchandise add-on quantity
 * @param {string} addonId - ID of the merchandise item
 * @param {number} quantity - Desired quantity
 */
const setMerchandiseQuantity = (addonId, quantity) => {
  const normalized = Math.max(0, quantity)
  if (!formState.selectedAddons.merchandise[addonId]) {
    formState.selectedAddons.merchandise[addonId] = {
      quantity: 0,
      size: '',
    }
  }
  formState.selectedAddons.merchandise[addonId].quantity = normalized
}

/**
 * Update merchandise add-on size
 * @param {string} addonId - ID of the merchandise item
 * @param {string} size - Size selection
 */
const setMerchandiseSize = (addonId, size) => {
  if (!formState.selectedAddons.merchandise[addonId]) {
    formState.selectedAddons.merchandise[addonId] = {
      quantity: 0,
      size: '',
    }
  }
  formState.selectedAddons.merchandise[addonId].size = size
}

/**
 * Reset form to initial state
 */
const resetForm = () => {
  formState.selectedTicketId = null
  formState.selectedSessionIds = []
  formState.attendeeInfo = {
    fullName: '',
    email: '',
    phone: '',
    company: '',
    jobTitle: '',
    shippingAddress: '',
  }
  formState.selectedAddons = {
    workshops: [],
    meals: [],
    merchandise: {},
  }
  Object.keys(errors).forEach((key) => {
    errors[key] = ''
  })
}

export function useRegistrationForm() {
  return {
    formState,
    errors,
    isFormValid,
    hasMerchandiseSelected,
    updateAttendeeInfo,
    selectTicket,
    selectSession,
    selectWorkshopAddon,
    toggleMealAddon,
    setMerchandiseQuantity,
    setMerchandiseSize,
    validateField,
    resetForm,
  }
}
