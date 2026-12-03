<script setup lang="ts">
import { HASSAN_DATA } from '../composables/portfolioContent'
import { normalizeLocale } from '../composables/browserHelpers'
import { buildPortfolioSeoHead } from '../composables/usePortfolioSeo'

definePageMeta({
  viewTransition: false
})

const i18n = useI18n()
const runtimeConfig = useRuntimeConfig()
const lang = computed(() => normalizeLocale(i18n.locale.value))
const profile = computed(() => HASSAN_DATA[lang.value])
const isAr = lang.value === 'ar'

const pageTitle = isAr
  ? 'دليل سلامة الغذاء والجودة والأسئلة الشائعة (NFSA, CCP, Cold Chain) | الحسن محمد عبد الله'
  : 'Food Safety & NFSA Regulatory Guide (FAQ) | El Hassan Mohamed'
const pageDesc = isAr
  ? 'دليل مرجعي موثق حول اشتراطات الهيئة القومية لسلامة الغذاء (NFSA)، والفرق بين CCP و OPRP و PRP، وإدارة مسببات الحساسية وضبط سلسلة التبريد.'
  : 'Verified food safety regulatory guide covering Egyptian NFSA compliance, CCP vs OPRP vs PRP distinctions, allergen management, and cold chain temperature control.'

const { seoMeta, head } = buildPortfolioSeoHead({
  lang: lang.value,
  routePath: '/faq',
  title: pageTitle,
  description: pageDesc,
  ogType: 'article',
  breadcrumbLabel: isAr ? 'دليل الجودة' : 'QA Guide',
  origin: String((runtimeConfig.public as Record<string, unknown>)?.canonicalOrigin || '')
})

useSeoMeta(seoMeta)
useHead(head)

const openFaqIndex = ref(0)

function toggleFaqItem(idx: number) {
  openFaqIndex.value = openFaqIndex.value === idx ? -1 : idx
}

const contactPageLink = computed(() => i18n.localePath('/contact'))
const gamesPageLink = computed(() => i18n.localePath('/games'))
</script>

<template>
  <section class="space-y-10 rx-animate-in">
    <!-- Header -->
    <div class="border-b rx-divider pb-6">
      <div class="text-xs font-bold uppercase tracking-widest text-[var(--accent)] mb-2">
        {{ lang === 'ar' ? 'المرجع العلمي والتنظيمي لسلامة الأغذية' : 'Food Safety & Regulatory QA Knowledge Base' }}
      </div>
      <h1 class="font-serif-editorial text-3xl sm:text-4xl font-bold text-[var(--ink)]">
        {{ profile.faqHeading }}
      </h1>
      <p class="text-sm text-[var(--ink-muted)] mt-2 max-w-3xl leading-relaxed">
        {{ profile.faqSubtitle }}
      </p>
    </div>

    <!-- Quick Highlights Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class="rx-card p-5 space-y-2">
        <span class="inline-block text-xs font-bold px-2.5 py-0.5 rx-badge-accent">NFSA White List</span>
        <h3 class="font-serif-editorial font-bold text-base text-[var(--ink)]">
          {{ lang === 'ar' ? 'اشتراطات سلامة الغذاء المصرية' : 'Egyptian NFSA Compliance' }}
        </h3>
        <p class="text-xs text-[var(--ink-muted)] leading-relaxed">
          {{ lang === 'ar'
            ? 'تطبيق اشتراطات القائمة البيضاء، وإدارة التتبع، وسحب المنتجات، والتفتيش الدوري.'
            : 'Fulfillment of National Food Safety Authority criteria, white list auditing, and product recall protocols.' }}
        </p>
      </div>

      <div class="rx-card p-5 space-y-2">
        <span class="inline-block text-xs font-bold px-2.5 py-0.5 rx-badge-secondary">HACCP & CCPs</span>
        <h3 class="font-serif-editorial font-bold text-base text-[var(--ink)]">
          {{ lang === 'ar' ? 'نقاط التحكم الحرجة والمخاطر' : 'CCP & Hazard Control' }}
        </h3>
        <p class="text-xs text-[var(--ink-muted)] leading-relaxed">
          {{ lang === 'ar'
            ? 'شجرة قرارات الكودكس، وتحديد الحدود الحرجة، وإجراءات الرصد المستمر والمعايرة.'
            : 'Codex decision tree application, critical limits verification, and continuous monitoring systems.' }}
        </p>
      </div>

      <div class="rx-card p-5 space-y-2">
        <span class="inline-block text-xs font-bold px-2.5 py-0.5 rx-badge-brass">ISO 22000 & CAPA</span>
        <h3 class="font-serif-editorial font-bold text-base text-[var(--ink)]">
          {{ lang === 'ar' ? 'التحسين المستمر والأسباب الجذرية' : 'Continuous Improvement & RCA' }}
        </h3>
        <p class="text-xs text-[var(--ink-muted)] leading-relaxed">
          {{ lang === 'ar'
            ? 'تحليل الأسباب الجذرية عبر منهجية 5-Whys، وإغلاق تقارير الإجراءات التصحيحية والوقائية.'
            : 'Root cause analysis via 5-Whys methodology, corrective action plans, and non-conformity tracking.' }}
        </p>
      </div>
    </div>

    <!-- Accordion FAQ Items -->
    <div class="space-y-4">
      <div class="flex items-center justify-between gap-4">
        <h2 class="text-sm font-bold uppercase tracking-wider text-[var(--accent)]">
          {{ lang === 'ar' ? 'الأسئلة التقنية والإجابات المعتمدة' : 'Technical QA Questions & Verified Answers' }}
        </h2>
        <span class="text-xs text-[var(--ink-muted)] font-mono-code">
          {{ profile.faqs.length }} {{ lang === 'ar' ? 'أسئلة موثقة' : 'Verified Entries' }}
        </span>
      </div>

      <div class="space-y-3">
        <div
          v-for="(faq, fIdx) in profile.faqs"
          :key="fIdx"
          class="rx-card-static overflow-hidden transition-colors"
        >
          <button
            :id="`faq-btn-${fIdx}`"
            type="button"
            :aria-expanded="openFaqIndex === fIdx ? 'true' : 'false'"
            :aria-controls="`faq-panel-${fIdx}`"
            class="w-full px-5 py-4 text-start flex items-center justify-between gap-4 hover:bg-[var(--surface-alt)] transition-colors cursor-pointer"
            @click="toggleFaqItem(fIdx)"
          >
            <div class="flex items-center gap-3 min-w-0">
              <span class="w-6 h-6 rounded-md rx-badge-accent text-xs font-bold flex items-center justify-center shrink-0">
                {{ fIdx + 1 }}
              </span>
              <span class="font-serif-editorial font-bold text-base sm:text-lg leading-snug text-[var(--ink)]">
                {{ faq.q }}
              </span>
            </div>
            <span
              :class="[
                'shrink-0 w-7 h-7 inline-flex items-center justify-center rounded-md text-sm font-bold transition-colors',
                openFaqIndex === fIdx ? 'rx-badge-accent' : 'rx-badge'
              ]"
              aria-hidden="true"
            >
              {{ openFaqIndex === fIdx ? '−' : '+' }}
            </span>
          </button>

          <div
            :id="`faq-panel-${fIdx}`"
            role="region"
            :aria-labelledby="`faq-btn-${fIdx}`"
            :class="[
              'px-5 pb-5 pt-1 text-sm text-[var(--ink-muted)] leading-relaxed border-t rx-divider rx-accordion-body',
              openFaqIndex === fIdx ? 'block' : 'hidden'
            ]"
          >
            <p>{{ faq.a }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Action CTA Banner -->
    <div class="rx-card-double p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5">
      <div class="space-y-1 text-center sm:text-start">
        <h3 class="font-serif-editorial font-bold text-lg text-[var(--ink)]">
          {{ lang === 'ar' ? 'هل لديك استفسار محدد حول الجودة أو سلامة الأغذية؟' : 'Have a Specific Quality or Food Safety Inquiry?' }}
        </h3>
        <p class="text-xs text-[var(--ink-muted)]">
          {{ lang === 'ar' ? 'تواصل فورياً للحصول على استشارة متخصصة أو تحديد موعد لمقابلة عمل.' : 'Reach out directly for specialized QA consultation or interview scheduling.' }}
        </p>
      </div>
      <div class="flex items-center gap-2.5 shrink-0">
        <ResuxLink :to="gamesPageLink" class="px-4 py-2 text-xs font-bold rx-btn-outline inline-block">
          {{ lang === 'ar' ? 'مختبر الألعاب' : 'QA Games Lab' }}
        </ResuxLink>
        <ResuxLink :to="contactPageLink" class="px-4 py-2 text-xs font-bold rx-btn-primary inline-block">
          {{ lang === 'ar' ? 'تواصل مباشر' : 'Contact Directly' }}
        </ResuxLink>
      </div>
    </div>
  </section>
</template>
