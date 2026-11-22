<script setup lang="ts">
import { HASSAN_DATA } from '../composables/portfolioContent'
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

useHead({
  link: [
    { rel: 'modulepreload', href: '/__resux/handlers/m3.mjs' }
  ]
})

const theme = ref<'light' | 'dark'>('light')
const accentKey = ref<'forest' | 'navy' | 'amber' | 'steel' | 'custom'>('forest')
const customHex = ref('#1B4332')
const mobileMenuOpen = ref(false)

function selectAccent(nextKey: 'forest' | 'navy' | 'amber' | 'steel') {
  accentKey.value = nextKey
  customHex.value = ACCENT_PRESETS[nextKey].light.accent
  saveStoredPref(STORAGE_KEYS.accentKey, nextKey)
  const currentTheme = readStoredPref(STORAGE_KEYS.theme, theme.value) === 'dark' ? 'dark' : 'light'
  theme.value = currentTheme
  applyThemeAndAccent(currentTheme, nextKey, customHex.value)
  showToast(lang.value === 'ar' ? 'تم تحديث وحفظ لون المظهر بنجاح' : 'Theme accent color updated and saved')
}

function onCustomColorInput(event: any) {
  const target = event?.target
  const hex = target?.value || ''
  if (!hex) return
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
  mobileMenuOpen.value = !mobileMenuOpen.value
}

function closeMobileMenu() {
  mobileMenuOpen.value = false
}

const cvPdfLink = computed(() => lang.value === 'ar' ? '/El_Hassan_Mohamed_Arabic_CV.pdf' : '/El_Hassan_Mohamed_CV.pdf')
const cvDocxLink = computed(() => lang.value === 'ar' ? '/El_Hassan_Mohamed_Arabic_CV.docx' : '/El_Hassan_Mohamed_CV.docx')
</script>

<template>
  <div class="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
    <a href="#main-content" class="skip-to-content">
      {{ lang === 'ar' ? 'الانتقال إلى المحتوى الرئيسي' : 'Skip to main content' }}
    </a>

    <!-- Clean Top Credentials & Preferences Bar -->
    <div class="no-print border-b rx-divider bg-[var(--surface-alt)] py-2 text-xs">
      <div class="max-w-6xl mx-auto px-4 sm:px-8 flex items-center justify-between gap-4 flex-wrap">
        <!-- Start: Credentials & Phone -->
        <div class="flex items-center gap-2 flex-wrap">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rx-badge font-bold text-[11px]">
            <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>{{ profile.topBadge }}</span>
          </span>

          <a href="tel:+201143125143" class="inline-flex items-center gap-1.5 px-2.5 py-1 rx-badge font-mono-code text-[11px] hover:border-[var(--accent)] transition-colors" :aria-label="lang === 'ar' ? 'رقم الهاتف المباشر: +201143125143' : 'Direct phone number: +201143125143'">
            <svg class="w-3.5 h-3.5 text-[var(--accent)] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
            <span class="ltr-num font-semibold">+20 114 312 5143</span>
          </a>
        </div>

        <!-- End: Color Swatches, Language Switcher, Theme Switcher -->
        <div class="flex items-center gap-2 flex-wrap">
          <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border rx-divider bg-[var(--surface)]" role="group" :aria-label="profile.colorPickerLabel">
            <span class="text-[11px] font-semibold text-[var(--ink-muted)] me-1 hidden sm:inline">{{ profile.colorPickerLabel }}</span>
            <button
              id="swatch-forest"
              type="button"
              :aria-label="lang === 'ar' ? 'أخضر زراعي' : 'Botanical Forest'"
              :title="lang === 'ar' ? 'أخضر زراعي' : 'Botanical Forest'"
              :aria-pressed="accentKey === 'forest' ? 'true' : 'false'"
              :class="accentKey === 'forest' ? 'swatch-dot active-swatch' : 'swatch-dot'"
              style="background-color: #1B4332;"
              @click="selectAccent('forest')"
            />
            <button
              id="swatch-navy"
              type="button"
              :aria-label="lang === 'ar' ? 'كحلي جودة' : 'Quality Navy'"
              :title="lang === 'ar' ? 'كحلي جودة' : 'Quality Navy'"
              :aria-pressed="accentKey === 'navy' ? 'true' : 'false'"
              :class="accentKey === 'navy' ? 'swatch-dot active-swatch' : 'swatch-dot'"
              style="background-color: #0F2942;"
              @click="selectAccent('navy')"
            />
            <button
              id="swatch-amber"
              type="button"
              :aria-label="lang === 'ar' ? 'كهرماني محصول' : 'Harvest Amber'"
              :title="lang === 'ar' ? 'كهرماني محصول' : 'Harvest Amber'"
              :aria-pressed="accentKey === 'amber' ? 'true' : 'false'"
              :class="accentKey === 'amber' ? 'swatch-dot active-swatch' : 'swatch-dot'"
              style="background-color: #9A3412;"
              @click="selectAccent('amber')"
            />
            <button
              id="swatch-steel"
              type="button"
              :aria-label="lang === 'ar' ? 'رمادي صناعي' : 'Slate Steel'"
              :title="lang === 'ar' ? 'رمادي صناعي' : 'Slate Steel'"
              :aria-pressed="accentKey === 'steel' ? 'true' : 'false'"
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
            view-transition
            class="px-3 py-1.5 text-xs font-bold rx-btn-primary inline-flex items-center gap-1.5"
            :aria-label="lang === 'ar' ? 'Switch interface language to English' : 'التبديل إلى واجهة اللغة العربية'"
            :title="lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'"
          >
            <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
            <span>{{ lang === 'ar' ? 'English' : 'العربية' }}</span>
          </ResuxLink>

          <button
            type="button"
            class="px-2.5 py-1.5 text-xs font-semibold rx-btn-outline inline-flex items-center gap-1.5"
            :aria-label="lang === 'ar' ? (theme === 'light' ? 'تفعيل المظهر الداكن' : 'تفعيل المظهر الفاتح') : (theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode')"
            :title="lang === 'ar' ? 'تبديل المظهر' : 'Toggle Theme'"
            @click="toggleTheme"
          >
            <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
            <span id="btn-theme-text">{{ lang === 'ar' ? (theme === 'light' ? 'المظهر الداكن' : 'المظهر الفاتح') : (theme === 'light' ? 'Dark Mode' : 'Light Mode') }}</span>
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
              view-transition
              class="w-12 h-12 rounded-full overflow-hidden border-2 border-[var(--accent)] shrink-0 shadow-sm hover:scale-105 transition-transform bg-[var(--surface-alt)]"
              :aria-label="profile.name"
            >
              <img
                src="/el-hassan-portrait.webp"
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
                {{ lang === 'ar' ? 'أخصائي توكيد وجودة الأغذية وسلامة الغذاء (QA/QC) • معتمد في ISO 22000 و HACCP' : 'Food Safety & QA/QC Specialist • ISO 22000 & HACCP Certified' }}
              </div>
            </div>
          </div>

          <div class="flex items-center gap-2 shrink-0">
            <!-- Desktop Action Button: Single, Prestigious Direct Contact CTA (Matches Hussein's Header) -->
            <ResuxLink
              :to="contactHref"
              view-transition
              class="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rx-btn-primary shadow-sm"
            >
              <svg class="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
              <span>{{ profile.btnContact || (lang === 'ar' ? 'تواصل مباشر' : 'Contact Directly') }}</span>
            </ResuxLink>

            <button
              type="button"
              :aria-expanded="mobileMenuOpen ? 'true' : 'false'"
              aria-controls="mobile-nav-drawer"
              class="lg:hidden px-3 py-2 text-xs font-bold rx-btn-outline inline-flex items-center gap-2 cursor-pointer"
              @click="toggleMobileMenu"
            >
              <span class="font-mono-code text-sm">{{ mobileMenuOpen ? '✕' : '☰' }}</span>
              <span>{{ lang === 'ar' ? 'القائمة' : 'Menu' }}</span>
            </button>
          </div>
        </div>

        <!-- Tier 2: 6-Column Navigation Pill Grid (Desktop only) -->
        <nav id="primary-desktop-nav" class="hidden lg:grid grid-cols-6 gap-1.5 py-2 border-t rx-divider" :aria-label="lang === 'ar' ? 'التنقل الرئيسي' : 'Primary Navigation'">
          <ResuxLink :to="overviewHref" view-transition :aria-current="cleanPath === '/' ? 'page' : undefined" :class="cleanPath === '/' ? 'rx-nav-pill rx-nav-active' : 'rx-nav-pill'">
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
            <span>{{ lang === 'ar' ? 'الرئيسية' : 'Overview' }}</span>
          </ResuxLink>

          <ResuxLink :to="proceduresHref" view-transition :aria-current="cleanPath === '/procedures' ? 'page' : undefined" :class="cleanPath === '/procedures' ? 'rx-nav-pill rx-nav-active' : 'rx-nav-pill'">
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
            <span>{{ lang === 'ar' ? 'بروتوكولات التفتيش' : 'Protocols' }}</span>
          </ResuxLink>

          <ResuxLink :to="faqHref" view-transition :aria-current="cleanPath === '/faq' ? 'page' : undefined" :class="cleanPath === '/faq' ? 'rx-nav-pill rx-nav-active' : 'rx-nav-pill'">
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
            <span>{{ lang === 'ar' ? 'دليل الجودة' : 'QA Guide' }}</span>
          </ResuxLink>

          <ResuxLink :to="gamesHref" view-transition :aria-current="cleanPath === '/games' ? 'page' : undefined" :class="cleanPath === '/games' ? 'rx-nav-pill rx-nav-active' : 'rx-nav-pill'">
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 12h4m-2-2v4m7-2h.01m3 0h.01"/></svg>
            <span class="inline-flex items-center gap-1.5">
              <span>{{ lang === 'ar' ? 'مختبر الألعاب' : 'QA Lab Games' }}</span>
              <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </span>
          </ResuxLink>

          <ResuxLink :to="cvHref" view-transition :aria-current="cleanPath === '/cv' ? 'page' : undefined" :class="cleanPath === '/cv' ? 'rx-nav-pill rx-nav-active' : 'rx-nav-pill'">
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
            <span>{{ lang === 'ar' ? 'السيرة الذاتية' : 'ATS Resume' }}</span>
          </ResuxLink>

          <ResuxLink :to="contactHref" view-transition :aria-current="cleanPath === '/contact' ? 'page' : undefined" :class="cleanPath === '/contact' ? 'rx-nav-pill rx-nav-active' : 'rx-nav-pill'">
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            <span>{{ lang === 'ar' ? 'تواصل' : 'Contact' }}</span>
          </ResuxLink>
        </nav>

        <!-- Mobile Drawer Navigation -->
        <div v-if="mobileMenuOpen" id="mobile-nav-drawer" class="lg:hidden border-t rx-divider py-3 rx-accordion-body" role="dialog" aria-modal="true" aria-label="Mobile Navigation Menu">
          <div class="grid grid-cols-2 gap-2 mb-3">
            <ResuxLink :to="overviewHref" view-transition :aria-current="cleanPath === '/' ? 'page' : undefined" :class="cleanPath === '/' ? 'w-full text-start px-3 py-2 text-xs font-bold rx-badge-accent block' : 'w-full text-start px-3 py-2 text-xs font-semibold rx-btn-outline block'" @click="closeMobileMenu">
              {{ lang === 'ar' ? 'الرئيسية' : 'Overview' }}
            </ResuxLink>
            <ResuxLink :to="proceduresHref" view-transition :aria-current="cleanPath === '/procedures' ? 'page' : undefined" :class="cleanPath === '/procedures' ? 'w-full text-start px-3 py-2 text-xs font-bold rx-badge-accent block' : 'w-full text-start px-3 py-2 text-xs font-semibold rx-btn-outline block'" @click="closeMobileMenu">
              {{ lang === 'ar' ? 'بروتوكولات التفتيش' : 'Protocols' }}
            </ResuxLink>
            <ResuxLink :to="faqHref" view-transition :aria-current="cleanPath === '/faq' ? 'page' : undefined" :class="cleanPath === '/faq' ? 'w-full text-start px-3 py-2 text-xs font-bold rx-badge-accent block' : 'w-full text-start px-3 py-2 text-xs font-semibold rx-btn-outline block'" @click="closeMobileMenu">
              {{ lang === 'ar' ? 'دليل الجودة' : 'QA Guide' }}
            </ResuxLink>
            <ResuxLink :to="gamesHref" view-transition :aria-current="cleanPath === '/games' ? 'page' : undefined" :class="cleanPath === '/games' ? 'w-full text-start px-3 py-2 text-xs font-bold rx-badge-accent block' : 'w-full text-start px-3 py-2 text-xs font-semibold rx-btn-outline block'" @click="closeMobileMenu">
              {{ lang === 'ar' ? 'مختبر الألعاب' : 'QA Lab Games' }}
            </ResuxLink>
            <ResuxLink :to="cvHref" view-transition :aria-current="cleanPath === '/cv' ? 'page' : undefined" :class="cleanPath === '/cv' ? 'w-full text-start px-3 py-2 text-xs font-bold rx-badge-accent block' : 'w-full text-start px-3 py-2 text-xs font-semibold rx-btn-outline block'" @click="closeMobileMenu">
              {{ lang === 'ar' ? 'السيرة الذاتية' : 'ATS Resume' }}
            </ResuxLink>
            <ResuxLink :to="contactHref" view-transition :aria-current="cleanPath === '/contact' ? 'page' : undefined" :class="cleanPath === '/contact' ? 'w-full text-start px-3 py-2 text-xs font-bold rx-badge-accent block' : 'w-full text-start px-3 py-2 text-xs font-semibold rx-btn-outline block'" @click="closeMobileMenu">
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

    <!-- Toast Notification Banner -->
    <div id="rx-toast" class="fixed bottom-5 end-5 z-50 hidden px-4 py-3 rx-card-static border-s-4 border-s-[var(--accent)] text-xs font-bold shadow-lg" role="status" aria-live="polite">
      <span id="rx-toast-text" />
    </div>

    <!-- Footer -->
    <footer class="no-print border-t rx-divider bg-[var(--surface)] mt-16 py-8 px-4 sm:px-8 text-xs text-[var(--ink-muted)]" role="contentinfo">
      <div class="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div class="space-y-1">
          <div class="font-bold text-[var(--ink)]">{{ profile.name }}</div>
          <div>{{ profile.degreeBadge }} • {{ profile.role }}</div>
        </div>
        <div class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
          <ResuxLink :to="overviewHref" view-transition class="hover:text-[var(--accent)] transition-colors">{{ profile.nav[0]?.label || (lang === 'ar' ? 'الرئيسية' : 'Overview') }}</ResuxLink>
          <span class="opacity-50">•</span>
          <ResuxLink :to="proceduresHref" view-transition class="hover:text-[var(--accent)] transition-colors">{{ profile.nav[1]?.label || (lang === 'ar' ? 'بروتوكولات التفتيش' : 'Protocols') }}</ResuxLink>
          <span class="opacity-50">•</span>
          <ResuxLink :to="faqHref" view-transition class="hover:text-[var(--accent)] transition-colors">{{ profile.nav[2]?.label || (lang === 'ar' ? 'دليل الجودة' : 'FAQ') }}</ResuxLink>
          <span class="opacity-50">•</span>
          <ResuxLink :to="gamesHref" view-transition class="hover:text-[var(--accent)] transition-colors">{{ profile.nav[3]?.label || (lang === 'ar' ? 'مختبر الألعاب' : 'Games') }}</ResuxLink>
          <span class="opacity-50">•</span>
          <ResuxLink :to="cvHref" view-transition class="hover:text-[var(--accent)] transition-colors">{{ profile.nav[4]?.label || (lang === 'ar' ? 'السيرة الذاتية' : 'CV') }}</ResuxLink>
          <span class="opacity-50">•</span>
          <ResuxLink :to="contactHref" view-transition class="hover:text-[var(--accent)] transition-colors">{{ profile.nav[5]?.label || (lang === 'ar' ? 'تواصل' : 'Contact') }}</ResuxLink>
        </div>
      </div>
    </footer>
  </div>
</template>
