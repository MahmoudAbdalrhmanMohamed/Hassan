<script setup lang="ts">
import { HASSAN_DATA } from '../composables/portfolioContent'
import { normalizeLocale } from '../composables/browserHelpers'

definePageMeta({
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
  <section class="space-y-8 rx-animate-in">
    <!-- Header -->
    <div class="border-b rx-divider pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
      <div>
        <div class="text-xs font-bold uppercase tracking-widest text-[var(--accent)] mb-2">
          {{ lang === 'ar' ? 'المختبر التفاعلي والتدريب العملي' : 'Interactive QA Simulator & Training Arena' }}
        </div>
        <h1 class="font-serif-editorial text-3xl sm:text-4xl font-bold text-[var(--ink)]">
          {{ lang === 'ar' ? 'مختبر ألعاب وتطبيقات الجودة وسلامة الغذاء' : 'Food Safety & QA Interactive Game Laboratory' }}
        </h1>
        <p class="text-sm text-[var(--ink-muted)] mt-2 max-w-3xl leading-relaxed">
          {{ lang === 'ar'
            ? 'محاكاة تفاعلية مبنية على معايير الكودكس أليمنتاريوس (Codex Alimentarius) والهيئة القومية لسلامة الغذاء؛ لاختبار آليات فرز المخاطر، وفحص سلسلة التبريد، وتحديد نقاط التحكم الحرجة (CCPs).'
            : 'Hands-on interactive simulations applying Codex Alimentarius and ISO 22000 methodologies for hazard analysis, critical limits verification, and cold chain auditing.'
          }}
        </p>
      </div>
      <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rx-badge-accent text-xs font-bold self-start md:self-auto shrink-0">
        <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        <span>{{ lang === 'ar' ? '٣ ألعاب محاكاة تفاعلية' : '3 Live Simulation Labs' }}</span>
      </span>
    </div>

    <!-- Games Arena Tabs -->
    <div class="space-y-6">
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-3" role="tablist">
        <button
          type="button"
          role="tab"
          :class="activeTab === 'haccp'
            ? 'p-4 text-start border-2 border-[var(--accent)] bg-[var(--accent-soft)] rounded-xl transition-all shadow-sm flex items-center justify-between cursor-pointer'
            : 'p-4 text-start border rx-divider bg-[var(--surface)] hover:border-[var(--accent)] rounded-xl transition-all flex items-center justify-between cursor-pointer'"
          :aria-selected="activeTab === 'haccp'"
          @click="switchTab('haccp')"
        >
          <div>
            <div class="font-bold text-sm" :class="activeTab === 'haccp' ? 'text-[var(--accent)]' : 'text-[var(--ink)]'">
              🌳 1. {{ lang === 'ar' ? 'شجرة قرارات الهاسب' : 'HACCP Decision Tree' }}
            </div>
            <div class="text-xs text-[var(--ink-muted)] mt-0.5">Codex Alimentarius CCPs</div>
          </div>
          <span v-if="activeTab === 'haccp'" class="w-2 h-2 rounded-full bg-[var(--accent)]"></span>
        </button>

        <button
          type="button"
          role="tab"
          :class="activeTab === 'sorter'
            ? 'p-4 text-start border-2 border-[var(--accent)] bg-[var(--accent-soft)] rounded-xl transition-all shadow-sm flex items-center justify-between cursor-pointer'
            : 'p-4 text-start border rx-divider bg-[var(--surface)] hover:border-[var(--accent)] rounded-xl transition-all flex items-center justify-between cursor-pointer'"
          :aria-selected="activeTab === 'sorter'"
          @click="switchTab('sorter')"
        >
          <div>
            <div class="font-bold text-sm" :class="activeTab === 'sorter' ? 'text-[var(--accent)]' : 'text-[var(--ink)]'">
              🎯 2. {{ lang === 'ar' ? 'تحدي فرز المخاطر' : 'Hazard Sorter Challenge' }}
            </div>
            <div class="text-xs text-[var(--ink-muted)] mt-0.5">Biological / Chemical / Physical</div>
          </div>
          <span v-if="activeTab === 'sorter'" class="w-2 h-2 rounded-full bg-[var(--accent)]"></span>
        </button>

        <button
          type="button"
          role="tab"
          :class="activeTab === 'temp'
            ? 'p-4 text-start border-2 border-[var(--accent)] bg-[var(--accent-soft)] rounded-xl transition-all shadow-sm flex items-center justify-between cursor-pointer'
            : 'p-4 text-start border rx-divider bg-[var(--surface)] hover:border-[var(--accent)] rounded-xl transition-all flex items-center justify-between cursor-pointer'"
          :aria-selected="activeTab === 'temp'"
          @click="switchTab('temp')"
        >
          <div>
            <div class="font-bold text-sm" :class="activeTab === 'temp' ? 'text-[var(--accent)]' : 'text-[var(--ink)]'">
              ❄️ 3. {{ lang === 'ar' ? 'فاحص سلسلة التبريد' : 'Cold Chain Auditor' }}
            </div>
            <div class="text-xs text-[var(--ink-muted)] mt-0.5">Danger Zone & Critical Limits</div>
          </div>
          <span v-if="activeTab === 'temp'" class="w-2 h-2 rounded-full bg-[var(--accent)]"></span>
        </button>
      </div>

      <!-- Game Stage Box -->
      <div class="rx-card-double p-5 sm:p-8">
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
    </div>
  </section>
</template>
