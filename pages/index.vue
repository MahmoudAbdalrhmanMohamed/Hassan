<script setup lang="ts">
import { HASSAN_DATA } from '../composables/portfolioContent'
import { copyTextToClipboard, normalizeLocale } from '../composables/browserHelpers'
import { buildPortfolioSeoHead } from '../composables/usePortfolioSeo'

definePageMeta({
  layout: "default",
  viewTransition: false
})

const i18n = useI18n()
const runtimeConfig = useRuntimeConfig()
const lang = computed(() => normalizeLocale(i18n.locale.value))
const profile = computed(() => HASSAN_DATA[lang.value])
const isAr = lang.value === 'ar'

const pageTitle = isAr
  ? 'الحسن محمد عبد الله عبد الغني | أخصائي توكيد وجودة الأغذية وسلامة الغذاء (ISO 22000, HACCP, GMP)'
  : 'El Hassan Mohamed Abd Alla | Food Safety & QA/QC Specialist (ISO 22000, HACCP, GMP)'
const pageDesc = isAr
  ? 'الملف المهني الرسمي والسيرة الذاتية للحسن محمد عبد الله عبد الغني — بكالوريوس العلوم الزراعية جامعة عين شمس (2024)، أخصائي توكيد وجودة الأغذية وسلامة الغذاء (ISO 22000:2018، ISO 50001، ISO 14001، HACCP، PRPs، GMP، GHP) بالجيزة والقاهرة الكبرى.'
  : 'Official portfolio and ATS CV of El Hassan Mohamed Abd Alla Abd ElGhani — B.Sc. in Agriculture (Ain Shams University, 2024), Food Safety & QA/QC Specialist certified in ISO 22000:2018, ISO 50001, ISO 14001, HACCP, PRPs, GMP & GHP in Giza, Egypt.'
const ogTitle = isAr
  ? 'الحسن محمد عبد الله عبد الغني — أخصائي جودة وسلامة الأغذية'
  : 'El Hassan Mohamed Abd Alla — Food Safety & QA/QC Specialist'
const ogDesc = isAr
  ? 'خريج زراعة عين شمس (2024) وأخصائي توكيد ومراقبة جودة الأغذية وسلامة الغذاء في نظم ISO 22000:2018 و HACCP و PRPs و GMP و GHP مع سيرة ذاتية قياسية ATS جاهزة للتحميل.'
  : 'Ain Shams University Agriculture graduate (2024) specializing in ISO 22000:2018, ISO 50001, ISO 14001, HACCP, PRPs, GMP & GHP, with interactive QA simulations and ATS-compliant PDF/DOCX CVs.'

const { seoMeta, head } = buildPortfolioSeoHead({
  lang: lang.value,
  routePath: '/',
  title: pageTitle,
  description: pageDesc,
  ogTitle,
  ogDescription: ogDesc,
  ogType: 'profile',
  origin: String((runtimeConfig.public as Record<string, unknown>)?.canonicalOrigin || ''),
  extraLinks: [
    { rel: 'preload', as: 'image', href: '/el-hassan-portrait.webp', type: 'image/webp', fetchpriority: 'high' }
  ]
})

useSeoMeta(seoMeta)
useHead(head)

const activeFilter = ref<'all' | 'iso' | 'program'>('all')

const filteredStandards = computed(() => {
  if (activeFilter.value === 'all') return profile.value.standards
  return profile.value.standards.filter(item => item.category === activeFilter.value)
})

const cvPdfLink = computed(() => lang.value === 'ar' ? '/El_Hassan_Mohamed_Arabic_CV.pdf' : '/El_Hassan_Mohamed_CV.pdf')
const cvDocxLink = computed(() => lang.value === 'ar' ? '/El_Hassan_Mohamed_Arabic_CV.docx' : '/El_Hassan_Mohamed_CV.docx')
const cvPageLink = computed(() => i18n.localePath('/cv'))
const proceduresPageLink = computed(() => i18n.localePath('/procedures'))
const gamesPageLink = computed(() => i18n.localePath('/games'))
const contactPageLink = computed(() => i18n.localePath('/contact'))

function copyDossierSummary() {
  const summary = `${profile.value.name}\n${profile.value.role}\n${profile.value.degreeBadge}\nPhone: +20 114 312 5143\nEmail: hm6574062@gmail.com\nLinkedIn: https://www.linkedin.com/in/alhassan-mohamed-184a8a286/`
  copyTextToClipboard(summary, lang.value === 'ar' ? 'تم نسخ ملخص السيرة الذاتية' : 'Copied summary to clipboard')
}
</script>

<template>
  <div class="space-y-12">
    <!-- Editorial Quality Assurance Specialist Hero with Official Portrait -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border-b rx-divider pb-10">
      <!-- Left Column: Editorial Info & Direct Action Links -->
      <div class="lg:col-span-7 flex flex-col justify-between space-y-6">
        <div class="space-y-5">
          <div class="flex flex-wrap items-center gap-2">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold rx-badge-accent">
              <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
              <span>{{ profile.topBadge }}</span>
            </span>
            <span class="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold rx-badge-secondary">
              <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
              <span>{{ lang === 'ar' ? 'جاهز للعمل الميداني والإنتاجي' : 'Available for Field & QA Roles' }}</span>
            </span>
          </div>

          <h1 class="font-serif-editorial text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[var(--ink)] leading-snug">
            {{ profile.name }}
          </h1>

          <div class="text-xs sm:text-sm font-bold text-[var(--accent)] tracking-wide">
            {{ profile.heroSubtitle }}
          </div>

          <p class="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed">
            {{ profile.heroLede }}
          </p>
        </div>

        <!-- 3 Quick Stat Highlight Cards -->
        <div class="grid grid-cols-3 gap-3 pt-1">
          <div class="rx-card p-3.5 flex items-center gap-3">
            <div class="w-9 h-9 rounded-lg rx-badge-accent flex items-center justify-center shrink-0">
              <svg class="w-4 h-4 text-[var(--accent)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
            </div>
            <div>
              <div class="font-bold text-xs sm:text-sm leading-none font-mono-code text-[var(--ink)]">ISO 22000</div>
              <div class="text-[11px] text-[var(--ink-muted)] mt-1 truncate">{{ lang === 'ar' ? 'سلامة الغذاء' : 'FSMS 2018' }}</div>
            </div>
          </div>
          <div class="rx-card p-3.5 flex items-center gap-3">
            <div class="w-9 h-9 rounded-lg rx-badge-secondary flex items-center justify-center shrink-0">
              <svg class="w-4 h-4 text-[var(--accent)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
            </div>
            <div>
              <div class="font-bold text-xs sm:text-sm leading-none font-mono-code text-[var(--ink)]">HACCP & GMP</div>
              <div class="text-[11px] text-[var(--ink-muted)] mt-1 truncate">{{ lang === 'ar' ? 'تحليل المخاطر' : 'Hazard Control' }}</div>
            </div>
          </div>
          <div class="rx-card p-3.5 flex items-center gap-3">
            <div class="w-9 h-9 rounded-lg rx-badge-brass flex items-center justify-center shrink-0">
              <svg class="w-4 h-4 text-[var(--accent)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
            </div>
            <div>
              <div class="font-bold text-xs sm:text-sm leading-none ltr-num font-mono-code text-[var(--ink)]">100% ATS</div>
              <div class="text-[11px] text-[var(--ink-muted)] mt-1 truncate">{{ lang === 'ar' ? 'سيرة معتمدة' : 'ATS Verified' }}</div>
            </div>
          </div>
        </div>

        <!-- Hero Action CTAs -->
        <div class="flex flex-wrap items-center gap-3 pt-2">
          <ResuxLink :to="proceduresPageLink" class="px-5 py-2.5 text-sm font-bold rx-btn-primary inline-flex items-center gap-2">
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
            <span>{{ lang === 'ar' ? 'بروتوكولات التفتيش' : 'Inspection Protocols' }}</span>
          </ResuxLink>
          <ResuxLink :to="gamesPageLink" class="px-4 py-2.5 text-sm font-bold rx-btn-outline inline-flex items-center gap-2">
            <svg class="w-4 h-4 text-[var(--accent)] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 12h4m-2-2v4m7-2h.01m3 0h.01"/></svg>
            <span>{{ lang === 'ar' ? 'مختبر ألعاب الجودة (3)' : 'QA Lab Games (3)' }}</span>
          </ResuxLink>
          <ResuxLink :to="cvPageLink" class="px-4 py-2.5 text-sm font-bold rx-btn-outline inline-flex items-center gap-2">
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
            <span>{{ lang === 'ar' ? 'السيرة الذاتية (ATS)' : 'ATS Resume' }}</span>
          </ResuxLink>
          <ResuxLink :to="contactPageLink" class="px-4 py-2.5 text-sm font-bold rx-btn-outline inline-flex items-center gap-2">
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            <span>{{ profile.btnContact }}</span>
          </ResuxLink>
        </div>
      </div>

      <!-- Right Column: Official Quality Specialist Dossier Card -->
      <div class="lg:col-span-5 rx-card-double p-5 sm:p-6 flex flex-col justify-between space-y-5">
        <div class="flex flex-col sm:flex-row items-center gap-4 border-b rx-divider pb-4">
          <div class="w-28 h-32 sm:w-32 sm:h-36 rounded-xl overflow-hidden border-2 border-[var(--accent)] shadow-md shrink-0 bg-[var(--surface-alt)]">
            <img
              src="/el-hassan-portrait.webp"
              :alt="profile.name"
              width="128"
              height="146"
              fetchpriority="high"
              decoding="async"
              class="w-full h-full object-cover object-top"
            />
          </div>
          <div class="text-center sm:text-start space-y-1.5 min-w-0">
            <span class="inline-block text-[11px] px-2.5 py-0.5 rx-badge-brass font-bold">
              {{ profile.degreeBadge }}
            </span>
            <h2 class="font-serif-editorial font-bold text-xl text-[var(--ink)] leading-snug">
              {{ profile.name }}
            </h2>
            <p class="text-xs font-semibold text-[var(--accent)] leading-relaxed">
              {{ profile.role }}
            </p>
            <p class="text-xs text-[var(--ink-muted)] font-mono-code ltr-num">
              +20 114 312 5143 • hm6574062@gmail.com
            </p>
          </div>
        </div>

        <div class="space-y-2.5 text-xs sm:text-sm">
          <div class="flex items-baseline justify-between gap-2 border-b rx-divider pb-2">
            <span class="text-xs text-[var(--ink-muted)]">{{ lang === 'ar' ? 'الشهادة الأكاديمية' : 'Academic Degree' }}</span>
            <span class="text-xs font-bold text-end">{{ lang === 'ar' ? 'بكالوريوس زراعة عين شمس (2024)' : 'B.Sc. Agriculture, Ain Shams (2024)' }}</span>
          </div>
          <div class="flex items-baseline justify-between gap-2 border-b rx-divider pb-2">
            <span class="text-xs text-[var(--ink-muted)]">{{ lang === 'ar' ? 'نظم المعايير' : 'Standard Systems' }}</span>
            <span class="text-xs font-bold text-end font-mono-code">ISO 22000, 50001, 14001, HACCP</span>
          </div>
          <div class="flex items-baseline justify-between gap-2 border-b rx-divider pb-2">
            <span class="text-xs text-[var(--ink-muted)]">{{ lang === 'ar' ? 'نطاق العمل' : 'Location' }}</span>
            <span class="text-xs font-bold text-end">{{ lang === 'ar' ? 'الجيزة والقاهرة الكبرى' : 'Giza & Greater Cairo' }}</span>
          </div>
          <div class="flex items-baseline justify-between gap-2">
            <span class="text-xs text-[var(--ink-muted)]">{{ lang === 'ar' ? 'حالة التفرغ' : 'Availability' }}</span>
            <span class="text-xs font-bold text-end text-emerald-600 dark:text-emerald-400">{{ lang === 'ar' ? 'جاهز للعمل الفوري' : 'Immediately Available' }}</span>
          </div>
        </div>

        <div class="pt-3 border-t rx-divider grid grid-cols-1 sm:grid-cols-2 gap-2">
          <a :href="cvPdfLink" download class="w-full py-2.5 px-3 text-xs rx-btn-primary text-center font-bold block">
            {{ lang === 'ar' ? 'تحميل السيرة الذاتية (PDF)' : 'Download Resume (PDF)' }}
          </a>
          <button type="button" class="w-full py-2.5 px-3 text-xs rx-btn-outline text-center font-bold" @click="copyDossierSummary">
            {{ lang === 'ar' ? 'نسخ ملخص المؤهلات' : 'Copy Credentials' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Key Metrics 4-Card Strip -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div v-for="(metric, idx) in profile.metrics" :key="idx" class="rx-card p-5 text-center flex flex-col justify-center items-center space-y-1">
        <div class="text-2xl sm:text-3xl font-bold font-mono-code text-[var(--accent)] ltr-num">{{ metric.num }}</div>
        <div class="text-xs sm:text-sm font-bold text-[var(--ink)]">{{ metric.label }}</div>
        <p class="text-[11px] text-[var(--ink-muted)]">{{ metric.sub }}</p>
      </div>
    </div>

    <!-- Interactive Standards Matrix Section -->
    <div class="rx-card p-6 sm:p-8 space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b rx-divider pb-4">
        <div>
          <h2 class="text-xl font-bold font-serif-editorial text-[var(--ink)]">{{ profile.standardsHeading }}</h2>
          <p class="text-xs sm:text-sm text-[var(--ink-muted)] mt-1">{{ profile.standardsSubtitle }}</p>
        </div>
        <div class="flex items-center gap-1.5 flex-wrap" role="group" :aria-label="lang === 'ar' ? 'تصفية معايير الجودة' : 'Quality Standards Filter'">
          <button
            type="button"
            :aria-pressed="activeFilter === 'all' ? 'true' : 'false'"
            :class="activeFilter === 'all' ? 'px-3 py-1.5 text-xs font-bold rx-btn-primary' : 'px-3 py-1.5 text-xs font-semibold rx-btn-outline'"
            @click="activeFilter = 'all'"
          >
            {{ profile.standardsFilterAll }}
          </button>
          <button
            type="button"
            :aria-pressed="activeFilter === 'iso' ? 'true' : 'false'"
            :class="activeFilter === 'iso' ? 'px-3 py-1.5 text-xs font-bold rx-btn-primary' : 'px-3 py-1.5 text-xs font-semibold rx-btn-outline'"
            @click="activeFilter = 'iso'"
          >
            {{ profile.standardsFilterIso }}
          </button>
          <button
            type="button"
            :aria-pressed="activeFilter === 'program' ? 'true' : 'false'"
            :class="activeFilter === 'program' ? 'px-3 py-1.5 text-xs font-bold rx-btn-primary' : 'px-3 py-1.5 text-xs font-semibold rx-btn-outline'"
            @click="activeFilter = 'program'"
          >
            {{ profile.standardsFilterProgram }}
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <article v-for="std in filteredStandards" :key="std.code" class="rx-card p-4 space-y-2 hover:border-[var(--accent)] transition-colors">
          <span class="inline-block px-2.5 py-0.5 text-xs font-bold font-mono-code rx-badge-accent">{{ std.code }}</span>
          <h3 class="text-sm font-bold text-[var(--ink)]">{{ std.title }}</h3>
          <p class="text-xs text-[var(--ink-muted)] leading-relaxed">{{ std.desc }}</p>
        </article>
      </div>
    </div>

    <!-- Experience & Projects Section Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Professional Experience Timeline -->
      <div class="rx-card p-6 space-y-6">
        <h2 class="text-xl font-bold font-serif-editorial text-[var(--ink)] border-b rx-divider pb-3">
          {{ profile.experienceHeading }}
        </h2>

        <div class="space-y-6">
          <div v-for="(item, idx) in profile.experienceItems" :key="idx" class="border-s-2 border-s-[var(--accent)] ps-4 space-y-1.5">
            <h3 class="text-sm font-bold text-[var(--ink)]">{{ item.role }}</h3>
            <p class="text-xs font-semibold text-[var(--accent)]">{{ item.org }} • <span class="font-mono-code ltr-num">{{ item.period }}</span></p>
            <ul class="text-xs text-[var(--ink-muted)] space-y-1 list-disc list-inside pt-1">
              <li v-for="(b, bIdx) in item.bullets" :key="bIdx" class="leading-relaxed">{{ b }}</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Academic & Practical Projects -->
      <div class="rx-card p-6 space-y-6">
        <h2 class="text-xl font-bold font-serif-editorial text-[var(--ink)] border-b rx-divider pb-3">
          {{ profile.projectsHeading }}
        </h2>

        <div class="space-y-6">
          <div v-for="(proj, pIdx) in profile.projectsItems" :key="pIdx" class="space-y-1.5">
            <h3 class="text-sm font-bold text-[var(--ink)]">{{ proj.title }}</h3>
            <p class="text-xs font-semibold text-[var(--brass)]">{{ proj.subtitle }}</p>
            <ul class="text-xs text-[var(--ink-muted)] space-y-1 list-disc list-inside pt-1">
              <li v-for="(b, bIdx) in proj.bullets" :key="bIdx" class="leading-relaxed">{{ b }}</li>
            </ul>
          </div>
        </div>

        <div class="pt-4 border-t rx-divider space-y-3">
          <h3 class="text-sm font-bold text-[var(--ink)]">{{ profile.certificationsHeading }}</h3>
          <div class="space-y-2">
            <div v-for="(cert, cIdx) in profile.certificationsItems" :key="cIdx" class="rx-badge p-2.5 text-xs font-semibold">
              ✓ {{ cert }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Technical & Computer Skills Grid -->
    <div class="rx-card p-6 space-y-6">
      <h2 class="text-xl font-bold font-serif-editorial text-[var(--ink)] border-b rx-divider pb-3">
        {{ lang === 'ar' ? 'الجدارات الفنية ومؤشرات الكفاءة الحاسوبية واللغات' : 'Core Technical Skills, Computer Proficiency & Languages' }}
      </h2>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="space-y-3">
          <h3 class="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
            {{ profile.techCompetenciesHeading }}
          </h3>
          <div class="flex flex-wrap gap-2">
            <span v-for="(skill, sIdx) in profile.techCompetenciesItems" :key="sIdx" class="rx-badge px-3 py-1.5 text-xs font-semibold">
              • {{ skill }}
            </span>
          </div>
        </div>

        <div class="space-y-4">
          <div class="space-y-3">
            <h3 class="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
              {{ profile.compSkillsHeading }}
            </h3>
            <div class="flex flex-wrap gap-2">
              <span v-for="(skill, cIdx) in profile.compSkillsItems" :key="cIdx" class="rx-badge px-3 py-1.5 text-xs font-semibold">
                • {{ skill }}
              </span>
            </div>
          </div>

          <div class="space-y-3 pt-2">
            <h3 class="text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
              {{ profile.languagesHeading }}
            </h3>
            <div class="flex flex-wrap gap-2">
              <span v-for="(langItem, lIdx) in profile.languagesItems" :key="lIdx" class="rx-badge px-3 py-1.5 text-xs font-semibold">
                • {{ langItem }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick Link Banner to Procedures and Games -->
    <div class="rx-card-double p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
      <div class="space-y-1">
        <h3 class="text-lg font-bold font-serif-editorial text-[var(--ink)]">
          {{ lang === 'ar' ? 'استكشف البروتوكولات الفنية والمختبر التفاعلي' : 'Explore Technical Protocols & Interactive QA Lab' }}
        </h3>
        <p class="text-xs sm:text-sm text-[var(--ink-muted)]">
          {{ lang === 'ar' ? 'محاكاة شجرة قرارات الهاسب، وفاحص سلسلة التبريد، ودليل الامتثال لسلامة الغذاء.' : 'Simulate HACCP decision trees, audit cold chain safety, and review QA compliance guidelines.' }}
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-3 shrink-0">
        <ResuxLink :to="proceduresPageLink" class="px-5 py-2.5 text-xs font-bold rx-btn-primary">
          <span>{{ lang === 'ar' ? 'بروتوكولات التفتيش' : 'View Protocols' }}</span>
        </ResuxLink>
        <ResuxLink :to="gamesPageLink" class="px-4 py-2.5 text-xs font-bold rx-btn-outline">
          <span>{{ lang === 'ar' ? 'مختبر الألعاب (3)' : 'Interactive Games (3)' }}</span>
        </ResuxLink>
      </div>
    </div>
  </div>
</template>
