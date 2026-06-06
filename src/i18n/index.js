import { computed, ref } from 'vue'

const TRANSLATIONS = {
  en: {
    language: {
      label: 'Language',
      english: 'English',
      chinese: 'Traditional Chinese',
    },
    step: {
      attendeeInfo: 'Attendee Info',
      sessions: 'Sessions',
      addons: 'Add-ons',
      review: 'Review',
    },
    ticketSelector: {
      title: 'Select Ticket Type',
    },
    attendeeInfo: {
      title: 'Attendee Information',
      fields: {
        fullName: {
          label: 'Full Name',
          placeholder: 'Full name',
        },
        email: {
          label: 'Email',
          placeholder: 'Email address',
        },
        phone: {
          label: 'Phone',
          placeholder: 'Enter your phone number',
        },
        company: {
          label: 'Company',
          placeholder: 'Enter your company name',
        },
        jobTitle: {
          label: 'Job Title',
          placeholder: 'Enter your job title',
        },
        shippingAddress: {
          label: 'Shipping Address',
          placeholder: 'Enter your shipping address',
          optional: '(Optional)',
          requiredHint: 'Required if any merchandise is selected',
          requiredError: 'Shipping address is required for merchandise orders',
        },
      },
    },
    actionBar: {
      next: 'Next',
      previous: 'Previous',
      back: 'Back',
      nextStepLabel: 'Next: Session Selection',
      reviewStepLabel: 'Next: Review',
    },
    sessionSelection: {
      title: 'Select sessions',
      nextStepLabel: 'Next: Add-ons',
      selectedCount: '${count} sessions selected',
      soldOut: 'Sold out',
      remaining: '${count} spots left',
    },
    addons: {
      title: 'Select Add-ons',
      workshopSection: 'Workshops',
      workshopHelp: 'Select any available workshop. VIP gets 10% off.',
      mealSection: 'Meal Packages',
      mealHelp: 'Add meal packages for one or both days.',
      merchandiseSection: 'Merchandise',
      merchandiseHelp: 'Choose product quantities and sizes where available.',
      shippingBannerTitle: 'Shipping Information',
      shippingBanner: 'Merchandise items will be shipped to your address one week before the conference. Please ensure your shipping address in Step 1 is correct.',
      workshopConflict: 'Time conflict with selected sessions',
      soldOut: 'Sold out',
      remaining: '${count} spots left',
      maxQuantity: 'Max ${count}',
      sizeRequired: 'Please select a size',
      selected: 'Selected',
      orderSummary: 'Order Summary',
      ticket: 'Ticket',
      workshops: 'Workshops',
      meals: 'Meals',
      merchandise: 'Merchandise',
      workshopDiscount: 'VIP workshop discount',
      total: 'Total',
      selectSize: 'Size',
      addedToOrder: 'Added to order',
      quantity: 'Qty'
    },
    ticket: {
      general: 'General',
      vip: 'VIP',
      student: 'Student',
      description: {
        general: 'All sessions, keynotes, lunch',
        vip: 'General + VIP lounge, speaker meet & greet, 10% off workshops',
        student: 'All sessions, keynotes',
      },
      perks: {
        allSessions: 'All sessions',
        keynoteAccess: 'Keynote access',
        lunchIncluded: 'Lunch included',
        vipLounge: 'VIP lounge',
        speakerMeetGreet: 'Speaker meet & greet',
        workshopDiscount: '10% off workshops',
      },
      selected: 'Selected',
      priceLabel: '${price}',
    },
  },
  'zh-TW': {
    language: {
      label: '語言',
      english: 'English',
      chinese: '繁體中文',
    },
    step: {
      attendeeInfo: '報名資訊',
      sessions: '場次',
      addons: '加購項目',
      review: '檢視',
    },
    ticketSelector: {
      title: '選擇票種',
    },
    attendeeInfo: {
      title: '報名者資訊',
      fields: {
        fullName: {
          label: '全名',
          placeholder: '全名',
        },
        email: {
          label: '電子郵件',
          placeholder: '電子郵件地址',
        },
        phone: {
          label: '電話',
          placeholder: '輸入電話號碼',
        },
        company: {
          label: '公司',
          placeholder: '輸入公司名稱',
        },
        jobTitle: {
          label: '職稱',
          placeholder: '輸入職稱',
        },
        shippingAddress: {
          label: '郵寄地址',
          placeholder: '輸入郵寄地址',
          optional: '（選填）',
          requiredHint: '選購商品時必填',
          requiredError: '訂購周邊商品時，收件地址為必填',
        },
      },
    },
    actionBar: {
      next: '下一步',
      previous: '上一步',
      back: '返回',
      nextStepLabel: '下一步：場次選擇',
      reviewStepLabel: '下一步：檢視',
    },
    sessionSelection: {
      title: '選擇您要參加的場次',
      nextStepLabel: '下一步：加購項目',
      selectedCount: '已選 ${count} 個場次',
      soldOut: '已售完',
      remaining: '剩餘 ${count} 位',
    },
    addons: {
      title: '選擇加購項目',
      workshopSection: '工作坊',
      workshopHelp: '可選擇可用工作坊；VIP 可享 10% 折扣。',
      mealSection: '餐飲方案',
      mealHelp: '加購午餐或晚宴。',
      merchandiseSection: '周邊商品',
      merchandiseHelp: '選擇數量與尺寸（若適用）。',
      shippingBannerTitle: '運送資訊',
      shippingBanner: '周邊商品將於會前一週寄送至您的地址，請確認 Step 1 的收件地址是否正確。',
      workshopConflict: '與已選場次時間衝突',
      soldOut: '已售完',
      remaining: '剩餘 ${count} 位',
      maxQuantity: '最多 ${count} 件',
      sizeRequired: '請選擇尺寸',
      selected: '已選擇',
      orderSummary: '訂單摘要',
      ticket: '',
      workshops: '工作坊',
      meals: '餐飲',
      merchandise: '周邊商品',
      workshopDiscount: 'VIP 工作坊九折',
      total: '總計',
      selectSize: '尺寸',
      addedToOrder: '已加入訂單',
      quantity: '數量'
    },
    ticket: {
      general: '一般票',
      vip: 'VIP',
      student: '學生票',
      description: {
        general: '所有場次、專題演講、午餐',
        vip: '一般票 + VIP 休息室、講者見面會、工作坊九折',
        student: '所有場次、專題演講',
      },
      perks: {
        allSessions: '所有場次',
        keynoteAccess: '專題演講',
        lunchIncluded: '含午餐',
        vipLounge: 'VIP 休息室',
        speakerMeetGreet: '講者見面會',
        workshopDiscount: '工作坊九折',
      },
      selected: '已選擇',
      priceLabel: '${price}',
    },
  },
}

const locale = ref('en')

const availableLocales = [
  { code: 'en', label: TRANSLATIONS.en.language.english },
  { code: 'zh-TW', label: TRANSLATIONS['zh-TW'].language.chinese },
]

const translate = (key, replacements = {}) => {
  const keys = key.split('.')
  const dictionary = TRANSLATIONS[locale.value]
  let current = dictionary

  for (const item of keys) {
    if (current && Object.prototype.hasOwnProperty.call(current, item)) {
      current = current[item]
    } else {
      return key
    }
  }

  if (typeof current === 'string') {
    return Object.keys(replacements).reduce(
      (result, replacementKey) =>
        result.replace(new RegExp(`\\$\{${replacementKey}\}`, 'g'), replacements[replacementKey]),
      current,
    )
  }

  return key
}

const setLocale = (value) => {
  if (Object.prototype.hasOwnProperty.call(TRANSLATIONS, value)) {
    locale.value = value
  }
}

export const useI18n = () => ({
  locale,
  availableLocales,
  t: translate,
  setLocale,
})
