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
  ? 'بروتوكولات التفتيش وسلامة الغذاء | الحسن محمد عبد اللاه'
  : 'Food Safety & QA Inspection Protocols | El Hassan Mohamed'
const ogTitle = lang.value === 'ar'
  ? 'بروتوكولات التفتيش ونظم سلامة الغذاء (HACCP, ISO 22000, SSOPs, CAPA)'
  : 'Food Safety & QA Inspection Protocols (HACCP, ISO 22000, SSOPs, CAPA)'

useSeoMeta({
  title: pageTitle,
  description: profile.value.proceduresSubtitle,
  ogTitle: ogTitle,
  ogDescription: profile.value.proceduresSubtitle,
  ogImage: "https://el-hassan-resux-portfolio.vercel.app/el-hassan-portrait.jpg",
  ogType: "article",
  twitterCard: "summary_large_image",
  themeColor: "#1B4332"
})

const gamesPageLink = computed(() => i18n.localePath('/games'))
const contactPageLink = computed(() => i18n.localePath('/contact'))
</script>

<template>
  <main class="page">
    <!-- Header Hero -->
    <div style="background: var(--surface); border: 1px solid var(--border-stone); border-radius: 1.25rem; padding: 2rem; margin-bottom: 2.5rem; box-shadow: 0 2px 10px rgba(0,0,0,0.02);">
      <span class="eyebrow" style="margin-bottom: 0.5rem; display: inline-block;">
        {{ lang === 'ar' ? 'المسارات الإجرائية الهندسية' : 'Engineering Inspection Workflows' }}
      </span>
      <h1 style="font-size: 1.85rem; font-weight: 800; color: var(--text-ink); margin: 0 0 0.5rem 0;">
        {{ profile.proceduresHeading }}
      </h1>
      <p style="font-size: 0.95rem; color: var(--text-muted); margin: 0 0 1.25rem 0; line-height: 1.6;">
        {{ profile.proceduresSubtitle }}
      </p>

      <div style="display: flex; flex-wrap: wrap; gap: 0.65rem;">
        <ResuxLink :to="gamesPageLink" view-transition class="btn-primary" style="font-size: 0.82rem; padding: 0.55rem 1rem;">
          <svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <polygon points="5 3 19 12 5 21 5 3"/>
          </svg>
          <span>{{ lang === 'ar' ? 'جرب محاكي شجرة الهاسب التفاعلي' : 'Test Interactive HACCP Simulator' }}</span>
        </ResuxLink>
        <ResuxLink :to="contactPageLink" view-transition class="btn-secondary" style="font-size: 0.82rem; padding: 0.55rem 1rem;">
          <span>{{ lang === 'ar' ? 'طلب استشارة / توظيف' : 'Inquire for Consultation' }}</span>
        </ResuxLink>
      </div>
    </div>

    <!-- Procedures Tracks List -->
    <div class="procedures-container">
      <article v-for="proc in profile.procedures" :key="proc.id" class="procedure-card">
        <div class="procedure-header">
          <div>
            <h2 style="font-size: 1.35rem; font-weight: 800; color: var(--text-ink); margin: 0 0 0.25rem 0;">
              {{ proc.title }}
            </h2>
            <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0;">{{ proc.subtitle }}</p>
          </div>
          <span class="procedure-badge">{{ proc.badge }}</span>
        </div>

        <!-- Step-by-Step Flow -->
        <div class="procedure-steps">
          <div v-for="(st, sIdx) in proc.steps" :key="sIdx" class="procedure-step-item">
            <div class="step-num">{{ sIdx + 1 }}</div>
            <div class="step-content">
              <h4>{{ st.step }}</h4>
              <p>{{ st.desc }}</p>
            </div>
          </div>
        </div>

        <!-- Controlled Records & Documentation -->
        <div class="procedure-docs-box">
          <span>{{ lang === 'ar' ? 'السجلات والوثائق الإلزامية الخاضعة للمراجعة والتدقيق:' : 'Mandatory Audit Records & Controlled Documents:' }}</span>
          <ul>
            <li v-for="(doc, dIdx) in proc.documentation" :key="dIdx">{{ doc }}</li>
          </ul>
        </div>
      </article>
    </div>
  </main>
</template>
