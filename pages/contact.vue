<script setup lang="ts">
import { HASSAN_DATA } from '../composables/portfolioContent'
import { normalizeLocale, showToast, sendMailtoInquiry } from '../composables/browserHelpers'

definePageMeta({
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
const isSubmitted = ref(false)

const whatsAppLink = computed(() => {
  const msg = lang.value === 'ar'
    ? 'السلام عليكم أستاذ الحسن، بخصوص فرصة عمل أو استشارة في جودة وسلامة الأغذية.'
    : 'Hello El Hassan, regarding a Food Safety and QA opportunity.'
  return `https://wa.me/201143125143?text=${encodeURIComponent(msg)}`
})

function handleFormSubmit() {
  isSubmitted.value = true
  showToast(profile.value.contactFormSuccess)

  const subject = `[QA/QC] ${formSubject.value || 'Opportunity'} - ${formCompany.value || formName.value}`
  const body = `Name: ${formName.value}\nEmail: ${formEmail.value}\nCompany: ${formCompany.value}\n\nMessage:\n${formMessage.value}`

  sendMailtoInquiry('hm6574062@gmail.com', subject, body)
}

const cvPdfLink = computed(() => lang.value === 'ar' ? '/El_Hassan_Mohamed_Arabic_CV.pdf' : '/El_Hassan_Mohamed_CV.pdf')
const cvDocxLink = computed(() => lang.value === 'ar' ? '/El_Hassan_Mohamed_Arabic_CV.docx' : '/El_Hassan_Mohamed_CV.docx')
</script>

<template>
  <section class="space-y-8 rx-animate-in">
    <!-- Header -->
    <div class="border-b rx-divider pb-6">
      <div class="text-xs font-bold uppercase tracking-widest text-[var(--accent)] mb-2">
        {{ lang === 'ar' ? 'التواصل المباشر والمقابلات المهنية' : 'Direct QA Recruitment & Consultations' }}
      </div>
      <h1 class="font-serif-editorial text-3xl sm:text-4xl font-bold text-[var(--ink)]">
        {{ profile.contactHeading }}
      </h1>
      <p class="text-sm text-[var(--ink-muted)] mt-2 max-w-3xl leading-relaxed">
        {{ profile.contactSubtitle }}
      </p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <!-- Main Contact Form Section -->
      <div class="lg:col-span-7 rx-card-static p-6 sm:p-8 space-y-5">
        <div class="border-b rx-divider pb-4 flex items-center justify-between">
          <h2 class="font-serif-editorial font-bold text-xl text-[var(--ink)]">
            {{ lang === 'ar' ? 'إرسال استفسار أو طلب مقابلة عمل' : 'Send an Inquiry or Interview Request' }}
          </h2>
          <span class="text-xs px-2.5 py-1 rx-badge-accent font-bold">
            {{ lang === 'ar' ? 'رد خلال ٢٤ ساعة' : 'Response < 24h' }}
          </span>
        </div>

        <div v-if="isSubmitted" class="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300 space-y-2">
          <div class="font-bold flex items-center gap-2 text-sm">
            <svg class="w-5 h-5 text-emerald-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" /></svg>
            <span>{{ profile.contactFormSuccess }}</span>
          </div>
          <p class="text-xs leading-relaxed opacity-90">
            {{ lang === 'ar' ? 'تم تجهيز الرسالة وإرسالها إلى البريد المباشر (hm6574062@gmail.com). شكراً لتواصلك.' : 'Message prepared and dispatched to (hm6574062@gmail.com). Thank you for reaching out.' }}
          </p>
        </div>

        <form class="space-y-4" @submit.prevent="handleFormSubmit">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="space-y-1.5">
              <label for="contact-name" class="block text-xs font-bold text-[var(--ink)]">
                {{ lang === 'ar' ? 'الاسم الكامل *' : 'Full Name *' }}
              </label>
              <input
                id="contact-name"
                v-model="formName"
                type="text"
                required
                :placeholder="lang === 'ar' ? 'مثال: م. أحمد عبد الرحمن' : 'e.g. Eng. Ahmed'"
                class="w-full px-3.5 py-2.5 text-xs rx-input"
              />
            </div>

            <div class="space-y-1.5">
              <label for="contact-email" class="block text-xs font-bold text-[var(--ink)]">
                {{ lang === 'ar' ? 'البريد الإلكتروني *' : 'Email Address *' }}
              </label>
              <input
                id="contact-email"
                v-model="formEmail"
                type="email"
                required
                placeholder="name@company.com"
                class="w-full px-3.5 py-2.5 text-xs rx-input"
                dir="ltr"
              />
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="space-y-1.5">
              <label for="contact-company" class="block text-xs font-bold text-[var(--ink)]">
                {{ lang === 'ar' ? 'اسم الشركة / المنشأة الغذائية' : 'Company / Food Facility' }}
              </label>
              <input
                id="contact-company"
                v-model="formCompany"
                type="text"
                :placeholder="lang === 'ar' ? 'مثال: شركة تصنيع غذائي' : 'e.g. Food Processing Co.'"
                class="w-full px-3.5 py-2.5 text-xs rx-input"
              />
            </div>

            <div class="space-y-1.5">
              <label for="contact-subject" class="block text-xs font-bold text-[var(--ink)]">
                {{ lang === 'ar' ? 'الموضوع / المنصب المعني' : 'Subject / Position' }}
              </label>
              <input
                id="contact-subject"
                v-model="formSubject"
                type="text"
                :placeholder="lang === 'ar' ? 'مثال: مقابلة عمل أخصائي توكيد جودة' : 'e.g. QA Specialist Role'"
                class="w-full px-3.5 py-2.5 text-xs rx-input"
              />
            </div>
          </div>

          <div class="space-y-1.5">
            <label for="contact-message" class="block text-xs font-bold text-[var(--ink)]">
              {{ lang === 'ar' ? 'تفاصيل الرسالة أو الاستفسار *' : 'Message Details *' }}
            </label>
            <textarea
              id="contact-message"
              v-model="formMessage"
              required
              rows="4"
              :placeholder="lang === 'ar' ? 'اكتب تفاصيل الفرصة الوظيفية أو الاستشارة المطلوبة هنا...' : 'Write job details or inquiry message here...'"
              class="w-full px-3.5 py-2.5 text-xs rx-input resize-y"
            />
          </div>

          <button
            type="submit"
            class="w-full sm:w-auto px-6 py-2.5 text-xs font-bold rx-btn-primary inline-flex items-center justify-center gap-2 cursor-pointer shadow-sm"
          >
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            <span>{{ lang === 'ar' ? 'إرسال الرسالة فورياً' : 'Send Message Now' }}</span>
          </button>
        </form>
      </div>

      <!-- Right Column: Official Direct Coordinates & WhatsApp -->
      <div class="lg:col-span-5 space-y-5">
        <div class="rx-card-double p-6 space-y-5">
          <div class="border-b rx-divider pb-3">
            <h3 class="font-serif-editorial font-bold text-lg text-[var(--ink)]">
              {{ lang === 'ar' ? 'بيانات التواصل المباشر' : 'Direct Official Coordinates' }}
            </h3>
            <p class="text-xs text-[var(--ink-muted)] mt-0.5">
              {{ lang === 'ar' ? 'الجيزة والقاهرة الكبرى • متاح للانضمام الفوري' : 'Giza & Greater Cairo • Available Immediately' }}
            </p>
          </div>

          <div class="space-y-3 text-xs">
            <!-- Phone -->
            <a href="tel:+201143125143" class="p-3.5 rounded-xl border rx-divider bg-[var(--surface-elevated)] flex items-center justify-between gap-3 hover:border-[var(--accent)] transition-colors">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-lg rx-badge-accent flex items-center justify-center shrink-0">
                  <svg class="w-4 h-4 text-[var(--accent)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </div>
                <div>
                  <div class="text-[11px] text-[var(--ink-muted)]">{{ lang === 'ar' ? 'الاتصال الهاتفي المباشر' : 'Direct Phone Call' }}</div>
                  <div class="font-bold text-[var(--ink)] font-mono-code ltr-num mt-0.5">+20 114 312 5143</div>
                </div>
              </div>
              <span class="text-xs text-[var(--accent)] font-semibold">اتصال</span>
            </a>

            <!-- Email -->
            <a href="mailto:hm6574062@gmail.com" class="p-3.5 rounded-xl border rx-divider bg-[var(--surface-elevated)] flex items-center justify-between gap-3 hover:border-[var(--accent)] transition-colors">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-lg rx-badge-secondary flex items-center justify-center shrink-0">
                  <svg class="w-4 h-4 text-[var(--accent)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </div>
                <div>
                  <div class="text-[11px] text-[var(--ink-muted)]">{{ lang === 'ar' ? 'البريد الإلكتروني الرسمي' : 'Official Email' }}</div>
                  <div class="font-bold text-[var(--ink)] font-mono-code mt-0.5">hm6574062@gmail.com</div>
                </div>
              </div>
              <span class="text-xs text-[var(--accent)] font-semibold">إرسال</span>
            </a>

            <!-- LinkedIn -->
            <a href="https://www.linkedin.com/in/alhassan-mohamed-184a8a286/" target="_blank" rel="noopener noreferrer" class="p-3.5 rounded-xl border rx-divider bg-[var(--surface-elevated)] flex items-center justify-between gap-3 hover:border-[var(--accent)] transition-colors">
              <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-lg rx-badge-brass flex items-center justify-center shrink-0">
                  <svg class="w-4 h-4 text-[var(--accent)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                </div>
                <div>
                  <div class="text-[11px] text-[var(--ink-muted)]">LinkedIn Profile</div>
                  <div class="font-bold text-[var(--ink)] font-mono-code mt-0.5">alhassan-mohamed</div>
                </div>
              </div>
              <span class="text-xs text-[var(--accent)] font-semibold">عرض</span>
            </a>
          </div>

          <!-- Direct WhatsApp Button -->
          <a
            :href="whatsAppLink"
            target="_blank"
            rel="noopener noreferrer"
            class="w-full text-center px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <svg class="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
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
      </div>
    </div>
  </section>
</template>
