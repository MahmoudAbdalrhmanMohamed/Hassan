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
  <div class="shell">
    <a href="#main-content" class="skip-to-content">
      {{ lang === 'ar' ? 'الانتقال إلى المحتوى الرئيسي' : 'Skip to main content' }}
    </a>

    <!-- Clean Top Credentials & Preferences Bar -->
    <div class="top-prefs-bar no-print">
      <div class="top-prefs-container">
        <!-- Start: Credentials & Phone -->
        <div class="top-credentials">
          <span class="badge-credential">
            <span class="live-status-pulse"></span>
            <span>{{ profile.topBadge }}</span>
          </span>

          <a href="tel:+201143125143" class="badge-tel" :title="lang === 'ar' ? 'اتصال هاتف مباشر' : 'Direct Phone'">
            <svg class="icon-small" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            <span dir="ltr">+20 114 312 5143</span>
          </a>
        </div>

        <!-- End: Color Swatches, Language Switcher, Theme Switcher -->
        <div class="top-controls">
          <!-- Color Picker Swatches -->
          <div class="color-picker-group" role="group" :aria-label="profile.colorPickerLabel">
            <span class="color-picker-label">{{ profile.colorPickerLabel }}</span>
            <button
              id="swatch-forest"
              type="button"
              :aria-label="lang === 'ar' ? 'أخضر زراعي' : 'Botanical Forest'"
              :title="lang === 'ar' ? 'أخضر زراعي' : 'Botanical Forest'"
              :class="accentKey === 'forest' ? 'swatch-dot active-swatch' : 'swatch-dot'"
              style="background-color: #1B4332;"
              @click="selectAccent('forest')"
            />
            <button
              id="swatch-navy"
              type="button"
              :aria-label="lang === 'ar' ? 'كحلي جودة' : 'Quality Navy'"
              :title="lang === 'ar' ? 'كحلي جودة' : 'Quality Navy'"
              :class="accentKey === 'navy' ? 'swatch-dot active-swatch' : 'swatch-dot'"
              style="background-color: #0F2942;"
              @click="selectAccent('navy')"
            />
            <button
              id="swatch-amber"
              type="button"
              :aria-label="lang === 'ar' ? 'كهرماني محصول' : 'Harvest Amber'"
              :title="lang === 'ar' ? 'كهرماني محصول' : 'Harvest Amber'"
              :class="accentKey === 'amber' ? 'swatch-dot active-swatch' : 'swatch-dot'"
              style="background-color: #9A3412;"
              @click="selectAccent('amber')"
            />
            <button
              id="swatch-steel"
              type="button"
              :aria-label="lang === 'ar' ? 'رمادي صناعي' : 'Slate Steel'"
              :title="lang === 'ar' ? 'رمادي صناعي' : 'Slate Steel'"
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
              class="custom-color-input"
              @input="onCustomColorInput"
            />
          </div>

          <!-- Language Switcher -->
          <ResuxLink
            id="btn-lang-switch"
            :to="switchLangHref"
            view-transition
            class="btn-lang-toggle"
            :title="lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'"
          >
            <svg class="icon-small" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="2" y1="12" x2="22" y2="12" />
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
            <span>{{ lang === 'ar' ? 'English' : 'العربية' }}</span>
          </ResuxLink>

          <!-- Theme Dark/Light Toggle -->
          <button
            type="button"
            class="btn-theme-toggle"
            :title="lang === 'ar' ? 'تبديل المظهر' : 'Toggle Theme'"
            @click="toggleTheme"
          >
            <svg v-if="theme === 'light'" class="icon-small" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
            <svg v-else class="icon-small" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
            <span id="btn-theme-text">{{ lang === 'ar' ? (theme === 'light' ? 'المظهر الداكن' : 'المظهر الفاتح') : (theme === 'light' ? 'Dark Mode' : 'Light Mode') }}</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Clean Two-Tier Sticky Header -->
    <header class="nav no-print" role="banner">
      <div class="nav-container">
        <!-- Tier 1: Brand Info & Desktop Action Buttons -->
        <div class="nav-main-row">
          <ResuxLink :to="overviewHref" view-transition class="brand-group">
            <img
              src="/el-hassan-avatar.webp"
              :alt="profile.name"
              class="brand-avatar"
              width="46"
              height="46"
              loading="eager"
              decoding="async"
            />
            <div class="brand-info">
              <div class="brand-name-wrap">
                <span class="brand-name">{{ profile.name }}</span>
                <span class="brand-badge-pill">{{ profile.degreeBadge }}</span>
              </div>
              <p class="brand-role">{{ profile.role }}</p>
            </div>
          </ResuxLink>

          <!-- Desktop Action Buttons -->
          <div class="nav-actions desktop-only">
            <a :href="cvPdfLink" download class="btn-download-nav">
              <svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 16v-8m0 8l-3-3m3 3l3-3M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1"/>
              </svg>
              <span>{{ lang === 'ar' ? 'تحميل PDF' : 'Download PDF' }}</span>
            </a>
            <a :href="cvDocxLink" download class="btn-docx-nav" :title="lang === 'ar' ? 'تحميل بصيغة Word' : 'Download Word .DOCX'">
              <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
              </svg>
              <span>DOCX</span>
            </a>
            <ResuxLink :to="contactHref" view-transition class="btn-contact-nav">
              <span>{{ profile.btnContact || (lang === 'ar' ? 'تواصل مباشر' : 'Contact') }}</span>
            </ResuxLink>
          </div>

          <!-- Mobile Controls (CV + Hamburger) -->
          <div class="mobile-nav-wrapper mobile-only">
            <a :href="cvPdfLink" download class="btn-download-nav-compact" aria-label="Download CV (PDF)">
              <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 16v-8m0 8l-3-3m3 3l3-3M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1"/>
              </svg>
              <span>CV</span>
            </a>

            <button
              type="button"
              class="mobile-hamburger-btn"
              :aria-expanded="mobileMenuOpen"
              aria-label="Toggle navigation menu"
              @click="toggleMobileMenu"
            >
              <svg v-if="!mobileMenuOpen" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <line x1="4" y1="6" x2="20" y2="6"/>
                <line x1="4" y1="12" x2="20" y2="12"/>
                <line x1="4" y1="18" x2="20" y2="18"/>
              </svg>
              <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- Tier 2: 6-Column Navigation Pill Grid (Desktop only) -->
        <nav id="primary-desktop-nav" class="nav-pills-row desktop-only" :aria-label="lang === 'ar' ? 'التنقل الرئيسي' : 'Primary Navigation'">
          <ResuxLink :to="overviewHref" view-transition :class="['nav-pill', { 'active-link': cleanPath === '/' }]">
            <svg class="pill-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
            <span>{{ profile.nav[0]?.label || (lang === 'ar' ? 'الرئيسية' : 'Overview') }}</span>
          </ResuxLink>

          <ResuxLink :to="proceduresHref" view-transition :class="['nav-pill', { 'active-link': cleanPath === '/procedures' }]">
            <svg class="pill-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
            </svg>
            <span>{{ profile.nav[1]?.label || (lang === 'ar' ? 'بروتوكولات التفتيش' : 'Protocols') }}</span>
          </ResuxLink>

          <ResuxLink :to="faqHref" view-transition :class="['nav-pill', { 'active-link': cleanPath === '/faq' }]">
            <svg class="pill-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/>
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
              <line x1="12" y1="17" x2="12.01" y2="17"/>
            </svg>
            <span>{{ profile.nav[2]?.label || (lang === 'ar' ? 'دليل الجودة (FAQ)' : 'QA Guide') }}</span>
          </ResuxLink>

          <ResuxLink :to="gamesHref" view-transition :class="['nav-pill', { 'active-link': cleanPath === '/games' }]">
            <svg class="pill-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="2" y="6" width="20" height="12" rx="2"/>
              <path d="M6 12h4m-2-2v4m7-2h.01m3 0h.01"/>
            </svg>
            <span class="inline-flex items-center gap-1.5">
              <span>{{ profile.nav[3]?.label || (lang === 'ar' ? 'مختبر الألعاب' : 'QA Lab Games') }}</span>
              <span class="game-indicator-dot"></span>
            </span>
          </ResuxLink>

          <ResuxLink :to="cvHref" view-transition :class="['nav-pill', { 'active-link': cleanPath === '/cv' }]">
            <svg class="pill-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
            </svg>
            <span>{{ profile.nav[4]?.label || (lang === 'ar' ? 'السيرة الذاتية (ATS)' : 'ATS Resume') }}</span>
          </ResuxLink>

          <ResuxLink :to="contactHref" view-transition :class="['nav-pill', { 'active-link': cleanPath === '/contact' }]">
            <svg class="pill-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            <span>{{ profile.nav[5]?.label || (lang === 'ar' ? 'تواصل' : 'Contact') }}</span>
          </ResuxLink>
        </nav>

        <!-- Mobile Dropdown Navigation (v-if prevents SSR leakage!) -->
        <div v-if="mobileMenuOpen" id="mobile-nav-drawer" class="mobile-dropdown-menu" role="dialog" aria-label="Mobile Navigation Menu">
          <div class="mobile-nav-grid">
            <ResuxLink :to="overviewHref" view-transition :class="['mobile-pill', { 'active-link': cleanPath === '/' }]" @click="closeMobileMenu">
              {{ profile.nav[0]?.label || (lang === 'ar' ? 'الرئيسية' : 'Overview') }}
            </ResuxLink>
            <ResuxLink :to="proceduresHref" view-transition :class="['mobile-pill', { 'active-link': cleanPath === '/procedures' }]" @click="closeMobileMenu">
              {{ profile.nav[1]?.label || (lang === 'ar' ? 'بروتوكولات التفتيش' : 'Protocols') }}
            </ResuxLink>
            <ResuxLink :to="faqHref" view-transition :class="['mobile-pill', { 'active-link': cleanPath === '/faq' }]" @click="closeMobileMenu">
              {{ profile.nav[2]?.label || (lang === 'ar' ? 'دليل الجودة (FAQ)' : 'QA Guide') }}
            </ResuxLink>
            <ResuxLink :to="gamesHref" view-transition :class="['mobile-pill', { 'active-link': cleanPath === '/games' }]" @click="closeMobileMenu">
              {{ profile.nav[3]?.label || (lang === 'ar' ? 'مختبر الألعاب' : 'QA Lab Games') }}
            </ResuxLink>
            <ResuxLink :to="cvHref" view-transition :class="['mobile-pill', { 'active-link': cleanPath === '/cv' }]" @click="closeMobileMenu">
              {{ profile.nav[4]?.label || (lang === 'ar' ? 'السيرة الذاتية (ATS)' : 'ATS Resume') }}
            </ResuxLink>
            <ResuxLink :to="contactHref" view-transition :class="['mobile-pill', { 'active-link': cleanPath === '/contact' }]" @click="closeMobileMenu">
              {{ profile.nav[5]?.label || (lang === 'ar' ? 'تواصل' : 'Contact') }}
            </ResuxLink>
          </div>

          <div class="mobile-actions-strip">
            <a :href="cvPdfLink" download class="btn-primary" style="flex: 1; text-align: center; justify-content: center;" @click="closeMobileMenu">
              <span>{{ lang === 'ar' ? 'تحميل PDF' : 'Download PDF' }}</span>
            </a>
            <a :href="cvDocxLink" download class="btn-secondary" style="flex: 1; text-align: center; justify-content: center;" @click="closeMobileMenu">
              <span>Word (.DOCX)</span>
            </a>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content Slot -->
    <main id="main-content" class="content-shell">
      <slot />
    </main>

    <!-- Professional Footer -->
    <footer class="footer" role="contentinfo">
      <div class="footer-container">
        <div class="footer-brand">
          <p class="footer-name"><strong>{{ profile.name }}</strong></p>
          <p class="footer-degree">{{ profile.degreeBadge }}</p>
          <p class="footer-role">{{ profile.role }}</p>
        </div>
        <div class="footer-links">
          <ResuxLink :to="overviewHref" view-transition>{{ profile.nav[0]?.label || 'الرئيسية' }}</ResuxLink>
          <span>•</span>
          <ResuxLink :to="proceduresHref" view-transition>{{ profile.nav[1]?.label || 'البروتوكولات' }}</ResuxLink>
          <span>•</span>
          <ResuxLink :to="faqHref" view-transition>{{ profile.nav[2]?.label || 'دليل الجودة' }}</ResuxLink>
          <span>•</span>
          <ResuxLink :to="gamesHref" view-transition>{{ profile.nav[3]?.label || 'مختبر الألعاب' }}</ResuxLink>
          <span>•</span>
          <ResuxLink :to="cvHref" view-transition>{{ profile.nav[4]?.label || 'السيرة الذاتية' }}</ResuxLink>
          <span>•</span>
          <ResuxLink :to="contactHref" view-transition>{{ profile.nav[5]?.label || 'تواصل' }}</ResuxLink>
        </div>
        <div class="footer-copy">
          <p>{{ lang === 'ar' ? 'جميع الحقوق محفوظة © 2024–2026 الحسن محمد عبد اللاه' : 'All Rights Reserved © 2024–2026 El Hassan Mohamed' }}</p>
        </div>
      </div>
    </footer>
  </div>
</template>
