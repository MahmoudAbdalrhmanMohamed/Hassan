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
  ? 'الحسن محمد عبد اللاه | أخصائي توكيد وجودة الأغذية وسلامة الغذاء (ISO 22000, HACCP, GMP)'
  : 'El Hassan Mohamed | Food Safety, QA/QC & ISO 22000 Specialist (Giza, Egypt)'
const pageDesc = lang.value === 'ar'
  ? 'الملف المهني الرسمي للحسن محمد عبد اللاه عبد الغني — خريج كلية الزراعة جامعة عين شمس (2024) وأخصائي توكيد وجودة الأغذية ونظم سلامة الغذاء (ISO 22000, ISO 50001, ISO 14001, HACCP, PRPs, GMP, GHP) بالجيزة ومصر.'
  : 'Agriculture graduate (Ain Shams University, 2024) trained in Food Safety & Quality Management Systems: ISO 22000:2018, ISO 50001:2018, ISO 14001, HACCP, PRPs, GMP, and GHP.'
const ogTitle = lang.value === 'ar'
  ? 'الحسن محمد عبد اللاه | أخصائي جودة وسلامة الأغذية'
  : 'El Hassan Mohamed | Food Safety & Quality Assurance Portfolio'
const ogDesc = lang.value === 'ar'
  ? 'استكشف مؤهلات وخبرات ومشاريع ونظم سلامة الغذاء للحسن محمد عبد اللاه عبد الغني والسيرة الذاتية القياسية ATS.'
  : 'Explore El Hassan Mohamed\'s Food Safety & QA/QC qualifications, ISO certifications, HACCP system design projects, and downloadable ATS CV.'

useSeoMeta({
  title: pageTitle,
  description: pageDesc,
  ogTitle: ogTitle,
  ogDescription: ogDesc,
  ogImage: "https://el-hassan-resux-portfolio.vercel.app/el-hassan-portrait.jpg",
  ogImageAlt: profile.value.name,
  ogType: "website",
  twitterCard: "summary_large_image",
  twitterImage: "https://el-hassan-resux-portfolio.vercel.app/el-hassan-portrait.jpg",
  themeColor: "#1B4332"
})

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
</script>

<template>
  <main class="page">
    <!-- Editorial Hero Section (Balanced 2-Column Grid) -->
    <section class="hero" id="hero">
      <!-- Left Column: Editorial & Credentials -->
      <div class="hero-editorial">
        <div class="hero-editorial-top">
          <div class="hero-badges-row">
            <span class="badge-kicker">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              <span>{{ profile.topBadge }}</span>
            </span>

            <span class="badge-status-pulse">
              <span class="live-pulse-dot"></span>
              <span>{{ lang === 'ar' ? 'جاهز للعمل الميداني والإنتاجي' : 'Available for Field & QA Roles' }}</span>
            </span>
          </div>

          <h1 class="hero-h1">
            {{ profile.name }}
          </h1>

          <p class="hero-subtitle-badge">
            {{ profile.heroSubtitle }}
          </p>

          <p class="hero-lede">
            {{ profile.heroLede }}
          </p>
        </div>

        <!-- 3 Quick Highlight Cards -->
        <div class="hero-stats-row">
          <div class="hero-stat-card">
            <div class="hero-stat-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
            <div class="hero-stat-info">
              <div class="hero-stat-title">ISO 22000:2018</div>
              <div class="hero-stat-desc">{{ lang === 'ar' ? 'نظم إدارة سلامة الغذاء' : 'Food Safety Mgmt' }}</div>
            </div>
          </div>

          <div class="hero-stat-card">
            <div class="hero-stat-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
            <div class="hero-stat-info">
              <div class="hero-stat-title">HACCP & GMP</div>
              <div class="hero-stat-desc">{{ lang === 'ar' ? 'تحليل المخاطر وضبط التصنيع' : 'Hazard Analysis & GMP' }}</div>
            </div>
          </div>

          <div class="hero-stat-card">
            <div class="hero-stat-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
              </svg>
            </div>
            <div class="hero-stat-info">
              <div class="hero-stat-title">100% ATS CV</div>
              <div class="hero-stat-desc">{{ lang === 'ar' ? 'سيرة ذاتية متوافقة رقمياً' : 'ATS-Optimized Resume' }}</div>
            </div>
          </div>
        </div>

        <!-- Action CTAs -->
        <div class="hero-actions">
          <ResuxLink :to="proceduresPageLink" view-transition class="btn-primary">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
            </svg>
            <span>{{ lang === 'ar' ? 'بروتوكولات التفتيش' : 'Inspection Protocols' }}</span>
          </ResuxLink>

          <ResuxLink :to="gamesPageLink" view-transition class="btn-secondary" style="border-color: var(--accent); color: var(--accent) !important;">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <rect x="2" y="6" width="20" height="12" rx="2"/>
              <path d="M6 12h4m-2-2v4m7-2h.01m3 0h.01"/>
            </svg>
            <span>{{ lang === 'ar' ? 'مختبر ألعاب الجودة' : 'QA Lab Games' }}</span>
          </ResuxLink>

          <ResuxLink :to="cvPageLink" view-transition class="btn-secondary">
            <svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
            </svg>
            <span>{{ lang === 'ar' ? 'السيرة الذاتية (ATS)' : 'ATS Resume' }}</span>
          </ResuxLink>

          <ResuxLink :to="contactPageLink" view-transition class="btn-outline">
            <svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            <span>{{ profile.btnContact }}</span>
          </ResuxLink>
        </div>
      </div>

      <!-- Right Column: Official Quality Specialist Dossier Card -->
      <div class="dossier-card">
        <div class="dossier-header">
          <div class="dossier-photo-wrap">
            <picture>
              <source type="image/webp" srcset="/el-hassan-portrait.webp" />
              <img
                src="/el-hassan-portrait.jpg"
                :alt="profile.name"
                width="190"
                height="220"
                loading="eager"
                fetchpriority="high"
                decoding="async"
                class="dossier-photo"
              />
            </picture>
          </div>
          <div class="dossier-identity">
            <span class="dossier-verified-badge">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
              <span>{{ lang === 'ar' ? 'بيانات معتمدة وموثقة' : 'Verified Dossier' }}</span>
            </span>
            <h2 class="dossier-name">{{ profile.name }}</h2>
            <p class="dossier-title">{{ lang === 'ar' ? 'أخصائي توكيد وجودة الأغذية وسلامة الغذاء' : 'Food Safety & QA/QC Specialist' }}</p>
          </div>
        </div>

        <div class="dossier-metrics">
          <div class="dossier-metric-row">
            <span class="dossier-metric-label">{{ lang === 'ar' ? 'المؤهل الأكاديمي' : 'Degree' }}</span>
            <span class="dossier-metric-value">{{ lang === 'ar' ? 'بكالوريوس زراعة عين شمس (2024)' : 'B.Sc. Agriculture (Ain Shams 2024)' }}</span>
          </div>
          <div class="dossier-metric-row">
            <span class="dossier-metric-label">{{ lang === 'ar' ? 'نظم المعايير' : 'Standards' }}</span>
            <span class="dossier-metric-value">ISO 22000, 50001, 14001, HACCP</span>
          </div>
          <div class="dossier-metric-row">
            <span class="dossier-metric-label">{{ lang === 'ar' ? 'نطاق العمل' : 'Location' }}</span>
            <span class="dossier-metric-value">{{ lang === 'ar' ? 'الجيزة / القاهرة الكبرى' : 'Giza / Greater Cairo' }}</span>
          </div>
          <div class="dossier-metric-row">
            <span class="dossier-metric-label">{{ lang === 'ar' ? 'الهاتف المباشر' : 'Direct Phone' }}</span>
            <a href="tel:+201143125143" class="dossier-metric-value" dir="ltr" style="color: var(--accent); text-decoration: none;">+20 114 312 5143</a>
          </div>
        </div>

        <div class="dossier-actions">
          <ResuxLink :to="contactPageLink" view-transition class="btn-primary" style="justify-content: center; text-align: center; font-size: 0.8rem; padding: 0.65rem 0.75rem;">
            <span>{{ profile.btnContact }}</span>
          </ResuxLink>

          <a :href="cvPdfLink" download class="btn-secondary" style="justify-content: center; text-align: center; font-size: 0.8rem; padding: 0.65rem 0.75rem;">
            <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 16v-8m0 8l-3-3m3 3l3-3M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1"/>
            </svg>
            <span>PDF CV</span>
          </a>
        </div>
      </div>
    </section>

    <!-- Key Metrics 4-Card Strip -->
    <section class="metrics-grid">
      <div v-for="(metric, idx) in profile.metrics" :key="idx" class="metric-card">
        <div class="metric-num">{{ metric.num }}</div>
        <div class="metric-label">{{ metric.label }}</div>
        <p class="metric-sub">{{ metric.sub }}</p>
      </div>
    </section>

    <!-- Interactive Standards Matrix Section -->
    <section class="island-card">
      <div class="island-header">
        <div>
          <h2>{{ profile.standardsHeading }}</h2>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0.25rem 0 0 0;">{{ profile.standardsSubtitle }}</p>
        </div>
        <div class="filter-bar">
          <button :class="{ active: activeFilter === 'all' }" @click="activeFilter = 'all'">{{ profile.standardsFilterAll }}</button>
          <button :class="{ active: activeFilter === 'iso' }" @click="activeFilter = 'iso'">{{ profile.standardsFilterIso }}</button>
          <button :class="{ active: activeFilter === 'program' }" @click="activeFilter = 'program'">{{ profile.standardsFilterProgram }}</button>
        </div>
      </div>
      <div class="standards-grid">
        <article v-for="std in filteredStandards" :key="std.code" class="standard-item">
          <span class="std-code">{{ std.code }}</span>
          <h3>{{ std.title }}</h3>
          <p>{{ std.desc }}</p>
        </article>
      </div>
    </section>

    <!-- Experience & Projects Section Grid -->
    <section class="section-grid">
      <!-- Professional Experience Timeline -->
      <div class="section-card">
        <h2>{{ profile.experienceHeading }}</h2>

        <div v-for="(item, idx) in profile.experienceItems" :key="idx" class="timeline-item">
          <p class="timeline-role">{{ item.role }}</p>
          <p class="timeline-org">{{ item.org }} • {{ item.period }}</p>
          <ul class="timeline-bullets">
            <li v-for="(b, bIdx) in item.bullets" :key="bIdx">{{ b }}</li>
          </ul>
        </div>
      </div>

      <!-- Academic & Practical Projects -->
      <div class="section-card">
        <h2>{{ profile.projectsHeading }}</h2>

        <div v-for="(proj, pIdx) in profile.projectsItems" :key="pIdx" style="margin-bottom: 2rem;">
          <h3 style="font-size: 1.05rem; font-weight: 700; color: var(--text-ink); margin: 0 0 0.25rem 0;">
            {{ proj.title }}
          </h3>
          <p style="font-size: 0.82rem; font-weight: 600; color: var(--accent-ochre); margin: 0 0 0.75rem 0;">
            {{ proj.subtitle }}
          </p>
          <ul class="timeline-bullets">
            <li v-for="(b, bIdx) in proj.bullets" :key="bIdx">{{ b }}</li>
          </ul>
        </div>

        <h3 style="font-size: 1.05rem; font-weight: 700; color: var(--text-ink); margin: 0 0 0.85rem 0;">
          {{ profile.certificationsHeading }}
        </h3>
        <div style="display: flex; flex-direction: column; gap: 0.6rem;">
          <div v-for="(cert, cIdx) in profile.certificationsItems" :key="cIdx" style="background: var(--bg-paper); border: 1px solid var(--border-stone); border-radius: 0.75rem; padding: 0.75rem 1rem; font-size: 0.85rem; font-weight: 600;">
            • {{ cert }}
          </div>
        </div>
      </div>
    </section>

    <!-- Technical & Computer Skills Grid -->
    <section class="section-card" style="margin-bottom: 2.5rem;">
      <h2>{{ lang === 'ar' ? 'الجدارات الفنية ومؤشرات الكفاءة الحاسوبية واللغات' : 'Core Technical Skills, Computer Proficiency & Languages' }}</h2>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; margin-top: 1.25rem;">
        <div>
          <h3 style="font-size: 0.95rem; font-weight: 700; color: var(--accent); text-transform: uppercase; letter-spacing: 0.05em; margin: 0 0 0.85rem 0;">
            {{ profile.techCompetenciesHeading }}
          </h3>
          <div class="skills-badge-grid">
            <span v-for="(skill, sIdx) in profile.techCompetenciesItems" :key="sIdx" class="skill-badge">
              <span class="skill-badge-dot"></span>
              <span>{{ skill }}</span>
            </span>
          </div>
        </div>

        <div>
          <h3 style="font-size: 0.95rem; font-weight: 700; color: var(--accent); text-transform: uppercase; letter-spacing: 0.05em; margin: 0 0 0.85rem 0;">
            {{ profile.compSkillsHeading }}
          </h3>
          <div class="skills-badge-grid" style="margin-bottom: 1.5rem;">
            <span v-for="(skill, cIdx) in profile.compSkillsItems" :key="cIdx" class="skill-badge">
              <span class="skill-badge-dot"></span>
              <span>{{ skill }}</span>
            </span>
          </div>

          <h3 style="font-size: 0.95rem; font-weight: 700; color: var(--accent); text-transform: uppercase; letter-spacing: 0.05em; margin: 0 0 0.85rem 0;">
            {{ profile.languagesHeading }}
          </h3>
          <div class="skills-badge-grid">
            <span v-for="(langItem, lIdx) in profile.languagesItems" :key="lIdx" class="skill-badge">
              <span class="skill-badge-dot"></span>
              <span>{{ langItem }}</span>
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- Quick Link Banner to Procedures, FAQ, and Games -->
    <section style="background: var(--bg-card); border: 1px solid var(--border-stone); border-radius: 1.25rem; padding: 2rem; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1.5rem; box-shadow: 0 2px 10px rgba(0,0,0,0.02);">
      <div>
        <h3 style="font-size: 1.25rem; font-weight: 800; color: var(--text-ink); margin: 0 0 0.35rem 0;">
          {{ lang === 'ar' ? 'استكشف البروتوكولات الفنية والمختبر التفاعلي' : 'Explore Technical Protocols & Interactive QA Lab' }}
        </h3>
        <p style="font-size: 0.88rem; color: var(--text-muted); margin: 0;">
          {{ lang === 'ar' ? 'محاكاة شجرة قرارات الهاسب، وفاحص سلسلة التبريد، ودليل الامتثال لسلامة الغذاء.' : 'Simulate HACCP decision trees, audit cold chain safety, and review QA compliance guidelines.' }}
        </p>
      </div>

      <div style="display: flex; flex-wrap: wrap; gap: 0.75rem;">
        <ResuxLink :to="proceduresPageLink" view-transition class="btn-primary">
          <span>{{ lang === 'ar' ? 'بروتوكولات التفتيش' : 'View Protocols' }}</span>
        </ResuxLink>
        <ResuxLink :to="gamesPageLink" view-transition class="btn-secondary">
          <span>{{ lang === 'ar' ? 'مختبر الألعاب (3)' : 'Interactive Games (3)' }}</span>
        </ResuxLink>
      </div>
    </section>
  </main>
</template>
