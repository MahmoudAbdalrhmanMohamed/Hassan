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
  ? 'بروتوكولات التفتيش ونظم سلامة الغذاء (HACCP, ISO 22000, CAPA) | الحسن محمد عبد الله'
  : 'Food Safety & QA Inspection Protocols (HACCP, ISO 22000, CAPA) | El Hassan Mohamed'
const pageDesc = isAr
  ? 'المسارات الإجرائية لتطبيق المبادئ السبعة للهاسب (HACCP)، ودورة التدقيق ISO 22000:2018 PDCA، وبرامج النظافة SSOPs، وتحليل الأسباب الجذرية RCA & CAPA.'
  : 'Step-by-step industrial QA inspection protocols covering Codex HACCP 7 Principles, ISO 22000:2018 PDCA audit cycle, SSOPs/PRPs, and RCA/CAPA workflows.'

const { seoMeta, head } = buildPortfolioSeoHead({
  lang: lang.value,
  routePath: '/procedures',
  title: pageTitle,
  description: pageDesc,
  ogType: 'article',
  breadcrumbLabel: isAr ? 'بروتوكولات التفتيش' : 'Protocols',
  origin: String((runtimeConfig.public as Record<string, unknown>)?.canonicalOrigin || '')
})

useSeoMeta(seoMeta)
useHead(head)

const activeIndex = ref(0)
const activeProcedure = computed(() => profile.value.procedures[activeIndex.value] || profile.value.procedures[0])

function selectProcedure(idx: number) {
  activeIndex.value = idx
}

const gamesPageLink = computed(() => i18n.localePath('/games'))
const contactPageLink = computed(() => i18n.localePath('/contact'))
</script>

<template>
  <section class="space-y-8 rx-animate-in">
    <!-- Header -->
    <div class="border-b rx-divider pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <div class="text-xs font-bold tracking-wider text-[var(--accent)] mb-2 uppercase">
          {{ lang === 'ar' ? 'المسارات الإجرائية الهندسية وضبط الجودة' : 'Engineering QA & Safety Protocols' }}
        </div>
        <h1 class="font-serif-editorial text-3xl sm:text-4xl font-bold text-[var(--ink)]">
          {{ profile.proceduresHeading }}
        </h1>
        <p class="text-sm text-[var(--ink-muted)] mt-2 max-w-3xl leading-relaxed">
          {{ profile.proceduresSubtitle }}
        </p>
      </div>
      <span class="px-3 py-1.5 rx-badge-accent text-xs font-bold self-start md:self-auto shrink-0">
        {{ lang === 'ar' ? '٤ مسارات رقابية معتمدة' : '4 Certified QA Protocols' }}
      </span>
    </div>

    <!-- 4 Track Selector Buttons -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3" role="tablist" :aria-label="lang === 'ar' ? 'مسارات بروتوكولات التفتيش' : 'Inspection Protocol Tracks'">
      <button
        v-for="(proc, pIdx) in profile.procedures"
        :key="proc.id"
        :id="`procedure-tab-${pIdx}`"
        type="button"
        role="tab"
        :aria-selected="activeIndex === pIdx ? 'true' : 'false'"
        :aria-controls="`procedure-panel-${pIdx}`"
        :class="activeIndex === pIdx
          ? 'p-4 text-start border-2 border-[var(--accent)] bg-[var(--accent-soft)] rounded-xl transition-all shadow-sm'
          : 'p-4 text-start border rx-divider bg-[var(--surface)] hover:border-[var(--accent)] rounded-xl transition-all'"
        @click="selectProcedure(pIdx)"
      >
        <div :class="['font-bold text-sm', activeIndex === pIdx ? 'text-[var(--accent)]' : 'text-[var(--ink)]']">
          {{ (pIdx + 1) }}. {{ proc.badge }}
        </div>
        <div class="text-xs text-[var(--ink-muted)] mt-1 line-clamp-1">
          {{ proc.title }}
        </div>
      </button>
    </div>

    <!-- Main 12-Column Detail View -->
    <div
      :id="`procedure-panel-${activeIndex}`"
      role="tabpanel"
      :aria-labelledby="`procedure-tab-${activeIndex}`"
      class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
    >
      <!-- Left Column: Step-by-Step Execution Stages -->
      <div class="lg:col-span-7 rx-card-static p-6 sm:p-7 space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b rx-divider pb-4">
          <div>
            <h2 class="font-serif-editorial text-xl font-bold text-[var(--ink)]">
              {{ activeProcedure.title }}
            </h2>
            <p class="text-xs text-[var(--ink-muted)] mt-0.5">{{ activeProcedure.subtitle }}</p>
          </div>
          <span class="text-xs px-3 py-1 rx-badge-accent font-bold">{{ activeProcedure.badge }}</span>
        </div>

        <!-- Numbered Steps -->
        <div class="space-y-3.5">
          <div
            v-for="(step, sIdx) in activeProcedure.steps"
            :key="sIdx"
            class="p-4 rounded-xl border rx-divider bg-[var(--surface-elevated)] flex items-start gap-3.5 transition-colors hover:border-[var(--accent)]"
          >
            <span class="w-7 h-7 rounded-full rx-btn-primary text-xs font-bold flex items-center justify-center shrink-0 mt-0.5" aria-hidden="true">
              {{ sIdx + 1 }}
            </span>
            <div class="space-y-1">
              <div class="text-sm font-bold text-[var(--accent)]">{{ step.step }}</div>
              <p class="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">{{ step.desc }}</p>
            </div>
          </div>
        </div>

        <!-- Mandatory Documentation Box -->
        <div class="p-4 rounded-xl bg-[var(--accent-soft)] border border-[var(--accent-border)] space-y-2 text-xs">
          <div class="font-bold text-[var(--accent)] flex items-center gap-1.5">
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
            <span>{{ lang === 'ar' ? 'السجلات والوثائق الإلزامية الخاضعة للمراجعة والتفتيش:' : 'Mandatory Audit Records & Controlled Documents:' }}</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            <div
              v-for="(doc, dIdx) in activeProcedure.documentation"
              :key="dIdx"
              class="px-2.5 py-1.5 rounded-lg bg-[var(--surface)] border rx-divider font-semibold text-[var(--ink)] flex items-center gap-1.5"
            >
              <span class="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0"></span>
              <span>{{ doc }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column: Interactive QA Simulation & Direct Inquiry -->
      <div class="lg:col-span-5 space-y-5">
        <div class="rx-card-double p-6 space-y-4">
          <div class="space-y-2 border-b rx-divider pb-4">
            <span class="inline-block text-[11px] px-2.5 py-0.5 rx-badge-brass font-bold">
              {{ lang === 'ar' ? 'التطبيق العملي الفوري' : 'Interactive Simulation' }}
            </span>
            <h3 class="font-serif-editorial font-bold text-lg text-[var(--ink)]">
              {{ lang === 'ar' ? 'اختبر بروتوكول الهاسب في مختبر الألعاب' : 'Test HACCP in the QA Simulator' }}
            </h3>
            <p class="text-xs text-[var(--ink-muted)] leading-relaxed">
              {{ lang === 'ar'
                ? 'جرب محاكي شجرة قرارات الهاسب لتطبيق الخطوات الأربع وتحديد نقاط التحكم الحرجة (CCPs) على سيناريوهات غذائية واقعية.'
                : 'Experience the interactive Codex Alimentarius HACCP Decision Tree to determine Critical Control Points (CCPs) in real-world scenarios.' }}
            </p>
          </div>

          <div class="space-y-2.5">
            <ResuxLink
              :to="gamesPageLink"
              class="w-full text-center px-4 py-2.5 text-xs font-bold rx-btn-primary block"
            >
              {{ lang === 'ar' ? 'فتح محاكي شجرة قرارات الهاسب (HACCP)' : 'Open HACCP Decision Tree Simulator' }}
            </ResuxLink>

            <ResuxLink
              :to="contactPageLink"
              class="w-full text-center px-4 py-2.5 text-xs font-bold rx-btn-outline block"
            >
              {{ lang === 'ar' ? 'طلب استشارة أو مقابلة توظيف' : 'Schedule QA Consultation / Interview' }}
            </ResuxLink>
          </div>
        </div>

        <div class="rx-card p-5 space-y-3">
          <h4 class="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
            {{ lang === 'ar' ? 'المعايير المرجعية والامتثال' : 'Regulatory Compliance Standards' }}
          </h4>
          <div class="space-y-2 text-xs text-[var(--ink-muted)]">
            <div class="flex items-center justify-between border-b rx-divider pb-1.5">
              <span>Codex Alimentarius (CXC 1-1969)</span>
              <span class="font-bold text-[var(--ink)]">HACCP & GHP</span>
            </div>
            <div class="flex items-center justify-between border-b rx-divider pb-1.5">
              <span>ISO 22000:2018</span>
              <span class="font-bold text-[var(--ink)]">FSMS</span>
            </div>
            <div class="flex items-center justify-between border-b rx-divider pb-1.5">
              <span>الهيئة القومية لسلامة الغذاء (NFSA)</span>
              <span class="font-bold text-[var(--ink)]">White List</span>
            </div>
            <div class="flex items-center justify-between">
              <span>ISO 14001 & ISO 50001</span>
              <span class="font-bold text-[var(--ink)]">EMS & EnMS</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
