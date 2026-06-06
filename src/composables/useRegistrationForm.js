import { computed, reactive, ref } from 'vue'
import { sessions } from '@/mocks/sessions'
import { addons } from '@/mocks/addons'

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
  ticketType: '',
  sessions: '',
  merchandise: {},
})

/** Becomes true after the first Step 4 submit attempt; enables blur re-validation on Step 1. */
const validationMode = ref(false)

const hasMerchandiseSelected = computed(() =>
  Object.values(formState.selectedAddons.merchandise).some(
    (item) => item.quantity > 0,
  ),
)

const _emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const _phoneRegex = /^[\d\s\-\+\(\)]+$/

/**
 * Real-time Step 1 gate — true only when every required field is filled
 * and email/phone format is valid. Used to disable the "Next" button.
 */
const isStep1Valid = computed(() => {
  if (!formState.selectedTicketId) return false
  const info = formState.attendeeInfo
  if (!info.fullName.trim()) return false
  if (!info.email.trim() || !_emailRegex.test(info.email)) return false
  if (!info.phone.trim() || !_phoneRegex.test(info.phone)) return false
  if (!info.company.trim()) return false
  if (!info.jobTitle.trim()) return false
  if (hasMerchandiseSelected.value && !info.shippingAddress.trim()) return false
  return true
})

const isFormValid = computed(() => {
  return (
    formState.selectedTicketId &&
    formState.attendeeInfo.fullName.trim() &&
    formState.attendeeInfo.email.trim() &&
    formState.attendeeInfo.phone.trim() &&
    formState.attendeeInfo.company.trim() &&
    formState.attendeeInfo.jobTitle.trim() &&
    (!hasMerchandiseSelected.value ||
      formState.attendeeInfo.shippingAddress.trim())
  )
})

/** Whether any attendee-info field has an error (Step 1 indicator) */
const step1HasErrors = computed(() =>
  [
    'fullName',
    'email',
    'phone',
    'company',
    'jobTitle',
    'shippingAddress',
    'ticketType',
  ].some((f) => !!errors[f]),
)

/** Whether session time conflicts exist (Step 2 indicator) */
const step2HasErrors = computed(() => !!errors.sessions)

/** Whether any merchandise item is missing a required size selection (Step 3 indicator) */
const step3HasErrors = computed(() =>
  Object.values(errors.merchandise).some(Boolean),
)

/** Whether any step currently has validation errors */
const hasAnyErrors = computed(
  () => step1HasErrors.value || step2HasErrors.value || step3HasErrors.value,
)

/**
 * Checks whether two time ranges overlap (exclusive boundary check).
 * @param {number} aStart - Start of range A (ms)
 * @param {number} aEnd - End of range A (ms)
 * @param {number} bStart - Start of range B (ms)
 * @param {number} bEnd - End of range B (ms)
 * @returns {boolean}
 */
const rangesOverlap = (aStart, aEnd, bStart, bEnd) =>
  aStart < bEnd && bStart < aEnd

/**
 * Validates all fields across all steps at once.
 * Populates the shared `errors` reactive object so every component can react.
 * @returns {boolean} true when the entire form is valid
 */
const validateAllFields = () => {
  validationMode.value = true

  // ── Step 1: ticket type ───────────────────────────────────────────────────
  errors.ticketType = formState.selectedTicketId
    ? ''
    : 'Please select a ticket type'

    // ── Step 1: attendee info ─────────────────────────────────────────────────
    ;['fullName', 'email', 'phone', 'company', 'jobTitle'].forEach((field) =>
      validateField(field, formState.attendeeInfo[field]),
    )

  errors.shippingAddress = ''
  if (
    hasMerchandiseSelected.value &&
    !formState.attendeeInfo.shippingAddress?.trim()
  ) {
    errors.shippingAddress =
      'Shipping address is required for merchandise orders'
  }

  // ── Step 2: session time-conflict detection ───────────────────────────────
  errors.sessions = ''
  const selected = sessions.filter((s) =>
    formState.selectedSessionIds.includes(s.id),
  )
  outer: for (let i = 0; i < selected.length; i++) {
    for (let j = i + 1; j < selected.length; j++) {
      if (
        rangesOverlap(
          new Date(selected[i].date).getTime(),
          new Date(selected[i].endDate).getTime(),
          new Date(selected[j].date).getTime(),
          new Date(selected[j].endDate).getTime(),
        )
      ) {
        errors.sessions = 'Selected sessions have time conflicts'
        break outer
      }
    }
  }

  // ── Step 3: merchandise size validation ───────────────────────────────────
  errors.merchandise = {}
  Object.entries(formState.selectedAddons.merchandise).forEach(([id, sel]) => {
    if (sel.quantity > 0) {
      const item = addons.find((a) => a.id === id)
      if (item?.sizes?.length && !sel.size) {
        errors.merchandise[id] = 'Please select a size'
      }
    }
  })

  return !hasAnyErrors.value
}

/**
 * Validates a single field. This is used by the final review/submit step rather than inline.
 * @param {string} fieldName - Name of the field to validate
 * @param {string} value - Value to validate
 */
const validateField = (fieldName, value) => {
  errors[fieldName] = ''

  if (!value.trim()) {
    if (fieldName === 'shippingAddress') {
      if (!hasMerchandiseSelected.value) return
      errors.shippingAddress =
        'Shipping address is required for merchandise orders'
      return
    }
    errors[fieldName] = 'This field is required'
    return
  }

  switch (fieldName) {
    case 'email': {
      if (!_emailRegex.test(value)) {
        errors[fieldName] = 'Please enter a valid email'
      }
      break
    }
    case 'phone': {
      if (!_phoneRegex.test(value)) {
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
  validationMode.value = false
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
  errors.merchandise = {}
}

export function useRegistrationForm() {
  return {
    formState,
    errors,
    isFormValid,
    isStep1Valid,
    hasMerchandiseSelected,
    step1HasErrors,
    step2HasErrors,
    step3HasErrors,
    hasAnyErrors,
    updateAttendeeInfo,
    selectTicket,
    selectSession,
    selectWorkshopAddon,
    toggleMealAddon,
    setMerchandiseQuantity,
    setMerchandiseSize,
    validateField,
    validateAllFields,
    validationMode,
    resetForm,
  }
}
