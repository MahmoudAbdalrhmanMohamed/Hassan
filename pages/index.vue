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
    <!-- Editorial Hero Section -->
    <section class="hero" id="hero">
      <div class="hero-content">
        <p class="eyebrow">
          <span style="display:inline-block; width:7px; height:7px; border-radius:50%; background:var(--accent); margin-inline-end:6px;"></span>
          <span>{{ profile.topBadge }}</span>
        </p>

        <h1>
          {{ profile.name }}
        </h1>

        <p class="hero-subtitle">
          {{ profile.heroSubtitle }}
        </p>

        <p class="lede">
          {{ profile.heroLede }}
        </p>

        <!-- Standards Pills -->
        <div class="standards-pills" id="standards">
          <span class="pill-iso">ISO 22000:2018</span>
          <span class="pill-iso">ISO 50001:2018</span>
          <span class="pill-iso">ISO 14001</span>
          <span class="pill-program">HACCP</span>
          <span class="pill-program">PRPs</span>
          <span class="pill-program">GMP</span>
          <span class="pill-program">GHP</span>
          <span class="pill-neutral">ICDL Certified</span>
        </div>

        <!-- Action Buttons -->
        <div class="actions">
          <a :href="cvPdfLink" download class="btn-primary">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 16v-8m0 8l-3-3m3 3l3-3M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1"/>
            </svg>
            <span>{{ profile.btnPdf }}</span>
          </a>

          <a :href="cvDocxLink" download class="btn-secondary">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
            <span>{{ profile.btnDocx }}</span>
          </a>

          <ResuxLink :to="cvPageLink" view-transition class="btn-secondary" style="border-color: var(--accent); color: var(--accent) !important;">
            <span>{{ profile.btnCvPreview }}</span>
          </ResuxLink>

          <ResuxLink :to="gamesPageLink" view-transition class="btn-primary" style="background: var(--accent-ochre); border-color: var(--accent-ochre);">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <polygon points="5 3 19 12 5 21 5 3"/>
            </svg>
            <span>{{ lang === 'ar' ? 'مختبر ألعاب الجودة التفاعلي' : 'Interactive QA Lab Games' }}</span>
          </ResuxLink>

          <a :href="profile.linkedinUrl" target="_blank" rel="noopener noreferrer" class="btn-outline" style="border-color: #0A66C2; color: #0A66C2 !important;">
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2Z"/>
            </svg>
            <span>{{ profile.btnLinkedin }}</span>
          </a>

          <ResuxLink :to="contactPageLink" view-transition class="btn-outline">
            <span>{{ profile.btnContact }}</span>
          </ResuxLink>
        </div>

        <!-- Contact Strip -->
        <div class="contact-strip">
          <div class="contact-card">
            <p class="contact-label">{{ lang === 'ar' ? 'الموقع' : 'Location' }}</p>
            <p class="contact-value">{{ profile.location }}</p>
          </div>
          <div class="contact-card">
            <p class="contact-label">{{ lang === 'ar' ? 'الهاتف' : 'Phone' }}</p>
            <p class="contact-value"><a href="tel:+201143125143" dir="ltr">+201143125143</a></p>
          </div>
          <div class="contact-card">
            <p class="contact-label">{{ lang === 'ar' ? 'البريد الإلكتروني' : 'Email' }}</p>
            <p class="contact-value" style="font-size: 0.78rem;"><a :href="`mailto:${profile.email}`">{{ profile.email }}</a></p>
          </div>
          <div class="contact-card">
            <p class="contact-label">LinkedIn</p>
            <p class="contact-value" style="font-size: 0.78rem;"><a :href="profile.linkedinUrl" target="_blank" rel="noopener noreferrer">{{ profile.linkedin }}</a></p>
          </div>
        </div>
      </div>

      <!-- Right Column: Visual Box -->
      <div class="hero-visual">
        <picture>
          <source type="image/webp" srcset="/el-hassan-portrait.webp" />
          <img
            src="/el-hassan-portrait.jpg"
            :alt="profile.name"
            width="887"
            height="1024"
            loading="eager"
            fetchpriority="high"
            decoding="async"
            style="width: 100%; height: auto; aspect-ratio: 887 / 1024; object-fit: cover; border-radius: 1rem;"
          />
        </picture>
        <div class="visual-meta">
          <p class="meta-title">{{ profile.name }}</p>
          <p class="meta-desc">{{ profile.role }} • {{ profile.degreeBadge }}</p>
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
