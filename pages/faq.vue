<script setup lang="ts">
import { HASSAN_DATA } from '../composables/portfolioContent'
import { normalizeLocale } from '../composables/browserHelpers'

definePageMeta({
  layout: "default",
  viewTransition: true
})

const i18n = useI18n()
const lang = computed(() => normalizeLocale(i18n.locale.value))
const profile = computed(() => HASSAN_DATA[lang.value])

const pageTitle = lang.value === 'ar'
  ? 'دليل سلامة الغذاء والجودة والأسئلة الشائعة | الحسن محمد عبد اللاه'
  : 'Food Safety & QA Regulatory Knowledge Guide (FAQ) | El Hassan Mohamed'
const ogTitle = lang.value === 'ar'
  ? 'دليل سلامة الغذاء والجودة والأسئلة الشائعة (NFSA, HACCP, ISO 22000)'
  : 'Food Safety, QA/QC & Regulatory Knowledge Guide (NFSA, HACCP, ISO 22000)'

useSeoMeta({
  title: pageTitle,
  description: profile.value.faqSubtitle,
  ogTitle: ogTitle,
  ogDescription: profile.value.faqSubtitle,
  ogImage: "https://el-hassan-resux-portfolio.vercel.app/el-hassan-portrait.jpg",
  ogType: "article",
  twitterCard: "summary_large_image",
  themeColor: "#1B4332"
})

const contactPageLink = computed(() => i18n.localePath('/contact'))
const gamesPageLink = computed(() => i18n.localePath('/games'))
</script>

<template>
  <main class="page">
    <!-- Header Hero -->
    <div style="background: var(--surface); border: 1px solid var(--border-stone); border-radius: 1.25rem; padding: 2rem; margin-bottom: 2.5rem; box-shadow: 0 2px 10px rgba(0,0,0,0.02);">
      <span class="eyebrow" style="margin-bottom: 0.5rem; display: inline-block;">
        {{ lang === 'ar' ? 'المرجع العلمي والتنظيمي' : 'Regulatory & Technical Reference' }}
      </span>
      <h1 style="font-size: 1.85rem; font-weight: 800; color: var(--text-ink); margin: 0 0 0.5rem 0;">
        {{ profile.faqHeading }}
      </h1>
      <p style="font-size: 0.95rem; color: var(--text-muted); margin: 0 0 1.25rem 0; line-height: 1.6;">
        {{ profile.faqSubtitle }}
      </p>

      <div style="display: flex; flex-wrap: wrap; gap: 0.65rem;">
        <ResuxLink :to="gamesPageLink" view-transition class="btn-primary" style="font-size: 0.82rem; padding: 0.55rem 1rem;">
          <span>{{ lang === 'ar' ? 'اختبر معلوماتك في مختبر الألعاب' : 'Test Knowledge in QA Games Lab' }}</span>
        </ResuxLink>
        <ResuxLink :to="contactPageLink" view-transition class="btn-secondary" style="font-size: 0.82rem; padding: 0.55rem 1rem;">
          <span>{{ lang === 'ar' ? 'طرح استفسار تخصصي' : 'Ask a QA Question' }}</span>
        </ResuxLink>
      </div>
    </div>

    <!-- FAQ Cards List -->
    <div class="faq-grid">
      <article v-for="(faq, fIdx) in profile.faqs" :key="fIdx" class="faq-card">
        <h2 class="faq-q">
          <span class="faq-q-badge">س {{ fIdx + 1 }}</span>
          <span>{{ faq.q }}</span>
        </h2>
        <p class="faq-a">
          {{ faq.a }}
        </p>
      </article>
    </div>
  </main>
</template>
