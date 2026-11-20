<script setup lang="ts">
import { HASSAN_DATA } from '../composables/portfolioContent'
import { normalizeLocale, showToast, sendMailtoInquiry } from '../composables/browserHelpers'

definePageMeta({
  layout: "default",
  viewTransition: true
})

const i18n = useI18n()
const lang = computed(() => normalizeLocale(i18n.locale.value))
const profile = computed(() => HASSAN_DATA[lang.value])

const pageTitle = lang.value === 'ar'
  ? 'تواصل مباشر مع الحسن محمد | أخصائي توكيد وجودة الأغذية'
  : 'Direct Contact & Employment Inquiries | El Hassan Mohamed'
const ogTitle = lang.value === 'ar'
  ? 'تواصل مع الحسن محمد عبد اللاه (هاتف، بريد، مقابلة توظيف)'
  : 'Contact El Hassan Mohamed (Phone, Email, Interview Inquiries)'

useSeoMeta({
  title: pageTitle,
  description: profile.value.contactSubtitle,
  ogTitle: ogTitle,
  ogDescription: profile.value.contactSubtitle,
  ogImage: "https://el-hassan-resux-portfolio.vercel.app/el-hassan-portrait.jpg",
  ogType: "profile",
  twitterCard: "summary_large_image",
  themeColor: "#1B4332"
})

const formName = ref('')
const formEmail = ref('')
const formCompany = ref('')
const formSubject = ref('')
const formMessage = ref('')

const whatsAppLink = computed(() => {
  const msg = lang.value === 'ar'
    ? 'السلام عليكم أستاذ الحسن، بخصوص فرصة عمل أو استشارة في جودة وسلامة الأغذية.'
    : 'Hello El Hassan, regarding a Food Safety and QA opportunity.'
  return `https://wa.me/201143125143?text=${encodeURIComponent(msg)}`
})

function handleFormSubmit() {
  showToast(profile.value.contactFormSuccess)

  const subject = `[QA/QC] ${formSubject.value || 'Opportunity'} - ${formCompany.value || formName.value}`
  const body = `Name: ${formName.value}\nEmail: ${formEmail.value}\nCompany: ${formCompany.value}\n\nMessage:\n${formMessage.value}`

  sendMailtoInquiry('hm6574062@gmail.com', subject, body)
}
</script>

<template>
  <main class="page">
    <!-- Header Hero -->
    <div style="background: var(--surface); border: 1px solid var(--border-stone); border-radius: 1.25rem; padding: 2rem; margin-bottom: 2.5rem; box-shadow: 0 2px 10px rgba(0,0,0,0.02);">
      <span class="eyebrow" style="margin-bottom: 0.5rem; display: inline-block;">
        {{ lang === 'ar' ? 'التنسيق والمقابلات' : 'Direct Coordination' }}
      </span>
      <h1 style="font-size: 1.85rem; font-weight: 800; color: var(--text-ink); margin: 0 0 0.5rem 0;">
        {{ profile.contactHeading }}
      </h1>
      <p style="font-size: 0.95rem; color: var(--text-muted); margin: 0; line-height: 1.6;">
        {{ profile.contactSubtitle }}
      </p>
    </div>

    <!-- Contact Layout Grid -->
    <div class="contact-layout">
      <!-- Left Column: Coordinates & Quick Channels -->
      <div class="contact-card-box">
        <h2 style="font-size: 1.25rem; font-weight: 800; color: var(--text-ink); margin: 0 0 1.25rem 0;">
          {{ lang === 'ar' ? 'بيانات التواصل المباشر' : 'Direct Contact Channels' }}
        </h2>

        <div style="display: flex; flex-direction: column; gap: 1rem; margin-bottom: 1.75rem;">
          <div style="background: var(--bg-paper); border: 1px solid var(--border-stone); border-radius: 0.85rem; padding: 1rem; display: flex; align-items: center; gap: 1rem;">
            <div style="width: 2.5rem; height: 2.5rem; border-radius: 0.65rem; background: var(--accent-soft); color: var(--accent); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>
            <div>
              <span style="font-size: 0.72rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; display: block;">{{ lang === 'ar' ? 'الاتصال الهاتفي' : 'Phone Call' }}</span>
              <a href="tel:+201143125143" style="font-size: 1rem; font-weight: 800; color: var(--text-ink); text-decoration: none;" dir="ltr">+20 114 312 5143</a>
            </div>
          </div>

          <div style="background: var(--bg-paper); border: 1px solid var(--border-stone); border-radius: 0.85rem; padding: 1rem; display: flex; align-items: center; gap: 1rem;">
            <div style="width: 2.5rem; height: 2.5rem; border-radius: 0.65rem; background: var(--accent-soft); color: var(--accent); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            <div>
              <span style="font-size: 0.72rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; display: block;">{{ lang === 'ar' ? 'البريد الإلكتروني' : 'Email Address' }}</span>
              <a href="mailto:hm6574062@gmail.com" style="font-size: 0.95rem; font-weight: 800; color: var(--text-ink); text-decoration: none;">hm6574062@gmail.com</a>
            </div>
          </div>

          <div style="background: var(--bg-paper); border: 1px solid var(--border-stone); border-radius: 0.85rem; padding: 1rem; display: flex; align-items: center; gap: 1rem;">
            <div style="width: 2.5rem; height: 2.5rem; border-radius: 0.65rem; background: #0A66C220; color: #0A66C2; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2Z"/>
              </svg>
            </div>
            <div>
              <span style="font-size: 0.72rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; display: block;">LinkedIn</span>
              <a :href="profile.linkedinUrl" target="_blank" rel="noopener noreferrer" style="font-size: 0.95rem; font-weight: 800; color: #0A66C2; text-decoration: underline;">alhassan-mohamed</a>
            </div>
          </div>

          <div style="background: var(--bg-paper); border: 1px solid var(--border-stone); border-radius: 0.85rem; padding: 1rem; display: flex; align-items: center; gap: 1rem;">
            <div style="width: 2.5rem; height: 2.5rem; border-radius: 0.65rem; background: var(--accent-soft); color: var(--accent); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div>
              <span style="font-size: 0.72rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; display: block;">{{ lang === 'ar' ? 'الموقع الجغرافي' : 'Location' }}</span>
              <span style="font-size: 0.95rem; font-weight: 800; color: var(--text-ink);">{{ profile.location }}</span>
            </div>
          </div>
        </div>

        <a :href="whatsAppLink" target="_blank" rel="noopener noreferrer" class="btn-primary" style="width: 100%; justify-content: center; background: #25D366; border-color: #25D366; color: #FFFFFF !important;">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.66c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.24-.74-.66-1.24-1.47-1.39-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.38-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.71 4.3 3.8 2.53 1.09 2.53.73 2.99.69.45-.04 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.23-.17-.48-.3"/>
          </svg>
          <span>{{ lang === 'ar' ? 'محادثة مباشرة عبر WhatsApp' : 'Direct WhatsApp Chat' }}</span>
        </a>
      </div>

      <!-- Right Column: Consultation / Interview Booking Form -->
      <div class="contact-card-box">
        <h2 style="font-size: 1.25rem; font-weight: 800; color: var(--text-ink); margin: 0 0 1.25rem 0;">
          {{ lang === 'ar' ? 'إرسال استفسار أو طلب مقابلة' : 'Send Inquiry / Interview Request' }}
        </h2>

        <form @submit.prevent="handleFormSubmit">
          <div class="form-group">
            <label class="form-label">{{ profile.contactFormName }} *</label>
            <input v-model="formName" type="text" required class="form-input" />
          </div>

          <div class="form-group">
            <label class="form-label">{{ profile.contactFormEmail }} *</label>
            <input v-model="formEmail" type="email" required class="form-input" />
          </div>

          <div class="form-group">
            <label class="form-label">{{ profile.contactFormCompany }}</label>
            <input v-model="formCompany" type="text" class="form-input" />
          </div>

          <div class="form-group">
            <label class="form-label">{{ profile.contactFormSubject }}</label>
            <input v-model="formSubject" type="text" class="form-input" />
          </div>

          <div class="form-group">
            <label class="form-label">{{ profile.contactFormMessage }} *</label>
            <textarea v-model="formMessage" rows="4" required class="form-textarea"></textarea>
          </div>

          <button type="submit" class="btn-primary" style="width: 100%; justify-content: center;">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <line x1="22" y1="2" x2="11" y2="13"/>
              <polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
            <span>{{ profile.contactFormSubmit }}</span>
          </button>
        </form>
      </div>
    </div>
  </main>
</template>
