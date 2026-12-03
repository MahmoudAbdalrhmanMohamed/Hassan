<script setup lang="ts">
import { HASSAN_DATA } from '../composables/portfolioContent'
import {
  copyTextToClipboard,
  focusContactErrorDom,
  normalizeLocale,
  resetFileInputDom,
  scheduleAsyncDomTask,
  showToast,
  syncContactFormDomInputs,
  syncScopeSelectionDom,
  toggleSelectDropdownDom,
  triggerFileInputDom,
  triggerResumableActionDom
} from '../composables/browserHelpers'
import {
  useContactForm,
  buildMailtoLink,
  OFFICIAL_EMAIL,
  getFoodSafetyScopeOptions
} from '../composables/useContactForm'
import { buildPortfolioSeoHead } from '../composables/usePortfolioSeo'

definePageMeta({
  viewTransition: false
})

const i18n = useI18n()
const runtimeConfig = useRuntimeConfig()
const lang = computed(() => normalizeLocale(i18n.locale.value))
const profile = computed(() => HASSAN_DATA[lang.value])
const cvHref = computed(() => i18n.localePath('/cv'))
const isAr = lang.value === 'ar'

const pageTitle = isAr
  ? 'التواصل المباشر والتوظيف (QA/QC) | الحسن محمد عبد الله عبد الغني'
  : 'Direct Contact & QA Recruitment | El Hassan Mohamed Abd Alla'
const pageDesc = isAr
  ? 'بيانات التواصل المباشر واستمارة عروض التوظيف والاستشارات مع أخصائي جودة وسلامة الأغذية الحسن محمد عبد الله عبد الغني بالجيزة والقاهرة الكبرى (01143125143).'
  : 'Direct phone (+201143125143), email, LinkedIn, and recruitment inquiry form for Food Safety & QA/QC Specialist El Hassan Mohamed Abd Alla in Giza & Greater Cairo.'

const { seoMeta, head } = buildPortfolioSeoHead({
  lang: lang.value,
  routePath: '/contact',
  title: pageTitle,
  description: pageDesc,
  ogType: 'profile',
  breadcrumbLabel: isAr ? 'تواصل' : 'Contact',
  origin: String((runtimeConfig.public as Record<string, unknown>)?.canonicalOrigin || '')
})

useSeoMeta(seoMeta)
useHead(head)

const senderName = useState('contact_sender_name', () => '')
const senderEmail = useState('contact_sender_email', () => '')
const senderPhone = useState('contact_sender_phone', () => '')
const selectedScopeId = useState('contact_selected_scope_id', () => 'qa_specialist')
const message = useState('contact_message', () => '')

// Created via Resux setupContext so every template binding and computed tracks live changes
const attachedFile = ref<any>(null)
const attachedFileInfo = ref<any>(null)
const fileError = ref('')
const isFileLoading = ref(false)
const isSubmitting = ref(false)
const isSuccess = ref(false)
const errorMessage = ref('')
const errorCode = ref<any>('')
const fieldErrors = ref<Record<string, string>>({})
const submittedEntry = ref<any>(null)
const pendingOutcome = ref<'success' | 'error' | ''>('')
const activeSubmitToken = ref(0)

const {
  getSelectedScope,
  clearFieldErrorIfValid,
  prepareFileUpload,
  completeFileUploadAsync,
  removeAttachedFile,
  prepareSubmission,
  dispatchPreparedSubmission,
  clearErrorState,
  resetForm
} = useContactForm({
  senderName,
  senderEmail,
  senderPhone,
  selectedScopeId,
  message,
  locale: () => lang.value,
  attachedFile,
  attachedFileInfo,
  fileError,
  isFileLoading,
  isSubmitting,
  isSuccess,
  errorMessage,
  errorCode,
  fieldErrors,
  submittedEntry
})

const scopes = computed(() => getFoodSafetyScopeOptions(lang.value))

// Custom Luxury Select State & Handlers
const selectOpen = ref(false)
const isSelectOpen = computed(() => Boolean(selectOpen.value))
const focusedOptionIndex = ref(0)

const currentScope = computed(() => {
  const list = scopes.value || []
  return list.find((s) => s.id === selectedScopeId.value) || list[0]
})

function toggleSelectDropdown() {
  if (isBusy.value) return
  selectOpen.value = !selectOpen.value
  toggleSelectDropdownDom(selectOpen.value)
  if (selectOpen.value) {
    const list = scopes.value || []
    for (let i = 0; i < list.length; i++) {
      if (list[i].id === selectedScopeId.value) {
        focusedOptionIndex.value = i
        break
      }
    }
  }
}

function closeSelectDropdown() {
  selectOpen.value = false
  toggleSelectDropdownDom(false)
}

function chooseScope(id: string) {
  selectedScopeId.value = id
  closeSelectDropdown()
  const list = scopes.value || []
  let found = list[0]
  for (let i = 0; i < list.length; i++) {
    const item = list[i]
    if (item.id === id) {
      found = item
      break
    }
  }
  if (found) {
    syncScopeSelectionDom(id, found.label, found.description)
  }
}

function onChooseScope(id: string) {
  chooseScope(id)
}

function onRemoveAttachedFile() {
  removeAttachedFile()
  resetFileInputDom()
}

function onSelectKeyDown(e: any) {
  if (isBusy.value) return
  const list = scopes.value || []
  if (e.key === 'Escape') {
    e.preventDefault()
    closeSelectDropdown()
  } else if (e.key === 'ArrowDown') {
    e.preventDefault()
    if (!selectOpen.value) {
      selectOpen.value = true
      toggleSelectDropdownDom(true)
    } else {
      focusedOptionIndex.value = (focusedOptionIndex.value + 1) % list.length
    }
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    if (!selectOpen.value) {
      selectOpen.value = true
      toggleSelectDropdownDom(true)
    } else {
      focusedOptionIndex.value = (focusedOptionIndex.value - 1 + list.length) % list.length
    }
  } else if (e.key === 'Enter' || e.key === ' ') {
    if (selectOpen.value) {
      e.preventDefault()
      const item = list[focusedOptionIndex.value]
      if (item) {
        chooseScope(item.id)
      }
    }
  }
}

// Custom Luxury File Uploader State & Handlers
const isDraggingFile = ref(false)

function onDropzoneKeyDown(e: any) {
  if (isBusy.value) return
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    triggerFileInputDom()
  }
}

function startAsyncFileRead(file: File) {
  const validFile = prepareFileUpload(file)
  if (!validFile) {
    resetFileInputDom()
    return
  }
  scheduleAsyncDomTask(async () => {
    await completeFileUploadAsync(validFile)
    if (fileError.value) {
      resetFileInputDom()
    }
    triggerResumableActionDom('rx-file-settled-trigger')
  })
}

function onFileInputChange(event: any) {
  if (isBusy.value) return
  const target = event?.target
  const file = target?.files?.[0]
  if (file) {
    startAsyncFileRead(file)
  }
}

function onFileDragOver(event: any) {
  if (isBusy.value) return
  event?.preventDefault?.()
  isDraggingFile.value = true
}

function onFileDragLeave(event: any) {
  event?.preventDefault?.()
  isDraggingFile.value = false
}

function onFileDrop(event: any) {
  if (isBusy.value) return
  event?.preventDefault?.()
  isDraggingFile.value = false
  const file = event?.dataTransfer?.files?.[0]
  if (file) {
    startAsyncFileRead(file)
  }
}

function onFileSettled() {
  // Runs after async FileReader finishes so Resux runtime patches DOM immediately
}

function formatBytes(bytes?: number): string {
  if (!bytes) return '0 B'
  const kb = bytes / 1024
  if (kb < 1024) return `${kb.toFixed(1)} KB`
  return `${(kb / 1024).toFixed(1)} MB`
}

const isFormSubmitted = ref(false)
const receiptData = ref<any>({
  id: 0,
  senderName: '',
  senderEmail: '',
  senderPhone: '',
  inquiryScope: '',
  attachment: null
})
const isFormLoading = computed(() => Boolean(isSubmitting.value))
const isBusy = computed(() => Boolean(isSubmitting.value || isFileLoading.value))
const formError = computed(() => errorMessage.value || '')
const formErrorCode = computed(() => errorCode.value || '')
const errors = computed(() => fieldErrors.value || {})
const errorCount = computed(() => Object.keys(fieldErrors.value || {}).length)
const attachedDoc = computed(() => attachedFileInfo.value)
const docError = computed(() => fileError.value || '')
const docLoading = computed(() => Boolean(isFileLoading.value))
const messageLength = computed(() => String(message.value || '').length)
const mailtoLink = computed(() =>
  buildMailtoLink({
    locale: lang.value,
    scopeLabel: getSelectedScope().label,
    senderName: senderName.value,
    senderEmail: senderEmail.value,
    senderPhone: senderPhone.value,
    message: message.value,
    attachedFileName: attachedFileInfo.value?.name
  })
)

function syncInputs() {
  const domValues = syncContactFormDomInputs()
  if (domValues.name !== undefined) senderName.value = domValues.name
  if (domValues.email !== undefined) senderEmail.value = domValues.email
  if (domValues.phone !== undefined) senderPhone.value = domValues.phone
  if (domValues.scopeId !== undefined) selectedScopeId.value = domValues.scopeId
  if (domValues.message !== undefined) message.value = domValues.message
}

function onFieldInput(field: 'senderName' | 'senderEmail' | 'senderPhone' | 'message', event: any) {
  const val = event?.target?.value ?? ''
  if (field === 'senderName') senderName.value = val
  else if (field === 'senderEmail') senderEmail.value = val
  else if (field === 'senderPhone') senderPhone.value = val
  else if (field === 'message') message.value = val

  clearFieldErrorIfValid(field)
}

function onFormSubmit() {
  if (isSubmitting.value || isFileLoading.value) return
  closeSelectDropdown()
  syncInputs()

  const payload = prepareSubmission()
  if (!payload) {
    focusContactErrorDom(fieldErrors.value, 'rx-form-error-alert')
    return
  }

  const token = ++activeSubmitToken.value
  scheduleAsyncDomTask(async () => {
    const result = await dispatchPreparedSubmission(payload)
    if (token !== activeSubmitToken.value) return

    if (result.ok && result.entry) {
      receiptData.value = result.entry
      isFormSubmitted.value = true
      pendingOutcome.value = 'success'
    } else {
      pendingOutcome.value = 'error'
    }
    triggerResumableActionDom('rx-submit-settled-trigger')
  })
}

function onSubmitSettled() {
  const outcome = pendingOutcome.value
  pendingOutcome.value = ''
  if (outcome === 'success') {
    showToast(
      lang.value === 'ar'
        ? 'تم إرسال استفسارك بنجاح، شكراً لتواصلك!'
        : 'Inquiry submitted successfully for El Hassan Mohamed!'
    )
  } else if (outcome === 'error') {
    focusContactErrorDom(fieldErrors.value, 'rx-form-error-alert')
  }
}

function onDismissFormError() {
  clearErrorState()
}

function onResetForm() {
  activeSubmitToken.value += 1
  resetForm()
  resetFileInputDom()
  isFormSubmitted.value = false
  pendingOutcome.value = ''
  receiptData.value = {
    id: 0,
    senderName: '',
    senderEmail: '',
    senderPhone: '',
    inquiryScope: '',
    attachment: null
  }
  selectOpen.value = false
}

function copyPhone() {
  copyTextToClipboard('+201143125143', lang.value === 'ar' ? 'تم نسخ رقم الهاتف' : 'Phone copied')
}

function copyEmail() {
  copyTextToClipboard(OFFICIAL_EMAIL, lang.value === 'ar' ? 'تم نسخ البريد الإلكتروني' : 'Email copied')
}

const whatsAppLink = computed(() => {
  const msg = lang.value === 'ar'
    ? 'السلام عليكم أستاذ الحسن محمد عبد الله، بخصوص فرصة عمل أو استشارة في جودة وسلامة الأغذية.'
    : 'Hello El Hassan Mohamed, regarding a Food Safety & QA/QC opportunity.'
  return `https://wa.me/201143125143?text=${encodeURIComponent(msg)}`
})

const cvPdfLink = computed(() => lang.value === 'ar' ? '/El_Hassan_Mohamed_Arabic_CV.pdf' : '/El_Hassan_Mohamed_CV.pdf')
const cvDocxLink = computed(() => lang.value === 'ar' ? '/El_Hassan_Mohamed_Arabic_CV.docx' : '/El_Hassan_Mohamed_CV.docx')
</script>

<template>
  <section class="space-y-8 rx-animate-in">
    <!-- Header -->
    <div class="border-b rx-divider pb-6">
      <div class="text-xs font-bold uppercase tracking-widest text-[var(--accent)] mb-2">
        {{ lang === 'ar' ? 'التواصل المباشر والتوظيف المهني' : 'Direct QA Recruitment & Technical Inquiry' }}
      </div>
      <h1 class="font-serif-editorial text-3xl sm:text-4xl font-bold text-[var(--ink)]">
        {{ lang === 'ar' ? 'التواصل مع الحسن محمد عبد الله عبد الغني' : 'Connect with El Hassan Mohamed Abd Alla' }}
      </h1>
      <p class="text-sm text-[var(--ink-muted)] mt-2 max-w-3xl leading-relaxed">
        {{ profile.contactSubtitle || (lang === 'ar'
          ? 'بوابة التواصل المهني المباشر لعروض توكيد ومراقبة الجودة، تدقيق نظم سلامة الغذاء (ISO 22000 و HACCP)، وتفتيش ممارسات التصنيع الجيد (GMP/GHP).'
          : 'Official executive channel for food quality assurance hiring offers, FSMS compliance audits, and food manufacturing hygiene inspections.')
        }}
      </p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <!-- Main Contact Form Section -->
      <div class="lg:col-span-7 rx-card-static p-6 sm:p-8 relative overflow-visible">
        <!-- Internal zero-hydration settled hooks so Resux patches DOM immediately on async completion -->
        <button
          id="rx-submit-settled-trigger"
          type="button"
          class="sr-only"
          tabindex="-1"
          aria-hidden="true"
          @click="onSubmitSettled"
        />
        <button
          id="rx-file-settled-trigger"
          type="button"
          class="sr-only"
          tabindex="-1"
          aria-hidden="true"
          @click="onFileSettled"
        />

        <!-- Indeterminate Top Progress Bar -->
        <div
          v-if="isFormLoading"
          id="rx-form-loading-bar"
          aria-hidden="true"
          class="absolute top-0 left-0 right-0 h-1.5 bg-[var(--accent-soft)] overflow-hidden z-20 rounded-t-xl"
        >
          <div class="h-full bg-[var(--accent)] rx-indeterminate-bar rounded-full" />
        </div>

        <!-- SUCCESS STATE -->
        <div v-show="isFormSubmitted" id="rx-success-state" class="space-y-6 py-4 rx-animate-in">
          <div class="flex items-start gap-4 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300">
            <div class="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-md">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div class="space-y-1">
              <h2 class="text-base font-bold">
                {{ lang === 'ar'
                  ? 'تم استلام رسالتك وتأكيد الطلب بنجاح!'
                  : 'Inquiry & Technical Request Successfully Dispatched!' }}
              </h2>
              <p class="text-xs leading-relaxed opacity-90">
                {{ lang === 'ar'
                  ? `شكراً لتواصلك، تم تسجيل بيانات رسالتك وإرسالها إلى البريد الإلكتروني الرسمي (${OFFICIAL_EMAIL}) وسيتم الرد عليك في أقرب وقت.`
                  : `Thank you for reaching out. Your message details were dispatched to (${OFFICIAL_EMAIL}) and you will receive a response shortly.` }}
              </p>
            </div>
          </div>

          <!-- Structured Receipt Card -->
          <div class="p-5 rounded-xl border border-[var(--border)] bg-[var(--surface-elevated)] space-y-3.5 text-xs">
            <div class="flex items-center justify-between border-b rx-divider pb-2.5">
              <span class="font-bold text-[var(--accent)]">
                {{ lang === 'ar' ? 'إشعار استلام رسمي رقم:' : 'Official Dispatch Receipt #:' }}
              </span>
              <span class="font-mono-code font-bold text-[var(--ink)]">
                #RX-{{ receiptData.id || '' }}
              </span>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <span class="text-[var(--ink-muted)] block mb-0.5">{{ lang === 'ar' ? 'اسم الراسل / الجهة:' : 'Sender Name:' }}</span>
                <span class="font-semibold text-[var(--ink)]">{{ receiptData.senderName || '' }}</span>
              </div>
              <div>
                <span class="text-[var(--ink-muted)] block mb-0.5">{{ lang === 'ar' ? 'البريد الإلكتروني:' : 'Email Address:' }}</span>
                <span class="font-semibold text-[var(--ink)]">{{ receiptData.senderEmail || '' }}</span>
              </div>
              <div v-if="receiptData.senderPhone">
                <span class="text-[var(--ink-muted)] block mb-0.5">{{ lang === 'ar' ? 'الهاتف / واتساب:' : 'Phone / WhatsApp:' }}</span>
                <span class="font-semibold text-[var(--ink)]" dir="ltr">{{ receiptData.senderPhone || '' }}</span>
              </div>
              <div>
                <span class="text-[var(--ink-muted)] block mb-0.5">{{ lang === 'ar' ? 'مجال الجودة المستهدف:' : 'QA Scope:' }}</span>
                <span class="font-semibold text-[var(--ink)]">{{ receiptData.inquiryScope || '' }}</span>
              </div>
              <div v-if="receiptData.attachment" class="sm:col-span-2">
                <span class="text-[var(--ink-muted)] block mb-0.5">{{ lang === 'ar' ? 'الملف المرفق:' : 'Attached File:' }}</span>
                <span class="font-semibold text-[var(--accent)] inline-flex items-center gap-1.5">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                  </svg>
                  <span>{{ receiptData.attachment.name || '' }}</span>
                </span>
              </div>
            </div>
          </div>

          <!-- Post-submission Actions -->
          <div class="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              class="px-5 py-2.5 text-xs font-bold rx-btn-primary cursor-pointer"
              @click="onResetForm"
            >
              {{ lang === 'ar' ? '+ إرسال رسالة أو استفسار جديد' : '+ Send Another Inquiry' }}
            </button>
            <ResuxLink
              :to="cvHref"
              class="px-5 py-2.5 text-xs font-bold rx-btn-outline inline-flex items-center gap-1.5"
            >
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>{{ lang === 'ar' ? 'معاينة السيرة الذاتية (PDF)' : 'View Official PDF Resume' }}</span>
            </ResuxLink>
          </div>
        </div>

        <!-- FORM STATE (Empty, Filling, Loading, Error) -->
        <div v-show="!isFormSubmitted">
          <div class="border-b rx-divider pb-3 mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 class="font-serif-editorial text-xl font-bold text-[var(--ink)]">
                {{ lang === 'ar'
                  ? 'إرسال استفسار أو عرض مهني'
                  : 'Submit Inquiry or Recruitment Mandate' }}
              </h2>
              <p class="text-xs text-[var(--ink-muted)] mt-0.5">
                {{ lang === 'ar'
                  ? 'موجه مباشرة إلى: ' + OFFICIAL_EMAIL
                  : 'Directly to: ' + OFFICIAL_EMAIL }}
              </p>
            </div>
            <span class="text-xs px-2.5 py-1 rx-badge-accent font-bold shrink-0">
              {{ lang === 'ar' ? 'رد خلال ٢٤ ساعة' : 'Response < 24h' }}
            </span>
          </div>

          <!-- LOADING STATUS BANNER -->
          <div
            v-if="isFormLoading"
            id="rx-form-loading-banner"
            role="status"
            aria-live="polite"
            class="mb-5 p-3.5 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--ink)] flex items-center gap-3 text-xs rx-animate-in"
          >
            <svg class="w-4 h-4 animate-spin text-[var(--accent)] shrink-0" fill="none" viewBox="0 0 24 24" aria-hidden="true">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            <div class="space-y-0.5">
              <div class="font-bold text-[var(--accent)]">
                {{ lang === 'ar' ? 'جارٍ إرسال رسالتك إلى الحسن محمد...' : 'Sending inquiry to El Hassan Mohamed...' }}
              </div>
              <div class="text-[11px] text-[var(--ink-muted)]">
                {{ lang === 'ar'
                  ? 'يتم الآن توثيق البيانات وتجهيز إشعار الاستلام، يرجى الانتظار قليلاً.'
                  : 'Registering your inquiry details and preparing receipt confirmation. Please wait.' }}
              </div>
            </div>
          </div>

          <!-- GLOBAL ERROR ALERT -->
          <div
            v-if="formError"
            id="rx-form-error-alert"
            role="alert"
            aria-live="assertive"
            tabindex="-1"
            class="mb-5 p-4 rounded-xl border border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-300 space-y-2.5 rx-animate-in focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            <div class="flex items-start justify-between gap-3">
              <div class="flex items-start gap-2.5">
                <svg class="w-5 h-5 shrink-0 text-red-600 dark:text-red-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div class="space-y-1">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="font-bold text-xs">
                      {{ formErrorCode === 'VALIDATION_ERROR'
                        ? (lang === 'ar' ? 'يرجى استكمال الحقول المطلوبة' : 'Please Fix Required Fields')
                        : (lang === 'ar' ? 'تعذر إتمام الإرسال حالياً' : 'Submission Error Occurred') }}
                    </span>
                    <span
                      v-if="formErrorCode === 'VALIDATION_ERROR' && errorCount > 0"
                      class="px-1.5 py-0.5 rounded bg-red-500/15 border border-red-500/30 text-[10px] font-bold"
                    >
                      {{ lang === 'ar' ? `${errorCount} أخطاء تحتاج للمراجعة` : `${errorCount} field(s) need attention` }}
                    </span>
                  </div>
                  <p class="text-xs leading-relaxed">
                    {{ formError }}
                  </p>
                </div>
              </div>

              <button
                id="rx-error-dismiss-btn"
                type="button"
                class="p-1 rounded-lg hover:bg-red-500/15 text-red-600 dark:text-red-300 transition-colors shrink-0 cursor-pointer"
                :aria-label="lang === 'ar' ? 'إغلاق التنبيه' : 'Dismiss alert'"
                @click="onDismissFormError"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div class="text-[11px] pt-2 border-t border-red-500/20 flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-2">
                <button
                  v-if="formErrorCode !== 'VALIDATION_ERROR'"
                  id="rx-retry-submit-btn"
                  type="button"
                  :disabled="isBusy"
                  class="px-3 py-1 rounded-lg bg-red-600 text-white hover:bg-red-700 text-[11px] font-bold transition-colors cursor-pointer disabled:opacity-50"
                  @click="onFormSubmit"
                >
                  {{ lang === 'ar' ? 'إعادة المحاولة الآن' : 'Retry Sending' }}
                </button>
                <a
                  :href="mailtoLink"
                  class="font-bold underline text-[var(--accent)] hover:opacity-80 inline-flex items-center gap-1"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>{{ lang === 'ar' ? 'الإرسال عبر تطبيق البريد (Gmail / Outlook)' : 'Open in Email Client (Gmail / Outlook)' }}</span>
                  <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <form
            id="rx-contact-form"
            class="space-y-4"
            novalidate
            :aria-busy="isFormLoading ? 'true' : 'false'"
            @submit.prevent="onFormSubmit"
          >
            <!-- Row 1: Sender Name & Email -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label for="input-sender-name" class="block text-xs font-bold mb-1.5 text-[var(--ink)]">
                  {{ lang === 'ar' ? 'الاسم بالكامل أو اسم الشركة' : 'Full Name / Company Name' }}
                  <span class="text-red-500">*</span>
                </label>
                <input
                  id="input-sender-name"
                  type="text"
                  required
                  autocomplete="name"
                  :value="senderName"
                  :disabled="isBusy"
                  :aria-invalid="errors && errors.senderName ? 'true' : 'false'"
                  :aria-describedby="errors && errors.senderName ? 'err-sender-name' : undefined"
                  :placeholder="lang === 'ar' ? 'مثال: م. أحمد مصطفى / شركة الدلتا للأغذية' : 'e.g. Plant QA Director / Food Co.'"
                  :class="[
                    'rx-input w-full px-3.5 py-2.5 text-sm transition-colors',
                    errors && errors.senderName ? 'rx-input-error' : ''
                  ]"
                  @input="onFieldInput('senderName', $event)"
                />
                <p
                  v-if="errors && errors.senderName"
                  id="err-sender-name"
                  role="alert"
                  class="text-xs text-red-600 dark:text-red-400 font-semibold mt-1.5 flex items-center gap-1"
                >
                  <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{{ errors.senderName }}</span>
                </p>
              </div>

              <div>
                <label for="input-sender-email" class="block text-xs font-bold mb-1.5 text-[var(--ink)]">
                  {{ lang === 'ar' ? 'البريد الإلكتروني الرسمي' : 'Official Business Email' }}
                  <span class="text-red-500">*</span>
                </label>
                <input
                  id="input-sender-email"
                  type="email"
                  required
                  autocomplete="email"
                  :value="senderEmail"
                  :disabled="isBusy"
                  :aria-invalid="errors && errors.senderEmail ? 'true' : 'false'"
                  :aria-describedby="errors && errors.senderEmail ? 'err-sender-email' : undefined"
                  placeholder="name@company.com"
                  :class="[
                    'rx-input w-full px-3.5 py-2.5 text-sm font-mono-code transition-colors',
                    errors && errors.senderEmail ? 'rx-input-error' : ''
                  ]"
                  @input="onFieldInput('senderEmail', $event)"
                />
                <p
                  v-if="errors && errors.senderEmail"
                  id="err-sender-email"
                  role="alert"
                  class="text-xs text-red-600 dark:text-red-400 font-semibold mt-1.5 flex items-center gap-1"
                >
                  <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{{ errors.senderEmail }}</span>
                </p>
              </div>
            </div>

            <!-- Row 2: Phone / WhatsApp (Optional) -->
            <div>
              <label for="input-sender-phone" class="block text-xs font-bold mb-1.5 text-[var(--ink)]">
                {{ lang === 'ar' ? 'رقم الهاتف أو واتساب للتواصل السريع (اختياري)' : 'Phone or WhatsApp Number for Fast Contact (Optional)' }}
              </label>
              <input
                id="input-sender-phone"
                type="tel"
                autocomplete="tel"
                :value="senderPhone"
                :disabled="isBusy"
                :aria-invalid="errors && errors.senderPhone ? 'true' : 'false'"
                :aria-describedby="errors && errors.senderPhone ? 'err-sender-phone' : undefined"
                :placeholder="lang === 'ar' ? '011XXXXXXXX أو +2011XXXXXXXX' : '+20 11X XXX XXXX'"
                :class="[
                  'rx-input w-full px-3.5 py-2.5 text-sm font-mono-code transition-colors',
                  errors && errors.senderPhone ? 'rx-input-error' : ''
                ]"
                dir="ltr"
                @input="onFieldInput('senderPhone', $event)"
              />
              <p
                v-if="errors && errors.senderPhone"
                id="err-sender-phone"
                role="alert"
                class="text-xs text-red-600 dark:text-red-400 font-semibold mt-1.5 flex items-center gap-1"
              >
                <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{{ errors.senderPhone }}</span>
              </p>
            </div>

            <!-- Row 3: Ultra-Luxury Food Safety Scope Custom Select -->
            <div class="relative text-start" @keydown="onSelectKeyDown">
              <label id="label-inquiry-scope" class="block text-xs font-bold mb-1.5 text-[var(--ink)]">
                {{ lang === 'ar' ? 'مجال الاستفسار أو التكليف المهني' : 'Inquiry Scope / QA Specialization' }}
                <span class="text-red-500">*</span>
              </label>

              <!-- Hidden native select for 100% standard form & autofill compatibility -->
              <select
                id="native-scope-select"
                class="sr-only"
                tabindex="-1"
                aria-hidden="true"
                :value="selectedScopeId"
              >
                <option
                  v-for="opt in scopes"
                  :key="opt.id"
                  :value="opt.id"
                  :selected="selectedScopeId === opt.id"
                >
                  {{ opt.label }}
                </option>
              </select>

              <!-- Transparent backdrop overlay when select is open -->
              <div
                v-show="isSelectOpen"
                id="scope-select-backdrop"
                class="fixed inset-0 z-40 bg-black/10 backdrop-blur-[0.5px] cursor-default"
                aria-hidden="true"
                @click="closeSelectDropdown"
              />

              <!-- Luxury Select Trigger Button -->
              <button
                id="input-inquiry-scope"
                type="button"
                role="combobox"
                :aria-expanded="isSelectOpen ? 'true' : 'false'"
                aria-haspopup="listbox"
                aria-controls="scope-options-listbox"
                aria-labelledby="label-inquiry-scope"
                :disabled="isBusy"
                :class="[
                  'relative w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-sm transition-all shadow-xs z-20',
                  isSelectOpen
                    ? 'border-[var(--accent)] ring-2 ring-[var(--accent-soft)] bg-[var(--surface-elevated)] shadow-lg'
                    : 'border-[var(--border)] bg-[var(--surface-elevated)] hover:border-[var(--accent)] hover:shadow-sm',
                  isBusy ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'
                ]"
                @click="toggleSelectDropdown"
              >
                <div class="flex items-center gap-3.5 min-w-0">
                  <div class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 text-[var(--accent)] bg-[var(--accent-soft)] shadow-inner transition-colors">
                    <svg v-if="currentScope.icon === 'briefcase'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <rect width="20" height="14" x="2" y="7" rx="2" stroke-width="2" />
                      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" stroke-width="2" />
                    </svg>
                    <svg v-else-if="currentScope.icon === 'shield'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                    <svg v-else-if="currentScope.icon === 'clipboard'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline stroke-linecap="round" stroke-linejoin="round" stroke-width="2" points="14 2 14 8 20 8" />
                      <line stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="16" y1="13" x2="8" y2="13" />
                      <line stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="16" y1="17" x2="8" y2="17" />
                    </svg>
                    <svg v-else-if="currentScope.icon === 'building'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                      <polyline stroke-linecap="round" stroke-linejoin="round" stroke-width="2" points="9 22 9 12 15 12 15 22" />
                    </svg>
                    <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>

                  <div class="text-start truncate">
                    <div id="scope-trigger-label" class="font-bold text-xs sm:text-sm text-[var(--ink)] truncate leading-tight">
                      {{ currentScope.label }}
                    </div>
                    <div id="scope-trigger-desc" class="text-[11px] text-[var(--ink-muted)] truncate mt-0.5">
                      {{ currentScope.description }}
                    </div>
                  </div>
                </div>

                <div class="flex items-center gap-2 shrink-0">
                  <span class="hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-bold rx-badge-accent">
                    {{ lang === 'ar' ? 'المجال المختار' : 'Selected' }}
                  </span>
                  <svg
                    :class="[
                      'w-5 h-5 transition-transform duration-200 shrink-0',
                      isSelectOpen ? 'rotate-180 text-[var(--accent)]' : 'text-[var(--ink-muted)]'
                    ]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>

              <!-- Luxury Dropdown Popover Panel -->
              <div
                v-show="isSelectOpen"
                id="scope-options-listbox"
                role="listbox"
                :aria-label="lang === 'ar' ? 'نطاقات الجودة وسلامة الغذاء' : 'QA Specialization Scopes'"
                class="absolute start-0 end-0 z-50 mt-2 p-2 rounded-2xl border-2 border-[var(--accent)]/30 bg-[var(--surface-elevated)] shadow-2xl space-y-1 max-h-96 overflow-y-auto"
              >
                <div class="px-3 py-2 border-b rx-divider flex items-center justify-between text-xs">
                  <span class="font-bold text-[var(--ink-muted)]">
                    {{ lang === 'ar' ? 'اختر مجال الجودة أو موضوع الاستفسار:' : 'Select Target QA Scope or Mandate:' }}
                  </span>
                  <span class="text-[10px] font-mono-code px-1.5 py-0.5 rounded bg-[var(--surface-alt)] text-[var(--ink-muted)]">
                    {{ lang === 'ar' ? '5 مسارات متاحة' : '5 Scopes' }}
                  </span>
                </div>

                <button
                  v-for="(opt, idx) in scopes"
                  :key="opt.id"
                  type="button"
                  role="option"
                  :data-scope-id="opt.id"
                  :data-scope-label="opt.label"
                  :data-scope-desc="opt.description"
                  :aria-selected="selectedScopeId === opt.id ? 'true' : 'false'"
                  :class="[
                    'w-full text-start p-3 rounded-xl flex items-center justify-between gap-3 transition-colors cursor-pointer border select-none rx-scope-option',
                    selectedScopeId === opt.id
                      ? 'bg-[var(--accent-soft)] border-[var(--accent)] shadow-xs'
                      : 'border-[var(--border)] bg-[var(--surface-elevated)] hover:bg-[var(--surface-alt)] hover:border-[var(--accent)]',
                    focusedOptionIndex === idx ? 'ring-1 ring-[var(--accent)]' : ''
                  ]"
                  @click="onChooseScope(opt.id)"
                >
                  <div class="flex items-center gap-3 min-w-0">
                    <div
                      :class="[
                        'w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors',
                        selectedScopeId === opt.id ? 'bg-[var(--accent)] text-white' : 'bg-[var(--surface-alt)] text-[var(--accent)] border border-[var(--border)]'
                      ]"
                    >
                      <svg v-if="opt.icon === 'briefcase'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <rect width="20" height="14" x="2" y="7" rx="2" stroke-width="2" />
                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" stroke-width="2" />
                      </svg>
                      <svg v-else-if="opt.icon === 'shield'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      </svg>
                      <svg v-else-if="opt.icon === 'clipboard'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline stroke-linecap="round" stroke-linejoin="round" stroke-width="2" points="14 2 14 8 20 8" />
                      </svg>
                      <svg v-else-if="opt.icon === 'building'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                      </svg>
                      <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                    </div>

                    <div class="truncate">
                      <div class="text-xs sm:text-sm font-bold text-[var(--ink)] truncate">
                        {{ opt.label }}
                      </div>
                      <div class="text-[11px] text-[var(--ink-muted)] truncate mt-0.5">
                        {{ opt.description }}
                      </div>
                    </div>
                  </div>

                  <div v-if="selectedScopeId === opt.id" class="w-6 h-6 rounded-full bg-[var(--accent)] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </button>
              </div>
            </div>

            <!-- Row 4: Ultra-Luxury File Uploader Component -->
            <div class="space-y-2">
              <label class="block text-xs font-bold text-[var(--ink)] py-2">
                {{ lang === 'ar' ? 'إرفاق وثيقة أو مواصفة فنية (اختياري)' : 'Attach Document or Specification File (Optional)' }}
              </label>

              <!-- Hidden native file input -->
              <input
                id="fileInputEl"
                type="file"
                class="hidden"
                accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.webp"
                :disabled="isBusy"
                :aria-label="lang === 'ar' ? 'اختر ملفاً لرفعه' : 'Select a file to upload'"
                @change="onFileInputChange"
              />

              <!-- FILE LOADING STATE -->
              <div
                v-if="docLoading"
                id="rx-file-loading-card"
                role="status"
                aria-live="polite"
                class="p-4 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] flex items-center gap-3 text-xs rx-animate-in"
              >
                <div class="w-10 h-10 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] flex items-center justify-center shrink-0">
                  <svg class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                </div>
                <div class="space-y-0.5">
                  <div class="font-bold text-[var(--accent)]">
                    {{ lang === 'ar' ? 'جارٍ قراءة وتجهيز المستند...' : 'Reading and preparing attachment...' }}
                  </div>
                  <div class="text-[11px] text-[var(--ink-muted)]">
                    {{ lang === 'ar' ? 'يرجى الانتظار لحظة حتى يكتمل تحميل الملف.' : 'Please wait a moment while the file finishes processing.' }}
                  </div>
                </div>
              </div>

              <!-- EMPTY / DROPZONE STATE (Native Semantic Label for Zero-Hydration Click) -->
              <label
                v-else-if="!attachedDoc"
                for="fileInputEl"
                tabindex="0"
                role="button"
                :aria-label="lang === 'ar' ? 'انقر لاختيار ملف أو اسحب الملف وأفلته هنا' : 'Click to select a file or drag & drop here'"
                :class="[
                  'block border-2 border-dashed rounded-xl p-5 sm:p-6 text-center transition-all select-none focus:outline-none focus:ring-2 focus:ring-[var(--accent)]',
                  isDraggingFile
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] ring-2 ring-[var(--accent-soft)]'
                    : docError
                      ? 'border-red-500/60 bg-red-500/5 hover:border-red-500'
                      : 'border-[var(--border)] hover:border-[var(--accent)] hover:bg-[var(--surface-alt)]',
                  isBusy ? 'opacity-60 cursor-not-allowed pointer-events-none' : 'cursor-pointer'
                ]"
                @keydown="onDropzoneKeyDown"
                @dragover="onFileDragOver"
                @dragleave="onFileDragLeave"
                @drop="onFileDrop"
              >
                <div class="w-12 h-12 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center mx-auto mb-3 shadow-inner">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </div>
                <div class="text-xs sm:text-sm font-bold text-[var(--ink)] mb-1">
                  {{ lang === 'ar' ? 'انقر لاختيار ملف أو اسحب الملف وأفلته هنا' : 'Click to select a file or drag & drop here' }}
                </div>
                <p class="text-[11px] text-[var(--ink-muted)] max-w-sm mx-auto">
                  {{ lang === 'ar'
                    ? 'الملفات المدعومة: PDF، Word (DOCX)، الصور (PNG/JPG/WebP) — بحد أقصى ١٠ ميجابايت'
                    : 'Supported: PDF, Word (DOCX), Images (PNG/JPG/WebP) — up to 10 MB' }}
                </p>
              </label>

              <!-- SELECTED FILE ATTACHMENT CARD -->
              <div
                v-else
                id="rx-attached-file-card"
                class="p-4 rounded-xl border border-emerald-500/40 bg-emerald-500/5 flex items-center justify-between gap-3 text-xs rx-animate-in shadow-xs"
              >
                <div class="flex items-center gap-3 min-w-0">
                  <div class="w-10 h-10 rounded-lg bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-sm">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div class="truncate">
                    <div class="font-bold text-[var(--ink)] truncate">
                      {{ attachedDoc.name }}
                    </div>
                    <div class="flex items-center gap-2 text-[11px] text-[var(--ink-muted)] mt-0.5">
                      <span>{{ formatBytes(attachedDoc.size) }}</span>
                      <span>•</span>
                      <span class="text-emerald-700 dark:text-emerald-400 font-semibold">
                        {{ lang === 'ar' ? 'تم تجهيز الملف للإرفاق' : 'Ready to dispatch' }}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  id="btn-remove-file"
                  type="button"
                  :disabled="isBusy"
                  :class="[
                    'px-2.5 py-1.5 rounded-lg border border-red-500/30 text-red-600 hover:bg-red-500/10 text-xs font-semibold shrink-0 flex items-center gap-1 transition-colors',
                    isBusy ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                  ]"
                  :title="lang === 'ar' ? 'حذف الملف المرفق' : 'Remove attached file'"
                  @click="onRemoveAttachedFile"
                >
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  <span>{{ lang === 'ar' ? 'حذف' : 'Remove' }}</span>
                </button>
              </div>

              <!-- FILE ERROR MESSAGE -->
              <div
                v-if="docError"
                id="rx-file-error-alert"
                role="alert"
                class="p-3 rounded-lg border border-red-500/35 bg-red-500/10 text-red-700 dark:text-red-300 text-xs flex items-center gap-2 rx-animate-in"
              >
                <svg class="w-4 h-4 shrink-0 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{{ docError }}</span>
              </div>
            </div>

            <!-- Row 5: Details Textarea -->
            <div>
              <div class="flex items-center justify-between mb-1.5">
                <label for="input-inquiry-msg" class="block text-xs font-bold text-[var(--ink)]">
                  {{ lang === 'ar' ? 'تفاصيل الاستفسار أو الوصف الوظيفي' : 'Inquiry Details or Job Description' }}
                  <span class="text-red-500">*</span>
                </label>
                <span class="text-[11px] text-[var(--ink-subtle)] font-mono-code">{{ messageLength }} {{ lang === 'ar' ? 'حرف' : 'chars' }}</span>
              </div>
              <textarea
                id="input-inquiry-msg"
                rows="4"
                required
                :value="message"
                :disabled="isBusy"
                :aria-invalid="errors && errors.message ? 'true' : 'false'"
                :aria-describedby="errors && errors.message ? 'err-inquiry-message' : undefined"
                :placeholder="lang === 'ar'
                  ? 'يرجى توضيح طبيعة المنشأة، متطلبات الشهادات (ISO 22000 / HACCP / GMP)، وموقع العمل والتفاصيل الفنية...'
                  : 'Please detail your facility type, FSMS certification needs, plant location, and technical requirements...'"
                :class="[
                  'rx-input w-full px-3.5 py-2.5 text-sm transition-colors',
                  errors && errors.message ? 'rx-input-error' : ''
                ]"
                @input="onFieldInput('message', $event)"
              ></textarea>
              <p
                v-if="errors && errors.message"
                id="err-inquiry-message"
                role="alert"
                class="text-xs text-red-600 dark:text-red-400 font-semibold mt-1.5 flex items-center gap-1"
              >
                <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{{ errors.message }}</span>
              </p>
            </div>

            <!-- Row 6: Submit Button, Loading Spinner & Direct Mail Fallback -->
            <div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t rx-divider">
              <button
                id="rx-submit-btn"
                type="submit"
                :disabled="isBusy"
                :aria-busy="isFormLoading ? 'true' : 'false'"
                :class="[
                  'px-6 py-2.5 text-sm font-bold rx-btn-primary flex items-center justify-center gap-2 min-w-[215px] transition-all shadow-sm',
                  isBusy ? 'opacity-65 cursor-not-allowed' : 'cursor-pointer'
                ]"
              >
                <svg
                  v-if="isBusy"
                  class="animate-spin h-4 w-4 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <svg
                  v-else
                  class="w-4 h-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  aria-hidden="true"
                >
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>

                <span>
                  {{ isFormLoading
                    ? (lang === 'ar' ? 'جارٍ إرسال الرسالة...' : 'Dispatching Inquiry...')
                    : docLoading
                      ? (lang === 'ar' ? 'جارٍ تجهيز الملف المرفق...' : 'Preparing Attachment...')
                      : (lang === 'ar' ? 'إرسال الاستفسار والبيانات' : 'Send Inquiry & Dossier') }}
                </span>
              </button>

              <!-- Direct Email Action -->
              <a
                :href="mailtoLink"
                class="text-xs font-semibold text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors inline-flex items-center gap-1.5"
                :title="lang === 'ar' ? 'إرسال عبر تطبيق البريد مباشرة' : 'Open in your default email client'"
              >
                <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>{{ lang === 'ar' ? 'أو الإرسال عبر تطبيق البريد مباشرة' : 'Or open in your email client' }}</span>
              </a>
            </div>
          </form>
        </div>
      </div>

      <!-- Right Column: Coordinates & Direct Channels -->
      <div class="lg:col-span-5 space-y-6">
        <!-- Direct Coordinates Card -->
        <div class="rx-card-static p-6 space-y-4">
          <div class="border-b rx-divider pb-3">
            <h3 class="font-serif-editorial font-bold text-base text-[var(--ink)]">
              {{ lang === 'ar' ? 'قنوات الاتصال المباشرة' : 'Direct Official Channels' }}
            </h3>
            <p class="text-xs text-[var(--ink-muted)] mt-0.5">
              {{ lang === 'ar' ? 'متاح للاتصال الهاتفي والمراسلات المهنية' : 'Available for phone discussions and interviews' }}
            </p>
          </div>

          <div class="space-y-2.5">
            <!-- Phone -->
            <div class="p-3.5 rounded-xl border rx-divider bg-[var(--surface-elevated)] flex items-center justify-between gap-3 hover:border-[var(--accent)] transition-colors group">
              <a href="tel:01143125143" class="flex items-center gap-3 min-w-0 flex-1">
                <div class="w-8 h-8 rounded-lg rx-badge-accent flex items-center justify-center shrink-0">
                  <svg class="w-4 h-4 text-[var(--accent)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                </div>
                <div class="min-w-0">
                  <div class="text-[11px] text-[var(--ink-muted)]">{{ lang === 'ar' ? 'الهاتف المحمول' : 'Mobile Phone' }}</div>
                  <div class="font-bold text-[var(--ink)] font-mono-code ltr-num mt-0.5">+20 114 312 5143</div>
                </div>
              </a>
              <div class="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  class="px-2 py-1 text-[11px] font-semibold rx-btn-outline cursor-pointer"
                  :title="lang === 'ar' ? 'نسخ رقم الهاتف' : 'Copy phone number'"
                  @click="copyPhone"
                >
                  {{ lang === 'ar' ? 'نسخ' : 'Copy' }}
                </button>
                <a href="tel:01143125143" class="px-2 py-1 text-[11px] font-bold rx-btn-primary">
                  {{ lang === 'ar' ? 'اتصال' : 'Call' }}
                </a>
              </div>
            </div>

            <!-- Email -->
            <div class="p-3.5 rounded-xl border rx-divider bg-[var(--surface-elevated)] flex items-center justify-between gap-3 hover:border-[var(--accent)] transition-colors group">
              <a :href="`mailto:${OFFICIAL_EMAIL}`" class="flex items-center gap-3 min-w-0 flex-1">
                <div class="w-8 h-8 rounded-lg rx-badge-secondary flex items-center justify-center shrink-0">
                  <svg class="w-4 h-4 text-[var(--accent)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                </div>
                <div class="min-w-0">
                  <div class="text-[11px] text-[var(--ink-muted)]">{{ lang === 'ar' ? 'البريد الإلكتروني الرسمي' : 'Official Email' }}</div>
                  <div class="font-bold text-[var(--ink)] font-mono-code mt-0.5 truncate">{{ OFFICIAL_EMAIL }}</div>
                </div>
              </a>
              <div class="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  class="px-2 py-1 text-[11px] font-semibold rx-btn-outline cursor-pointer"
                  :title="lang === 'ar' ? 'نسخ البريد الإلكتروني' : 'Copy email'"
                  @click="copyEmail"
                >
                  {{ lang === 'ar' ? 'نسخ' : 'Copy' }}
                </button>
                <a :href="`mailto:${OFFICIAL_EMAIL}`" class="px-2 py-1 text-[11px] font-bold rx-btn-primary">
                  {{ lang === 'ar' ? 'إرسال' : 'Email' }}
                </a>
              </div>
            </div>

            <!-- LinkedIn -->
            <a
              href="https://www.linkedin.com/in/alhassan-mohamed-184a8a286/"
              target="_blank"
              rel="noopener noreferrer"
              class="p-3.5 rounded-xl border rx-divider bg-[var(--surface-elevated)] flex items-center justify-between gap-3 hover:border-[var(--accent)] transition-colors group"
            >
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-lg rx-badge-brass flex items-center justify-center shrink-0">
                  <svg class="w-4 h-4 text-[var(--accent)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>
                </div>
                <div>
                  <div class="text-[11px] text-[var(--ink-muted)]">LinkedIn Profile</div>
                  <div class="font-bold text-[var(--ink)] font-mono-code mt-0.5">alhassan-mohamed</div>
                </div>
              </div>
              <span class="text-xs text-[var(--accent)] font-semibold group-hover:translate-x-0.5 transition-transform">
                {{ lang === 'ar' ? 'زيارة' : 'Open' }}
              </span>
            </a>
          </div>

          <!-- Direct WhatsApp Button -->
          <a
            :href="whatsAppLink"
            target="_blank"
            rel="noopener noreferrer"
            class="w-full text-center px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <svg class="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" /></svg>
            <span>{{ lang === 'ar' ? 'محادثة مباشرة عبر WhatsApp' : 'Direct WhatsApp Chat' }}</span>
          </a>

          <!-- Download Resume Buttons -->
          <div class="pt-3 border-t rx-divider grid grid-cols-2 gap-2">
            <a :href="cvPdfLink" download class="text-center px-3 py-2 text-xs font-bold rx-btn-primary block">
              {{ lang === 'ar' ? 'تحميل PDF' : 'Download PDF' }}
            </a>
            <a :href="cvDocxLink" download class="text-center px-3 py-2 text-xs font-semibold rx-btn-outline block">
              {{ lang === 'ar' ? 'تحميل DOCX' : 'Download DOCX' }}
            </a>
          </div>
        </div>

        <!-- Official Qualifications & Readiness Card -->
        <div class="rx-card-static p-6 space-y-3">
          <h4 class="font-serif-editorial font-bold text-sm text-[var(--ink)]">
            {{ lang === 'ar' ? 'الجاهزية المهنية والتعيين الفوري' : 'Professional Readiness & Availability' }}
          </h4>
          <ul class="text-xs text-[var(--ink-muted)] space-y-2">
            <li class="flex items-start gap-2">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></span>
              <span>{{ lang === 'ar' ? 'خريج زراعة عين شمس (٢٠٢٤) وجاهز للعمل الفوري بالجيزة والقاهرة' : 'Ain Shams University Agriculture B.Sc. (2024), ready for immediate start' }}</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></span>
              <span>{{ lang === 'ar' ? 'شهادات معتمدة في ISO 22000:2018 و ISO 50001 و ISO 14001 و HACCP' : 'Accredited in ISO 22000:2018, ISO 50001, ISO 14001, and HACCP' }}</span>
            </li>
            <li class="flex items-start gap-2">
              <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></span>
              <span>{{ lang === 'ar' ? 'إلمام شامل بمتطلبات الهيئة القومية لسلامة الغذاء (NFSA) والاشتراطات الصحية' : 'Comprehensive knowledge of National Food Safety Authority (NFSA) rules' }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
