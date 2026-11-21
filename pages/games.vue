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
  ? 'مختبر ألعاب الجودة وسلامة الغذاء التفاعلي | الحسن محمد عبد اللاه'
  : 'Interactive Food Safety & QA Games Laboratory | El Hassan Mohamed'
const pageDesc = lang.value === 'ar'
  ? 'مختبر تفاعلي يحتوي على 3 ألعاب تدريبية في سلامة الغذاء: شجرة قرارات الهاسب (HACCP Decision Tree)، ومصنف المخاطر (Hazard Sorter)، وفاحص سلسلة التبريد (Cold Chain Auditor).'
  : 'Interactive food safety simulation lab with 3 training challenges: HACCP Decision Tree Simulator, Food Hazard Sorter, and Cold Chain Inspector.'
const ogTitle = lang.value === 'ar'
  ? 'مختبر ألعاب الجودة وسلامة الغذاء (HACCP, Hazards, Cold Chain)'
  : 'Interactive Food Safety & QA Simulation Games'
const ogDesc = lang.value === 'ar'
  ? 'تحديات تفاعلية في الرقابة على الأغذية، فحص نقاط التحكم الحرجة، تصنيف الملوثات وسلسلة التبريد.'
  : 'Interactive simulations for food safety inspection, CCP determination, hazard sorting, and temperature auditing.'

useSeoMeta({
  title: pageTitle,
  description: pageDesc,
  ogTitle: ogTitle,
  ogDescription: ogDesc,
  ogImage: "https://el-hassan-resux-portfolio.vercel.app/el-hassan-portrait.jpg",
  ogType: "website",
  twitterCard: "summary_large_image",
  themeColor: "#1B4332"
})

const activeTab = ref<'haccp' | 'sorter' | 'temp'>('haccp')

function switchTab(tab: 'haccp' | 'sorter' | 'temp') {
  activeTab.value = tab
  if (typeof document !== 'undefined') {
    const panes = document.querySelectorAll('.game-pane')
    panes.forEach((p, idx) => {
      const match = (tab === 'haccp' && idx === 0) || (tab === 'sorter' && idx === 1) || (tab === 'temp' && idx === 2)
      if (match) {
        p.classList.add('is-active')
        p.removeAttribute('hidden')
        ;(p as HTMLElement).style.display = 'block'
      } else {
        p.classList.remove('is-active')
        p.setAttribute('hidden', 'true')
        ;(p as HTMLElement).style.display = 'none'
      }
    })
  }
}
</script>

<template>
  <main class="page">
    <!-- Header Hero -->
    <div style="background: var(--surface); border: 1px solid var(--border-stone); border-radius: 1.25rem; padding: 2rem; margin-bottom: 2rem; box-shadow: 0 2px 10px rgba(0,0,0,0.02);">
      <span class="eyebrow" style="margin-bottom: 0.5rem; display: inline-block;">
        {{ lang === 'ar' ? 'المختبر التفاعلي والتدريب العملي' : 'Interactive QA Simulator & Training Arena' }}
      </span>
      <h1 style="font-size: 1.85rem; font-weight: 800; color: var(--text-ink); margin: 0 0 0.5rem 0;">
        {{ lang === 'ar' ? 'مختبر ألعاب وتطبيقات الجودة وسلامة الغذاء' : 'Food Safety & QA Interactive Game Laboratory' }}
      </h1>
      <p style="font-size: 0.95rem; color: var(--text-muted); margin: 0; line-height: 1.6;">
        {{ lang === 'ar'
          ? 'محاكاة تفاعلية مبنية على معايير الكودكس أليمنتاريوس (Codex Alimentarius) والهيئة القومية لسلامة الغذاء؛ لاختبار آليات فرز المخاطر، وفحص سلسلة التبريد، وتحديد نقاط التحكم الحرجة (CCPs).'
          : 'Hands-on interactive simulations applying Codex Alimentarius and ISO 22000 methodologies for hazard analysis, critical limits verification, and cold chain auditing.'
        }}
      </p>
    </div>

    <!-- Games Arena Tabs -->
    <div class="games-arena">
      <div class="game-tab-strip" role="tablist">
        <button
          type="button"
          role="tab"
          :class="['game-tab-btn', { active: activeTab === 'haccp' }]"
          :aria-selected="activeTab === 'haccp'"
          @click="switchTab('haccp')"
        >
          <span>🌳 1. {{ lang === 'ar' ? 'شجرة قرارات الهاسب (HACCP Tree)' : 'HACCP Decision Tree' }}</span>
        </button>

        <button
          type="button"
          role="tab"
          :class="['game-tab-btn', { active: activeTab === 'sorter' }]"
          :aria-selected="activeTab === 'sorter'"
          @click="switchTab('sorter')"
        >
          <span>🎯 2. {{ lang === 'ar' ? 'تحدي فرز المخاطر (Hazard Sorter)' : 'Hazard Sorter Challenge' }}</span>
        </button>

        <button
          type="button"
          role="tab"
          :class="['game-tab-btn', { active: activeTab === 'temp' }]"
          :aria-selected="activeTab === 'temp'"
          @click="switchTab('temp')"
        >
          <span>❄️ 3. {{ lang === 'ar' ? 'فاحص سلسلة التبريد (Cold Chain)' : 'Cold Chain Auditor' }}</span>
        </button>
      </div>

      <!-- Active Game Pane 1: HACCP Decision Tree -->
      <div :class="['game-pane', { 'is-active': activeTab === 'haccp' }]">
        <HaccpDecisionTree />
      </div>

      <!-- Active Game Pane 2: Hazard Sorter -->
      <div :class="['game-pane', { 'is-active': activeTab === 'sorter' }]">
        <HazardSorterGame />
      </div>

      <!-- Active Game Pane 3: Cold Chain Inspector -->
      <div :class="['game-pane', { 'is-active': activeTab === 'temp' }]">
        <ColdChainInspector />
      </div>
    </div>
  </main>
</template>
