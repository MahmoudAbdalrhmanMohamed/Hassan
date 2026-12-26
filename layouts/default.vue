<script setup lang="ts">
import { HASSAN_DATA } from '../composables/portfolioContent'
import { buildIndexItems } from '../composables/useQuickIndex'
import {
  ACCENT_PRESETS,
  STORAGE_KEYS,
  applyThemeAndAccent,
  normalizeLocale,
  readStoredPref,
  saveStoredPref,
  showToast
} from '../composables/browserHelpers'

const route = useRoute()
const i18n = useI18n()
const runtimeConfig = useRuntimeConfig()

const lang = computed(() => normalizeLocale(i18n.locale.value))
const profile = computed(() => HASSAN_DATA[lang.value])
const cleanPath = computed(() => {
  const raw = String(route.path || '/')
  const stripped = raw.replace(/^\/en(?=\/|$)/, '') || '/'
  return stripped.length > 1 && stripped.endsWith('/') ? stripped.slice(0, -1) : stripped
})

const overviewHref = computed(() => i18n.localePath('/'))
const proceduresHref = computed(() => i18n.localePath('/procedures'))
const faqHref = computed(() => i18n.localePath('/faq'))
const gamesHref = computed(() => i18n.localePath('/games'))
const cvHref = computed(() => i18n.localePath('/cv'))
const contactHref = computed(() => i18n.localePath('/contact'))
const switchLangHref = computed(() => i18n.switchLocalePath(lang.value === 'ar' ? 'en' : 'ar'))

const theme = ref<'light' | 'dark'>('light')
const accentKey = ref<'forest' | 'navy' | 'amber' | 'steel' | 'custom'>('forest')
const customHex = ref('#1B4332')
const mobileDrawerOpen = ref(false)
const commandModalOpen = ref(false)
const searchQuery = ref('')
const activeCategory = ref<'ALL' | 'pages' | 'standards' | 'protocols' | 'games' | 'faq' | 'contact'>('ALL')
const isLoading = ref(false)
const isError = ref(false)
const errorMessage = ref('')
const focusedIndex = ref(0)

const allIndexItems = computed(() => buildIndexItems((lang.value as any) || 'ar'))

const filteredItems = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  const cat = activeCategory.value
  let list = allIndexItems.value

  if (cat !== 'ALL') {
    list = list.filter((item) => item.category === cat)
  }

  if (!query) {
    return list
  }

  return list.filter((item) => {
    return (
      item.title.toLowerCase().includes(query) ||
      item.subtitle.toLowerCase().includes(query) ||
      (item.badge && item.badge.toLowerCase().includes(query)) ||
      (item.keywords && item.keywords.some((k) => k.toLowerCase().includes(query)))
    )
  })
})

const resultsCount = computed(() => filteredItems.value.length)
const isEmpty = computed(() => !isLoading.value && !isError.value && resultsCount.value === 0)

function selectAccent(nextKey: 'forest' | 'navy' | 'amber' | 'steel') {
  accentKey.value = nextKey
  customHex.value = ACCENT_PRESETS[nextKey].light.accent
  saveStoredPref(STORAGE_KEYS.accentKey, nextKey)
  const currentTheme = readStoredPref(STORAGE_KEYS.theme, theme.value) === 'dark' ? 'dark' : 'light'
  theme.value = currentTheme
  applyThemeAndAccent(currentTheme, nextKey, customHex.value)
  showToast(lang.value === 'ar' ? 'تم تحديث لون الموقع وحفظه تلقائياً' : 'Theme accent updated')
}

function onCustomColorInput(event: any) {
  const hex = event?.target?.value || '#1B4332'
  accentKey.value = 'custom'
  customHex.value = hex
  saveStoredPref(STORAGE_KEYS.accentKey, 'custom')
  saveStoredPref(STORAGE_KEYS.customHex, hex)
  const currentTheme = readStoredPref(STORAGE_KEYS.theme, theme.value) === 'dark' ? 'dark' : 'light'
  theme.value = currentTheme
  applyThemeAndAccent(currentTheme, 'custom', hex)
}

function toggleTheme() {
  const current = readStoredPref(STORAGE_KEYS.theme, theme.value) === 'dark' ? 'dark' : 'light'
  const next = current === 'light' ? 'dark' : 'light'
  theme.value = next
  const savedAccent = readStoredPref(STORAGE_KEYS.accentKey, accentKey.value) as 'forest' | 'navy' | 'amber' | 'steel' | 'custom'
  const savedHex = readStoredPref(STORAGE_KEYS.customHex, customHex.value)
  accentKey.value = savedAccent
  customHex.value = savedHex
  saveStoredPref(STORAGE_KEYS.theme, next)
  applyThemeAndAccent(next, savedAccent, savedHex)
  showToast(
    lang.value === 'ar'
      ? (next === 'light' ? 'تم تفعيل المظهر الفاتح' : 'تم تفعيل المظهر الداكن')
      : (next === 'light' ? 'Switched to Light Mode' : 'Switched to Dark Mode')
  )
}

function toggleMobileMenu() {
  mobileDrawerOpen.value = !mobileDrawerOpen.value
}

function closeMobileMenu() {
  mobileDrawerOpen.value = false
}

function openCommandModal() {
  commandModalOpen.value = true
  isLoading.value = false
  focusedIndex.value = 0
}

function closeCommandModal() {
  commandModalOpen.value = false
  searchQuery.value = ''
  activeCategory.value = 'ALL'
  focusedIndex.value = 0
}

function onCmdBackdropClick(event: any) {
  const target = event?.target as any
  if (!target) {
    closeCommandModal()
    return
  }
  if (target.id === 'rx-cmd-modal' || !target.closest?.('.rx-card-static')) {
    closeCommandModal()
  }
}

function onCmdPanelClick(event: any) {
  if (event && event.stopPropagation) {
    event.stopPropagation()
  }
}

function onCmdRetry() {
  isError.value = false
  isLoading.value = false
  focusedIndex.value = 0
}

function onCmdClearSearch() {
  searchQuery.value = ''
  focusedIndex.value = 0
}

function onCmdSelectCat(cat: 'ALL' | 'pages' | 'standards' | 'protocols' | 'games' | 'faq' | 'contact') {
  activeCategory.value = cat
  focusedIndex.value = 0
}

function onCmdSearchInput(event: any) {
  const target = event?.target
  searchQuery.value = target ? target.value : ''
  focusedIndex.value = 0
}

function onMobileQuickIndexClick() {
  closeMobileMenu()
  openCommandModal()
}

function isSpecialCmdLink(href: string) {
  return href.startsWith('tel:') || href.startsWith('mailto:') || href.endsWith('.pdf') || href.endsWith('.docx')
}

const cvPdfLink = computed(() => lang.value === 'ar' ? '/El_Hassan_Mohamed_Arabic_CV.pdf' : '/El_Hassan_Mohamed_CV.pdf')
const cvDocxLink = computed(() => lang.value === 'ar' ? '/El_Hassan_Mohamed_Arabic_CV.docx' : '/El_Hassan_Mohamed_CV.docx')
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <!-- Skip to main content accessibility link -->
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-50 focus:px-4 focus:py-2 focus:rx-btn-primary focus:text-xs focus:font-bold"
    >
      {{ lang === 'ar' ? 'الانتقال إلى المحتوى الرئيسي' : 'Skip to main content' }}
    </a>

    <!-- Top Credentials & Preferences Bar -->
    <div class="no-print border-b rx-divider bg-[var(--surface)] px-4 sm:px-8 py-2 text-xs">
      <div class="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2.5">
        <div class="flex items-center gap-2 flex-wrap">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rx-badge-accent font-bold">
            <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
            <span>{{ profile.topBadge }}</span>
          </span>
          <a href="tel:01143125143" class="inline-flex items-center gap-1.5 px-2.5 py-1 rx-badge font-mono-code text-[11px] hover:border-[var(--accent)] transition-colors">
            <svg class="w-3.5 h-3.5 text-[var(--accent)] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
            <span class="ltr-num font-semibold">01143125143</span>
          </a>
        </div>

        <div class="flex items-center gap-2 flex-wrap">
          <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border rx-divider bg-[var(--surface-alt)]" role="group" :aria-label="lang === 'ar' ? 'اختيار لون الموقع' : 'Theme Color Picker'">
            <span class="text-[11px] font-semibold text-[var(--ink-muted)] me-1 hidden sm:inline">{{ profile.colorPickerLabel }}</span>
            <button
              id="swatch-forest"
              type="button"
              :aria-label="lang === 'ar' ? 'أخضر الجودة وسلامة الغذاء' : 'Quality Forest Green'"
              :title="lang === 'ar' ? 'أخضر الجودة وسلامة الغذاء' : 'Quality Forest Green'"
              :class="accentKey === 'forest' ? 'swatch-dot active-swatch' : 'swatch-dot'"
              style="background-color: #1B4332;"
              @click="selectAccent('forest')"
            />
            <button
              id="swatch-navy"
              type="button"
              :aria-label="lang === 'ar' ? 'أزرق تنظيمي' : 'Regulatory Navy'"
              :title="lang === 'ar' ? 'أزرق تنظيمي' : 'Regulatory Navy'"
              :class="accentKey === 'navy' ? 'swatch-dot active-swatch' : 'swatch-dot'"
              style="background-color: #0F2942;"
              @click="selectAccent('navy')"
            />
            <button
              id="swatch-amber"
              type="button"
              :aria-label="lang === 'ar' ? 'عنبري صناعي' : 'Industrial Amber'"
              :title="lang === 'ar' ? 'عنبري صناعي' : 'Industrial Amber'"
              :class="accentKey === 'amber' ? 'swatch-dot active-swatch' : 'swatch-dot'"
              style="background-color: #9A3412;"
              @click="selectAccent('amber')"
            />
            <button
              id="swatch-steel"
              type="button"
              :aria-label="lang === 'ar' ? 'رمادي صلب' : 'Steel Slate'"
              :title="lang === 'ar' ? 'رمادي صلب' : 'Steel Slate'"
              :class="accentKey === 'steel' ? 'swatch-dot active-swatch' : 'swatch-dot'"
              style="background-color: #334155;"
              @click="selectAccent('steel')"
            />
            <input
              id="custom-color-input"
              type="color"
              :value="customHex"
              :aria-label="lang === 'ar' ? 'اختر لوناً مخصصاً' : 'Custom Color Picker'"
              :title="lang === 'ar' ? 'اختر لوناً مخصصاً' : 'Custom Color Picker'"
              class="w-5 h-5 rounded cursor-pointer border-0 bg-transparent p-0"
              @input="onCustomColorInput"
            />
          </div>

          <ResuxLink
            id="btn-lang-switch"
            :to="switchLangHref"
            class="px-3 py-1.5 text-xs font-bold rx-btn-primary inline-flex items-center gap-1.5"
            :title="lang === 'ar' ? 'التبديل إلى الإنجليزية' : 'Switch to Arabic'"
          >
            <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
            <span>{{ lang === 'ar' ? 'English' : 'العربية' }}</span>
          </ResuxLink>

          <button
            type="button"
            class="px-2.5 py-1.5 text-xs font-semibold rx-btn-outline inline-flex items-center gap-1.5"
            :title="lang === 'ar' ? 'تبديل المظهر' : 'Switch Theme'"
            @click="toggleTheme"
          >
            <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
            <span id="btn-theme-text">{{ lang === 'ar' ? (theme === 'light' ? 'المظهر الداكن' : 'المظهر الفاتح') : (theme === 'light' ? 'Dark Mode' : 'Light Mode') }}</span>
          </button>

          <!-- Quick Index & Global Search Button -->
          <button
            id="btn-cmd-open"
            type="button"
            class="px-3 py-1.5 text-xs font-semibold rx-btn-outline inline-flex items-center gap-2 hover:border-[var(--accent)] transition-colors cursor-pointer group"
            :title="lang === 'ar' ? 'فتح الفهرس السريع والبحث (⌘K)' : 'Open Quick Index & Search (⌘K)'"
            @click="openCommandModal"
          >
            <svg class="w-3.5 h-3.5 text-[var(--accent)] shrink-0 cmd-icon-idle" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
            <svg class="w-3.5 h-3.5 text-[var(--accent)] shrink-0 animate-spin cmd-icon-loading hidden" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            <span class="cmd-text-idle">{{ lang === 'ar' ? 'الفهرس والبحث' : 'Quick Index' }}</span>
            <span class="cmd-text-loading hidden text-[var(--accent)] font-bold">{{ lang === 'ar' ? 'جارٍ الفهرسة...' : 'Loading...' }}</span>
            <kbd class="hidden sm:inline px-1.5 py-0.5 bg-[var(--surface-alt)] border rx-divider text-[10px] font-mono-code text-[var(--ink-muted)] rounded leading-none">⌘K</kbd>
          </button>
        </div>
      </div>
    </div>

    <!-- Clean Two-Tier Sticky Header -->
    <header class="no-print border-b rx-divider bg-[var(--surface)] lg:bg-[var(--surface)]/95 lg:backdrop-blur-sm sticky top-0 z-30 shadow-sm" role="banner">
      <div class="max-w-6xl mx-auto px-4 sm:px-8">
        <div class="flex items-center justify-between py-3 gap-4">
          <div class="flex items-center gap-3.5 min-w-0">
            <ResuxLink
              :to="overviewHref"
              class="w-12 h-12 rounded-full overflow-hidden border-2 border-[var(--accent)] shrink-0 shadow-sm hover:scale-105 transition-transform bg-[var(--surface-alt)]"
              :aria-label="profile.name"
            >
              <img
                src="/el-hassan-avatar.webp"
                :alt="profile.name"
                width="48"
                height="48"
                loading="eager"
                decoding="async"
                class="w-full h-full object-cover object-top"
              />
            </ResuxLink>
            <div class="min-w-0">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="font-serif-editorial font-bold text-lg sm:text-xl text-[var(--ink)] leading-snug">
                  {{ profile.name }}
                </span>
                <span class="inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 rx-badge-brass font-bold">
                  <svg class="w-3 h-3 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg>
                  <span>{{ profile.degreeBadge }}</span>
                </span>
              </div>
              <div class="text-xs sm:text-sm text-[var(--ink-muted)] mt-0.5 truncate">
                {{ profile.role }}
              </div>
            </div>
          </div>

          <div class="flex items-center gap-2 shrink-0">
            <!-- Desktop Action Button: Single Direct Contact CTA -->
            <ResuxLink
              :to="contactHref"
              class="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rx-btn-primary shadow-sm"
            >
              <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
              <span>{{ profile.btnContact || (lang === 'ar' ? 'تواصل مباشر' : 'Contact Directly') }}</span>
            </ResuxLink>

            <button
              id="btn-mobile-menu-toggle"
              type="button"
              :aria-expanded="mobileDrawerOpen ? 'true' : 'false'"
              aria-controls="mobile-nav-drawer"
              class="lg:hidden px-3 py-2 text-xs font-bold rx-btn-outline inline-flex items-center gap-2 cursor-pointer"
              @click="toggleMobileMenu"
            >
              <span class="font-mono-code text-sm">{{ mobileDrawerOpen ? '✕' : '☰' }}</span>
              <span>{{ lang === 'ar' ? 'القائمة' : 'Menu' }}</span>
            </button>
          </div>
        </div>

        <!-- Tier 2: 6-Column Navigation Pill Grid (Desktop only) -->
        <nav id="primary-desktop-nav" class="hidden lg:grid grid-cols-6 gap-1.5 py-2 border-t rx-divider" :aria-label="lang === 'ar' ? 'التنقل الرئيسي' : 'Primary Navigation'">
          <ResuxLink :to="overviewHref" :aria-current="cleanPath === '/' ? 'page' : undefined" :class="cleanPath === '/' ? 'rx-nav-pill rx-nav-active' : 'rx-nav-pill'">
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
            <span>{{ lang === 'ar' ? 'الرئيسية' : 'Overview' }}</span>
          </ResuxLink>

          <ResuxLink :to="proceduresHref" :aria-current="cleanPath === '/procedures' ? 'page' : undefined" :class="cleanPath === '/procedures' ? 'rx-nav-pill rx-nav-active' : 'rx-nav-pill'">
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
            <span>{{ lang === 'ar' ? 'بروتوكولات التفتيش' : 'Protocols' }}</span>
          </ResuxLink>

          <ResuxLink :to="faqHref" :aria-current="cleanPath === '/faq' ? 'page' : undefined" :class="cleanPath === '/faq' ? 'rx-nav-pill rx-nav-active' : 'rx-nav-pill'">
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            <span>{{ lang === 'ar' ? 'دليل الجودة' : 'QA Guide' }}</span>
          </ResuxLink>

          <ResuxLink :to="gamesHref" :aria-current="cleanPath === '/games' ? 'page' : undefined" :class="cleanPath === '/games' ? 'rx-nav-pill rx-nav-active' : 'rx-nav-pill'">
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 12h4m-2-2v4m7-2h.01m3 0h.01"/></svg>
            <span class="inline-flex items-center gap-1.5">
              <span>{{ lang === 'ar' ? 'مختبر الألعاب' : 'QA Lab Games' }}</span>
              <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </span>
          </ResuxLink>

          <ResuxLink :to="cvHref" :aria-current="cleanPath === '/cv' ? 'page' : undefined" :class="cleanPath === '/cv' ? 'rx-nav-pill rx-nav-active' : 'rx-nav-pill'">
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
            <span>{{ lang === 'ar' ? 'السيرة الذاتية' : 'ATS Resume' }}</span>
          </ResuxLink>

          <ResuxLink :to="contactHref" :aria-current="cleanPath === '/contact' ? 'page' : undefined" :class="cleanPath === '/contact' ? 'rx-nav-pill rx-nav-active' : 'rx-nav-pill'">
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            <span>{{ lang === 'ar' ? 'تواصل' : 'Contact' }}</span>
          </ResuxLink>
        </nav>

        <!-- Mobile Drawer Navigation -->
        <div v-if="mobileDrawerOpen" id="mobile-nav-drawer" class="lg:hidden border-t rx-divider py-3 rx-accordion-body" role="dialog" aria-modal="true" aria-label="Mobile Navigation Menu">
          <button
            id="btn-mobile-cmd"
            type="button"
            class="w-full text-start px-3.5 py-2.5 text-xs font-bold rx-btn-primary flex items-center justify-between mb-3 shadow-sm rounded-xl cursor-pointer"
            @click="onMobileQuickIndexClick"
          >
            <span class="flex items-center gap-2">
              <svg class="w-4 h-4 text-white shrink-0 cmd-icon-idle" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
              <svg class="w-4 h-4 text-white shrink-0 animate-spin cmd-icon-loading hidden" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              <span class="cmd-text-idle">{{ lang === 'ar' ? 'الفهرس السريع والبحث الشامل' : 'Quick Index & Global Search' }}</span>
              <span class="cmd-text-loading hidden font-bold">{{ lang === 'ar' ? 'جارٍ تحميل وفهرسة السجلات...' : 'Indexing records...' }}</span>
            </span>
            <kbd class="font-mono-code text-[10px] px-1.5 py-0.5 rounded bg-black/20 text-white">⌘K</kbd>
          </button>

          <div class="grid grid-cols-2 gap-2 mb-3">
            <ResuxLink :to="overviewHref" :aria-current="cleanPath === '/' ? 'page' : undefined" :class="cleanPath === '/' ? 'w-full text-start px-3 py-2 text-xs font-bold rx-badge-accent block' : 'w-full text-start px-3 py-2 text-xs font-semibold rx-btn-outline block'" @click="closeMobileMenu">
              {{ lang === 'ar' ? 'الرئيسية' : 'Overview' }}
            </ResuxLink>
            <ResuxLink :to="proceduresHref" :aria-current="cleanPath === '/procedures' ? 'page' : undefined" :class="cleanPath === '/procedures' ? 'w-full text-start px-3 py-2 text-xs font-bold rx-badge-accent block' : 'w-full text-start px-3 py-2 text-xs font-semibold rx-btn-outline block'" @click="closeMobileMenu">
              {{ lang === 'ar' ? 'بروتوكولات التفتيش' : 'Protocols' }}
            </ResuxLink>
            <ResuxLink :to="faqHref" :aria-current="cleanPath === '/faq' ? 'page' : undefined" :class="cleanPath === '/faq' ? 'w-full text-start px-3 py-2 text-xs font-bold rx-badge-accent block' : 'w-full text-start px-3 py-2 text-xs font-semibold rx-btn-outline block'" @click="closeMobileMenu">
              {{ lang === 'ar' ? 'دليل الجودة' : 'QA Guide' }}
            </ResuxLink>
            <ResuxLink :to="gamesHref" :aria-current="cleanPath === '/games' ? 'page' : undefined" :class="cleanPath === '/games' ? 'w-full text-start px-3 py-2 text-xs font-bold rx-badge-accent block' : 'w-full text-start px-3 py-2 text-xs font-semibold rx-btn-outline block'" @click="closeMobileMenu">
              {{ lang === 'ar' ? 'مختبر الألعاب' : 'QA Lab Games' }}
            </ResuxLink>
            <ResuxLink :to="cvHref" :aria-current="cleanPath === '/cv' ? 'page' : undefined" :class="cleanPath === '/cv' ? 'w-full text-start px-3 py-2 text-xs font-bold rx-badge-accent block' : 'w-full text-start px-3 py-2 text-xs font-semibold rx-btn-outline block'" @click="closeMobileMenu">
              {{ lang === 'ar' ? 'السيرة الذاتية' : 'ATS Resume' }}
            </ResuxLink>
            <ResuxLink :to="contactHref" :aria-current="cleanPath === '/contact' ? 'page' : undefined" :class="cleanPath === '/contact' ? 'w-full text-start px-3 py-2 text-xs font-bold rx-badge-accent block' : 'w-full text-start px-3 py-2 text-xs font-semibold rx-btn-outline block'" @click="closeMobileMenu">
              {{ lang === 'ar' ? 'تواصل' : 'Contact' }}
            </ResuxLink>
          </div>
          <div class="grid grid-cols-2 gap-2 pt-2 border-t rx-divider">
            <a :href="cvPdfLink" download class="w-full text-center px-3 py-2 text-xs font-bold rx-btn-primary block">
              {{ lang === 'ar' ? 'تحميل PDF' : 'Download PDF' }}
            </a>
            <a :href="cvDocxLink" download class="w-full text-center px-3 py-2 text-xs font-semibold rx-btn-outline block">
              {{ lang === 'ar' ? 'تحميل Word' : 'Download DOCX' }}
            </a>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Resux Stage -->
    <main id="main-content" tabindex="-1" class="focus:outline-none flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-8 sm:py-10">
      <slot />
    </main>

    <!-- Fully Localized Searchable Quick Index Modal with Shimmer Loading, Error Recovery, and Empty States -->
    <div
      v-if="commandModalOpen"
      id="rx-cmd-modal"
      role="dialog"
      aria-modal="true"
      :aria-label="lang === 'ar' ? 'الفهرس السريع والبحث' : 'Quick Index & Global Search'"
      class="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-xs pt-12 sm:pt-20 p-3 sm:p-4"
      @click="onCmdBackdropClick"
    >
      <div
        class="rx-card-static max-w-2xl w-full flex flex-col max-h-[85vh] shadow-2xl rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] overflow-hidden"
        @click.stop="onCmdPanelClick"
      >
        <!-- Modal Header & Search Bar -->
        <div class="p-4 sm:p-5 border-b rx-divider bg-[var(--surface)] space-y-3">
          <div class="flex items-center justify-between gap-3">
            <div class="flex items-center gap-2.5 min-w-0">
              <div class="w-8 h-8 rounded-lg bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <div>
                <h3 class="font-serif-editorial font-bold text-base text-[var(--ink)] leading-snug">
                  {{ lang === 'ar' ? 'الفهرس السريع والبحث الشامل' : 'Quick Index & Global Search' }}
                </h3>
                <p class="text-[11px] text-[var(--ink-muted)]">
                  {{ lang === 'ar' ? 'ابحث في الصفحات، المعايير (ISO)، البروتوكولات، ألعاب الجودة، ودليل الأسئلة' : 'Search pages, ISO standards, inspection protocols, QA games, and FAQ' }}
                </p>
              </div>
            </div>

            <button
              id="btn-cmd-close"
              type="button"
              class="p-1.5 rounded-lg text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-alt)] transition-colors cursor-pointer"
              :aria-label="lang === 'ar' ? 'إغلاق الفهرس' : 'Close search'"
              @click="closeCommandModal"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <!-- Search Input Field -->
          <div class="relative">
            <input
              id="cmd-search-input"
              type="search"
              :value="searchQuery"
              autocomplete="off"
              :placeholder="lang === 'ar' ? 'اكتب للبحث السريع (مثال: ISO 22000، هاسب، سلسلة التبريد، تواصل)...' : 'Type to search (e.g. ISO 22000, HACCP, Cold Chain, Contact)...'"
              class="w-full ps-10 pe-10 py-2.5 text-xs rx-input font-medium"
              @input="onCmdSearchInput"
            />
            <div class="absolute inset-y-0 start-0 ps-3 flex items-center pointer-events-none text-[var(--ink-muted)]">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <button
              v-if="searchQuery"
              id="btn-cmd-clear-search"
              type="button"
              class="absolute inset-y-0 end-0 pe-3 flex items-center text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
              :title="lang === 'ar' ? 'مسح البحث' : 'Clear search'"
              @click="onCmdClearSearch"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <!-- Category Filter Tabs -->
          <div class="flex items-center gap-1.5 overflow-x-auto rx-no-scrollbar pt-1 text-xs">
            <button
              id="cmd-cat-all"
              type="button"
              :class="activeCategory === 'ALL' ? 'px-3 py-1 rounded-full text-[11px] font-bold rx-btn-primary' : 'px-3 py-1 rounded-full text-[11px] font-semibold rx-btn-outline'"
              @click="onCmdSelectCat('ALL')"
            >
              {{ lang === 'ar' ? 'الكل' : 'All' }}
            </button>
            <button
              id="cmd-cat-pages"
              type="button"
              :class="activeCategory === 'pages' ? 'px-3 py-1 rounded-full text-[11px] font-bold rx-btn-primary' : 'px-3 py-1 rounded-full text-[11px] font-semibold rx-btn-outline'"
              @click="onCmdSelectCat('pages')"
            >
              {{ lang === 'ar' ? 'الصفحات' : 'Pages' }}
            </button>
            <button
              id="cmd-cat-standards"
              type="button"
              :class="activeCategory === 'standards' ? 'px-3 py-1 rounded-full text-[11px] font-bold rx-btn-primary' : 'px-3 py-1 rounded-full text-[11px] font-semibold rx-btn-outline'"
              @click="onCmdSelectCat('standards')"
            >
              {{ lang === 'ar' ? 'المعايير (ISO)' : 'Standards' }}
            </button>
            <button
              id="cmd-cat-protocols"
              type="button"
              :class="activeCategory === 'protocols' ? 'px-3 py-1 rounded-full text-[11px] font-bold rx-btn-primary' : 'px-3 py-1 rounded-full text-[11px] font-semibold rx-btn-outline'"
              @click="onCmdSelectCat('protocols')"
            >
              {{ lang === 'ar' ? 'البروتوكولات' : 'Protocols' }}
            </button>
            <button
              id="cmd-cat-games"
              type="button"
              :class="activeCategory === 'games' ? 'px-3 py-1 rounded-full text-[11px] font-bold rx-btn-primary' : 'px-3 py-1 rounded-full text-[11px] font-semibold rx-btn-outline'"
              @click="onCmdSelectCat('games')"
            >
              {{ lang === 'ar' ? 'ألعاب الجودة' : 'Games' }}
            </button>
            <button
              id="cmd-cat-faq"
              type="button"
              :class="activeCategory === 'faq' ? 'px-3 py-1 rounded-full text-[11px] font-bold rx-btn-primary' : 'px-3 py-1 rounded-full text-[11px] font-semibold rx-btn-outline'"
              @click="onCmdSelectCat('faq')"
            >
              {{ lang === 'ar' ? 'دليل الجودة' : 'FAQ' }}
            </button>
            <button
              id="cmd-cat-contact"
              type="button"
              :class="activeCategory === 'contact' ? 'px-3 py-1 rounded-full text-[11px] font-bold rx-btn-primary' : 'px-3 py-1 rounded-full text-[11px] font-semibold rx-btn-outline'"
              @click="onCmdSelectCat('contact')"
            >
              {{ lang === 'ar' ? 'الاتصال والـ CV' : 'Contact & CV' }}
            </button>
          </div>
        </div>

        <!-- Modal Body (Results / Shimmer Skeleton / Empty / Error) -->
        <div class="flex-1 overflow-y-auto p-2 sm:p-3 divide-y rx-divider" role="region" aria-live="polite">
          <!-- SKELETON SHIMMER LOADING STATE -->
          <div v-if="isLoading" class="p-4 space-y-3 animate-pulse">
            <div v-for="n in 5" :key="n" class="p-3 rounded-xl bg-[var(--surface-alt)] flex items-center justify-between gap-3">
              <div class="flex items-center gap-3 flex-1 min-w-0">
                <div class="w-8 h-8 rounded-lg bg-[var(--border)] shrink-0" />
                <div class="space-y-1.5 flex-1">
                  <div class="h-3.5 bg-[var(--border)] rounded w-2/5" />
                  <div class="h-2.5 bg-[var(--border)] rounded w-3/4" />
                </div>
              </div>
              <div class="w-16 h-4 bg-[var(--border)] rounded shrink-0" />
            </div>
          </div>

          <!-- ERROR STATE -->
          <div v-else-if="isError" class="p-8 text-center space-y-3">
            <div class="w-12 h-12 mx-auto rounded-full bg-red-500/10 text-red-500 flex items-center justify-center">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div class="font-bold text-sm text-[var(--ink)]">
              {{ lang === 'ar' ? 'تعذر تحميل سجلات الفهرس' : 'Failed to Load Index Records' }}
            </div>
            <p class="text-xs text-[var(--ink-muted)] max-w-sm mx-auto">
              {{ errorMessage || (lang === 'ar' ? 'حدث خطأ أثناء قراءة سجلات الفهرس. يمكنك المحاولة مرة أخرى.' : 'An unexpected error occurred while parsing records.') }}
            </p>
            <button
              type="button"
              class="px-4 py-2 text-xs font-bold rx-btn-primary inline-flex items-center gap-1.5 cursor-pointer"
              @click="onCmdRetry"
            >
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
              <span>{{ lang === 'ar' ? 'إعادة المحاولة' : 'Retry' }}</span>
            </button>
          </div>

          <!-- EMPTY STATE -->
          <div v-else-if="isEmpty" class="p-8 text-center space-y-3">
            <div class="w-12 h-12 mx-auto rounded-full bg-[var(--surface-alt)] text-[var(--ink-muted)] flex items-center justify-center">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8" stroke-width="2" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" stroke-width="2" />
              </svg>
            </div>
            <div class="font-bold text-sm text-[var(--ink)]">
              {{ lang === 'ar' ? 'لا توجد نتائج مطابقة لبحثك' : 'No Matching Results Found' }}
            </div>
            <p class="text-xs text-[var(--ink-muted)] max-w-sm mx-auto">
              {{ lang === 'ar'
                ? `لم نتمكن من العثور على أي نتائج تطابق "${searchQuery}". جرب البحث بكلمات أخرى مثل "ISO" أو "هاسب" أو "تبريد".`
                : `We could not find anything matching "${searchQuery}". Try keywords like "ISO", "HACCP", or "Cold Chain".`
              }}
            </p>
            <button
              id="btn-cmd-show-all"
              type="button"
              class="px-3.5 py-1.5 text-xs font-bold rx-btn-outline cursor-pointer"
              @click="onCmdClearSearch"
            >
              {{ lang === 'ar' ? 'عرض كل السجلات' : 'Show All Records' }}
            </button>
          </div>

          <!-- POPULATED LIST OF INDEX ITEMS -->
          <div v-else class="space-y-1">
            <div
              v-for="item in filteredItems"
              :key="item.id"
              class="rounded-xl transition-all"
            >
              <!-- Direct Action Links (Phone, Mail, PDF/DOCX Download) -->
              <a
                v-if="isSpecialCmdLink(item.href)"
                :href="item.href"
                :download="item.href.endsWith('.pdf') || item.href.endsWith('.docx') ? '' : undefined"
                class="p-2.5 sm:p-3 rounded-xl flex items-center justify-between gap-3 text-start hover:bg-[var(--surface-alt)] transition-colors group cursor-pointer"
                @click="closeCommandModal"
              >
                <div class="flex items-center gap-3 min-w-0 flex-1">
                  <div class="w-8 h-8 rounded-lg bg-[var(--surface)] border rx-divider text-[var(--accent)] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-[var(--accent)] transition-all">
                    <svg v-if="item.icon === 'phone'" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                    <svg v-else-if="item.icon === 'cv'" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>
                    <svg v-else class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                  </div>

                  <div class="min-w-0 flex-1">
                    <div class="text-xs font-bold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors truncate">
                      {{ item.title }}
                    </div>
                    <div class="text-[11px] text-[var(--ink-muted)] truncate mt-0.5">
                      {{ item.subtitle }}
                    </div>
                  </div>
                </div>

                <div class="flex items-center gap-2 shrink-0">
                  <span class="hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-semibold bg-[var(--surface-alt)] text-[var(--ink-muted)] border border-[var(--border)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
                    {{ item.categoryLabel }}
                  </span>
                  <span
                    v-if="item.badge"
                    class="text-[10px] font-mono-code px-1.5 py-0.5 rounded bg-[var(--surface-alt)] border border-[var(--border)] text-[var(--ink-subtle)]"
                  >
                    {{ item.badge }}
                  </span>
                  <svg
                    :class="[
                      'w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--accent)] transition-transform shrink-0',
                      lang === 'ar' ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'
                    ]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="lang === 'ar' ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'" />
                  </svg>
                </div>
              </a>

              <!-- Internal SPA Route Navigation via ResuxLink -->
              <ResuxLink
                v-else
                :to="item.href"
                class="p-2.5 sm:p-3 rounded-xl flex items-center justify-between gap-3 text-start hover:bg-[var(--surface-alt)] transition-colors group cursor-pointer"
                @click="closeCommandModal"
              >
                <div class="flex items-center gap-3 min-w-0 flex-1">
                  <!-- Category Icon -->
                  <div class="w-8 h-8 rounded-lg bg-[var(--surface)] border rx-divider text-[var(--accent)] flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:border-[var(--accent)] transition-all">
                    <svg v-if="item.icon === 'home'" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
                    <svg v-else-if="item.icon === 'clipboard'" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /></svg>
                    <svg v-else-if="item.icon === 'book'" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
                    <svg v-else-if="item.icon === 'game'" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="2" /><path d="M6 12h4m-2-2v4m7-2h.01m3 0h.01" /></svg>
                    <svg v-else-if="item.icon === 'thermometer'" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" /></svg>
                    <svg v-else-if="item.icon === 'cv'" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>
                    <svg v-else-if="item.icon === 'shield'" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                    <svg v-else class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                  </div>

                  <div class="min-w-0 flex-1">
                    <div class="text-xs font-bold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors truncate">
                      {{ item.title }}
                    </div>
                    <div class="text-[11px] text-[var(--ink-muted)] truncate mt-0.5">
                      {{ item.subtitle }}
                    </div>
                  </div>
                </div>

                <div class="flex items-center gap-2 shrink-0">
                  <span
                    class="hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-semibold bg-[var(--surface-alt)] text-[var(--ink-muted)] border border-[var(--border)] group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]"
                  >
                    {{ item.categoryLabel }}
                  </span>
                  <span
                    v-if="item.badge"
                    class="text-[10px] font-mono-code px-1.5 py-0.5 rounded bg-[var(--surface-alt)] border border-[var(--border)] text-[var(--ink-subtle)]"
                  >
                    {{ item.badge }}
                  </span>
                  <svg
                    :class="[
                      'w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--accent)] transition-transform shrink-0',
                      lang === 'ar' ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'
                    ]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="lang === 'ar' ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'" />
                  </svg>
                </div>
              </ResuxLink>
            </div>
          </div>
        </div>

        <!-- Modal Footer with Keyboard Shortcuts and Result Counter -->
        <div class="p-3 sm:px-5 sm:py-2.5 border-t rx-divider bg-[var(--surface)] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--ink-muted)]">
          <div class="flex items-center gap-3">
            <span class="font-semibold">
              {{ lang === 'ar' ? `النتائج المتاحة: ${resultsCount}` : `Results: ${resultsCount}` }}
            </span>
          </div>

          <div class="hidden sm:flex items-center gap-3 text-[11px]">
            <span class="inline-flex items-center gap-1">
              <kbd class="px-1.5 py-0.5 rounded bg-[var(--surface-alt)] border border-[var(--border)] font-mono-code text-[10px]">↑↓</kbd>
              <span>{{ lang === 'ar' ? 'للتنقل' : 'Navigate' }}</span>
            </span>
            <span class="inline-flex items-center gap-1">
              <kbd class="px-1.5 py-0.5 rounded bg-[var(--surface-alt)] border border-[var(--border)] font-mono-code text-[10px]">↵</kbd>
              <span>{{ lang === 'ar' ? 'للاختيار' : 'Select' }}</span>
            </span>
            <span class="inline-flex items-center gap-1">
              <kbd class="px-1.5 py-0.5 rounded bg-[var(--surface-alt)] border border-[var(--border)] font-mono-code text-[10px]">Esc</kbd>
              <span>{{ lang === 'ar' ? 'للإغلاق' : 'Close' }}</span>
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Toast Notification Banner -->
    <div id="rx-toast" class="fixed bottom-5 end-5 z-50 hidden px-4 py-3 rx-card-static border-s-4 border-s-[var(--accent)] text-xs font-bold shadow-lg" role="status" aria-live="polite">
      <span id="rx-toast-text" />
    </div>

    <!-- Footer with Mahmoud Abdelrahman Credit & Portfolio Link -->
    <footer class="no-print border-t rx-divider bg-[var(--surface)] mt-16 py-8 px-4 sm:px-8 text-xs text-[var(--ink-muted)]">
      <div class="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div class="space-y-1">
          <div class="font-bold text-[var(--ink)]">{{ profile.footerPrimary }}</div>
          <div>{{ profile.footerLocation }}</div>
        </div>
        <div class="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
          <span>{{ lang === 'ar' ? 'تصميم وتطوير' : 'Crafted by' }}</span>
          <a
            href="https://mahmoudabdalrhmanmohamed.github.io/Portfolio/"
            target="_blank"
            rel="noopener noreferrer"
            class="font-bold text-[var(--accent)] underline underline-offset-4 hover:opacity-80 transition-opacity"
          >
            {{ lang === 'ar' ? 'محمود عبد الرحمن' : 'Mahmoud Abdelrahman' }}
          </a>
          <span class="opacity-50">•</span>
          <a
            href="https://github.com/MahmoudAbdalrhmanMohamed/resux"
            target="_blank"
            rel="noopener noreferrer"
            class="underline text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
          >
            Resux
          </a>
          <span class="opacity-50">•</span>
          <a
            href="https://alhussein-legal-chambers-portfolio.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            class="underline text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
          >
            {{ lang === 'ar' ? 'موقع الحسين المهني' : "Al Hussein's Legal Portfolio" }}
          </a>
        </div>
      </div>
    </footer>
  </div>
</template>
