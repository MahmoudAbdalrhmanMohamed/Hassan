<script setup lang="ts">
import { HASSAN_DATA } from '../composables/portfolioContent'
import { normalizeLocale, printDocument } from '../composables/browserHelpers'

definePageMeta({
  layout: "default",
  viewTransition: true
})

const i18n = useI18n()
const lang = computed(() => normalizeLocale(i18n.locale.value))
const cv = computed(() => HASSAN_DATA[lang.value].cv)

useSeoMeta({
  title: cv.value.title,
  description: cv.value.previewDesc,
  ogTitle: cv.value.title,
  ogDescription: cv.value.previewDesc,
  ogImage: "https://el-hassan-resux-portfolio.vercel.app/el-hassan-portrait.jpg",
  ogImageAlt: cv.value.name,
  ogType: "profile",
  twitterCard: "summary_large_image",
  twitterImage: "https://el-hassan-resux-portfolio.vercel.app/el-hassan-portrait.jpg",
  themeColor: "#1B4332"
})

const cvPdfLink = computed(() => lang.value === 'ar' ? '/El_Hassan_Mohamed_Arabic_CV.pdf' : '/El_Hassan_Mohamed_CV.pdf')
const cvDocxLink = computed(() => lang.value === 'ar' ? '/El_Hassan_Mohamed_Arabic_CV.docx' : '/El_Hassan_Mohamed_CV.docx')

function onPrint() {
  printDocument()
}
</script>

<template>
  <main class="page">
    <!-- Top Action Bar -->
    <div style="background: var(--surface); border: 1px solid var(--border-stone); border-radius: 1.25rem; padding: 1.5rem 2rem; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 2rem; box-shadow: 0 2px 10px rgba(0, 0, 0, 0.03);" class="no-print">
      <div>
        <span class="eyebrow" style="margin-bottom: 0.35rem; display: inline-block;">{{ cv.previewEyebrow }}</span>
        <h1 style="font-size: 1.5rem; font-weight: 800; color: var(--text-ink); margin: 0;">{{ cv.previewTitle }}</h1>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0.25rem 0 0 0;">{{ cv.previewDesc }}</p>
      </div>

      <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; align-items: center;">
        <a :href="cvPdfLink" download class="btn-primary" style="padding: 0.65rem 1.15rem; font-size: 0.85rem;">
          {{ cv.downloadPdf }}
        </a>
        <a :href="cvDocxLink" download class="btn-secondary" style="padding: 0.65rem 1.15rem; font-size: 0.85rem;">
          {{ cv.downloadDocx }}
        </a>
        <button type="button" class="btn-outline" style="padding: 0.65rem 1.15rem; font-size: 0.85rem; cursor: pointer;" @click="onPrint">
          {{ cv.printLabel }}
        </button>
      </div>
    </div>

    <!-- White Paper Sheet Replica (Bordered Single-Column Calibri ATS) -->
    <div class="cv-paper-container">
      <table class="cv-paper-table">
        <tbody>
          <!-- 1. Contact Information -->
          <tr>
            <td>
              <div style="font-size: 1.35rem; font-weight: 700; color: #111111;">{{ cv.name }}</div>
              <div style="font-size: 1.05rem; font-weight: 700; color: #111111; margin-top: 3px;" dir="ltr">{{ cv.locationAndPhone }}</div>
              <div style="margin-top: 4px; display: flex; flex-wrap: wrap; gap: 0.6rem; align-items: center;" dir="ltr">
                <a :href="`mailto:${cv.email}`" style="font-size: 0.95rem; color: #1B4332; text-decoration: underline;">{{ cv.email }}</a>
                <span style="color: #666666;">|</span>
                <a :href="cv.linkedinUrl" target="_blank" rel="noopener noreferrer" style="font-size: 0.95rem; color: #1B4332; text-decoration: underline;">{{ cv.linkedin }}</a>
              </div>
            </td>
          </tr>

          <!-- 2. Summary -->
          <tr>
            <td>
              <div class="cv-heading">{{ cv.summaryHeading }}</div>
              <p style="font-size: 0.9rem; line-height: 1.6; margin: 0; color: #222222;">
                {{ cv.summaryText }}
              </p>
            </td>
          </tr>

          <!-- 3. Education -->
          <tr>
            <td>
              <div class="cv-heading">{{ cv.educationHeading }}</div>
              <div style="font-size: 0.9rem; line-height: 1.6; padding-inline-start: 0.5rem; color: #222222;">
                <p style="margin: 0 0 4px 0;"><strong>{{ cv.educationDegreeLabel }}</strong> {{ cv.educationDegree }}</p>
                <p style="margin: 0 0 4px 0;"><strong>{{ cv.educationUniversityLabel }}</strong> {{ cv.educationUniversity }}</p>
                <p style="margin: 0;"><strong>{{ cv.educationGraduationLabel }}</strong> {{ cv.educationGraduation }}</p>
              </div>
            </td>
          </tr>

          <!-- 4. Work Experience -->
          <tr>
            <td>
              <div class="cv-heading">{{ cv.experienceHeading }}</div>
              <div style="font-size: 0.9rem; line-height: 1.6; padding-inline-start: 0.5rem; color: #222222;">
                <div v-for="(exp, eIdx) in cv.experienceItems" :key="eIdx" :style="{ marginBottom: eIdx < cv.experienceItems.length - 1 ? '1rem' : '0' }">
                  <p style="margin: 0 0 2px 0;"><strong>{{ exp.titleLabel }}</strong> {{ exp.title }}</p>
                  <p style="margin: 0 0 2px 0;"><strong>{{ exp.orgLabel }}</strong> {{ exp.org }}</p>
                  <p v-if="exp.duration" style="margin: 0 0 4px 0;"><strong>{{ exp.durationLabel }}</strong> {{ exp.duration }}</p>
                  <p style="margin: 0 0 2px 0;"><strong>{{ exp.respLabel }}</strong></p>
                  <ul style="margin: 0; padding-inline-start: 1.5rem;">
                    <li v-for="(b, bIdx) in exp.bullets" :key="bIdx">{{ b }}</li>
                  </ul>
                </div>
              </div>
            </td>
          </tr>

          <!-- 5. Academic & Practical Projects -->
          <tr>
            <td>
              <div class="cv-heading">{{ cv.projectsHeading }}</div>
              <div style="font-size: 0.9rem; line-height: 1.6; padding-inline-start: 0.5rem; color: #222222;">
                <p style="margin: 0 0 4px 0;"><strong>{{ cv.projectsProjectLabel }}</strong> {{ cv.projectsProjectTitle }}</p>
                <ul style="margin: 0; padding-inline-start: 1.5rem;">
                  <li v-for="(b, bIdx) in cv.projectsBullets" :key="bIdx">{{ b }}</li>
                </ul>
              </div>
            </td>
          </tr>

          <!-- 6. Certifications -->
          <tr>
            <td>
              <div class="cv-heading">{{ cv.certificationsHeading }}</div>
              <ul style="margin: 0; padding-inline-start: 1.75rem; font-size: 0.9rem; line-height: 1.65; color: #222222;">
                <li v-for="(c, cIdx) in cv.certificationsList" :key="cIdx">{{ c }}</li>
              </ul>
            </td>
          </tr>

          <!-- 7. Technical Skills, Computer Skills & Languages -->
          <tr>
            <td>
              <div class="cv-heading">{{ cv.technicalSkillsHeading }}</div>
              <ul style="margin: 0 0 1rem 0; padding-inline-start: 1.75rem; font-size: 0.9rem; line-height: 1.65; color: #222222;">
                <li v-for="(s, sIdx) in cv.technicalSkillsList" :key="sIdx">{{ s }}</li>
              </ul>

              <div class="cv-heading">{{ cv.computerSkillsHeading }}</div>
              <ul style="margin: 0 0 1rem 0; padding-inline-start: 1.75rem; font-size: 0.9rem; line-height: 1.65; color: #222222;">
                <li v-for="(cs, csIdx) in cv.computerSkillsList" :key="csIdx">{{ cs }}</li>
              </ul>

              <div class="cv-heading">{{ cv.languagesHeading }}</div>
              <ul style="margin: 0; padding-inline-start: 1.75rem; font-size: 0.9rem; line-height: 1.65; color: #222222;">
                <li v-for="(l, lIdx) in cv.languagesList" :key="lIdx">{{ l }}</li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </main>
</template>
