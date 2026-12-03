<script setup lang="ts">
import { HASSAN_DATA } from '../composables/portfolioContent'
import { normalizeLocale, printDocument } from '../composables/browserHelpers'
import { buildPortfolioSeoHead } from '../composables/usePortfolioSeo'

definePageMeta({
  viewTransition: false
})

const i18n = useI18n()
const runtimeConfig = useRuntimeConfig()
const lang = computed(() => normalizeLocale(i18n.locale.value))
const cv = computed(() => HASSAN_DATA[lang.value].cv)
const isAr = lang.value === 'ar'

const pageTitle = isAr
  ? 'السيرة الذاتية القياسية (ATS CV) | الحسن محمد عبد الله عبد الغني'
  : 'Official ATS Resume (PDF & DOCX) | El Hassan Mohamed Abd Alla'
const pageDesc = isAr
  ? 'معاينة وتحميل السيرة الذاتية القياسية ATS باللغتين العربية والإنجليزية بصيغتي PDF و Word (.DOCX) لأخصائي جودة وسلامة الغذاء الحسن محمد عبد الله عبد الغني.'
  : 'Preview and download the ATS-compliant single-column resume (PDF & Word) of Food Safety & QA/QC Specialist El Hassan Mohamed Abd Alla Abd ElGhani.'

const { seoMeta, head } = buildPortfolioSeoHead({
  lang: lang.value,
  routePath: '/cv',
  title: pageTitle,
  description: pageDesc,
  ogType: 'profile',
  breadcrumbLabel: isAr ? 'السيرة الذاتية' : 'ATS Resume',
  origin: String((runtimeConfig.public as Record<string, unknown>)?.canonicalOrigin || '')
})

useSeoMeta(seoMeta)
useHead(head)

const cvPdfLink = computed(() => lang.value === 'ar' ? '/El_Hassan_Mohamed_Arabic_CV.pdf' : '/El_Hassan_Mohamed_CV.pdf')
const cvDocxLink = computed(() => lang.value === 'ar' ? '/El_Hassan_Mohamed_Arabic_CV.docx' : '/El_Hassan_Mohamed_CV.docx')

function onPrint() {
  printDocument()
}
</script>

<template>
  <section class="space-y-8 rx-animate-in">
    <!-- Top Action Bar -->
    <div class="no-print rx-card-static p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <span class="inline-block text-xs font-bold px-2.5 py-0.5 rx-badge-accent mb-2">
          {{ cv.previewEyebrow }}
        </span>
        <h1 class="font-serif-editorial text-2xl sm:text-3xl font-bold text-[var(--ink)]">
          {{ cv.previewTitle }}
        </h1>
        <p class="text-xs sm:text-sm text-[var(--ink-muted)] mt-1 max-w-2xl leading-relaxed">
          {{ cv.previewDesc }}
        </p>
      </div>

      <div class="flex flex-wrap gap-2.5 items-center shrink-0">
        <a :href="cvPdfLink" download class="px-4 py-2 text-xs font-bold rx-btn-primary inline-flex items-center gap-1.5 shadow-sm">
          <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 16v-8m0 8l-3-3m3 3l3-3M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1"/></svg>
          <span>{{ cv.downloadPdf }}</span>
        </a>
        <a :href="cvDocxLink" download class="px-3.5 py-2 text-xs font-semibold rx-btn-outline inline-flex items-center gap-1.5">
          <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
          <span>{{ cv.downloadDocx }}</span>
        </a>
        <button type="button" class="px-3.5 py-2 text-xs font-semibold rx-btn-outline inline-flex items-center gap-1.5 cursor-pointer" @click="onPrint">
          <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>
          <span>{{ cv.printLabel }}</span>
        </button>
      </div>
    </div>

    <!-- White Paper Sheet Replica (Bordered Single-Column Calibri ATS) -->
    <div class="rx-card-double p-3 sm:p-6 overflow-x-auto bg-white dark:bg-[#111827]">
      <div class="cv-paper-container max-w-4xl mx-auto bg-white text-black p-4 sm:p-8 rounded-lg shadow-sm border border-slate-200">
        <table class="cv-paper-table w-full border-collapse">
          <tbody>
            <!-- 1. Contact Information -->
            <tr>
              <td class="p-4 border border-black">
                <div class="text-xl font-bold text-black">{{ cv.name }}</div>
                <div class="text-base font-bold text-black mt-1" dir="ltr">{{ cv.locationAndPhone }}</div>
                <div class="mt-1 flex flex-wrap gap-3 items-center text-sm" dir="ltr">
                  <a :href="`mailto:${cv.email}`" class="text-[#1B4332] underline font-semibold">{{ cv.email }}</a>
                  <span class="text-gray-400">|</span>
                  <a :href="cv.linkedinUrl" target="_blank" rel="noopener noreferrer" class="text-[#1B4332] underline font-semibold">{{ cv.linkedin }}</a>
                </div>
              </td>
            </tr>

            <!-- 2. Summary -->
            <tr>
              <td class="p-4 border border-black">
                <div class="cv-heading font-bold text-base border-b border-black pb-1 mb-2">{{ cv.summaryHeading }}</div>
                <p class="text-sm leading-relaxed text-black m-0">
                  {{ cv.summaryText }}
                </p>
              </td>
            </tr>

            <!-- 3. Education -->
            <tr>
              <td class="p-4 border border-black">
                <div class="cv-heading font-bold text-base border-b border-black pb-1 mb-2">{{ cv.educationHeading }}</div>
                <div class="text-sm leading-relaxed space-y-1">
                  <p class="m-0"><strong>{{ cv.educationDegreeLabel }}</strong> {{ cv.educationDegree }}</p>
                  <p class="m-0"><strong>{{ cv.educationUniversityLabel }}</strong> {{ cv.educationUniversity }}</p>
                  <p class="m-0"><strong>{{ cv.educationGraduationLabel }}</strong> {{ cv.educationGraduation }}</p>
                </div>
              </td>
            </tr>

            <!-- 4. Work Experience -->
            <tr>
              <td class="p-4 border border-black">
                <div class="cv-heading font-bold text-base border-b border-black pb-1 mb-2">{{ cv.experienceHeading }}</div>
                <div class="space-y-4">
                  <div v-for="(item, idx) in cv.experienceItems" :key="idx" class="space-y-1 text-sm">
                    <p class="m-0 font-bold"><strong>{{ item.titleLabel }}</strong> {{ item.title }}</p>
                    <p class="m-0"><strong>{{ item.orgLabel }}</strong> {{ item.org }}</p>
                    <p v-if="item.duration" class="m-0"><strong>{{ item.durationLabel }}</strong> {{ item.duration }}</p>
                    <div class="pt-1">
                      <p class="m-0 font-semibold">{{ item.respLabel }}</p>
                      <ul class="list-disc ps-5 mt-1 space-y-1">
                        <li v-for="(bullet, bIdx) in item.bullets" :key="bIdx">{{ bullet }}</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </td>
            </tr>

            <!-- 5. Projects -->
            <tr>
              <td class="p-4 border border-black">
                <div class="cv-heading font-bold text-base border-b border-black pb-1 mb-2">{{ cv.projectsHeading }}</div>
                <div class="space-y-4">
                  <div v-for="(proj, pIdx) in cv.projectsItems" :key="pIdx" class="space-y-1 text-sm">
                    <p class="m-0 font-bold">{{ proj.title }}</p>
                    <p class="m-0 text-gray-700">{{ proj.subtitle }}</p>
                    <ul class="list-disc ps-5 mt-1 space-y-1">
                      <li v-for="(pb, pbIdx) in proj.bullets" :key="pbIdx">{{ pb }}</li>
                    </ul>
                  </div>
                </div>
              </td>
            </tr>

            <!-- 6. Certifications -->
            <tr>
              <td class="p-4 border border-black">
                <div class="cv-heading font-bold text-base border-b border-black pb-1 mb-2">{{ cv.certificationsHeading }}</div>
                <ul class="list-disc ps-5 mt-1 space-y-1 text-sm">
                  <li v-for="(cert, cIdx) in cv.certificationsItems" :key="cIdx">{{ cert }}</li>
                </ul>
              </td>
            </tr>

            <!-- 7. Technical Competencies -->
            <tr>
              <td class="p-4 border border-black">
                <div class="cv-heading font-bold text-base border-b border-black pb-1 mb-2">{{ cv.techCompetenciesHeading }}</div>
                <ul class="list-disc ps-5 mt-1 space-y-1 text-sm">
                  <li v-for="(tc, tcIdx) in cv.techCompetenciesItems" :key="tcIdx">{{ tc }}</li>
                </ul>
              </td>
            </tr>

            <!-- 8. Computer Skills -->
            <tr>
              <td class="p-4 border border-black">
                <div class="cv-heading font-bold text-base border-b border-black pb-1 mb-2">{{ cv.compSkillsHeading }}</div>
                <ul class="list-disc ps-5 mt-1 space-y-1 text-sm">
                  <li v-for="(cs, csIdx) in cv.compSkillsItems" :key="csIdx">{{ cs }}</li>
                </ul>
              </td>
            </tr>

            <!-- 9. Languages -->
            <tr>
              <td class="p-4 border border-black">
                <div class="cv-heading font-bold text-base border-b border-black pb-1 mb-2">{{ cv.languagesHeading }}</div>
                <ul class="list-disc ps-5 mt-1 space-y-1 text-sm">
                  <li v-for="(l, lIdx) in cv.languagesItems" :key="lIdx">{{ l }}</li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>
