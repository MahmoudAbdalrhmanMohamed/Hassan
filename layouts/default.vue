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

onMounted(() => {
  const currentTheme = (readStoredPref(STORAGE_KEYS.theme, 'light') === 'dark' ? 'dark' : 'light') as 'light' | 'dark'
  const currentAccent = (readStoredPref(STORAGE_KEYS.accentKey, 'forest') || 'forest') as 'forest' | 'navy' | 'amber' | 'steel' | 'custom'
  const currentHex = readStoredPref(STORAGE_KEYS.customHex, '#1B4332') || '#1B4332'

  theme.value = currentTheme
  accentKey.value = currentAccent
  customHex.value = currentHex

  applyThemeAndAccent(currentTheme, currentAccent, currentHex)
})

function selectAccent(nextKey: 'forest' | 'navy' | 'amber' | 'steel') {
  accentKey.value = nextKey
  customHex.value = ACCENT_PRESETS[nextKey].light.accent
  saveStoredPref(STORAGE_KEYS.accentKey, nextKey)
  const currentTheme = readStoredPref(STORAGE_KEYS.theme, theme.value) === 'dark' ? 'dark' : 'light'
  theme.value = currentTheme
  applyThemeAndAccent(currentTheme, nextKey, customHex.value)
  showToast(lang.value === 'ar' ? 'تم تحديث وحفظ لون المظهر بنجاح' : 'Theme accent color updated and saved')
}

function onCustomColorInput(event: Event) {
  const target = event?.target as HTMLInputElement | null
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
    <!-- Top Action & Preferences Bar -->
    <div class="top-prefs-bar no-print">
      <div class="top-prefs-container">
        <div class="top-credentials">
          <span class="badge-credential">
            <svg class="icon-small" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <span>{{ profile.topBadge }}</span>
          </span>

          <a href="tel:+201143125143" class="badge-tel">
            <svg class="icon-small" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            <span dir="ltr">+20 114 312 5143</span>
          </a>
        </div>

        <div class="top-controls">
          <!-- Color Picker Swatches -->
          <div class="color-picker-group" role="group" :aria-label="profile.colorPickerLabel">
            <span class="color-picker-label">{{ profile.colorPickerLabel }}</span>
            <button
              type="button"
              :aria-label="lang === 'ar' ? 'أخضر نباتي' : 'Botanical Forest'"
              :title="lang === 'ar' ? 'أخضر نباتي' : 'Botanical Forest'"
              :class="accentKey === 'forest' ? 'swatch-dot active-swatch' : 'swatch-dot'"
              style="background-color: #1B4332;"
              @click="selectAccent('forest')"
            />
            <button
              type="button"
              :aria-label="lang === 'ar' ? 'كحلي جودة' : 'Quality Navy'"
              :title="lang === 'ar' ? 'كحلي جودة' : 'Quality Navy'"
              :class="accentKey === 'navy' ? 'swatch-dot active-swatch' : 'swatch-dot'"
              style="background-color: #0F2942;"
              @click="selectAccent('navy')"
            />
            <button
              type="button"
              :aria-label="lang === 'ar' ? 'كهرماني زراعي' : 'Harvest Amber'"
              :title="lang === 'ar' ? 'كهرماني زراعي' : 'Harvest Amber'"
              :class="accentKey === 'amber' ? 'swatch-dot active-swatch' : 'swatch-dot'"
              style="background-color: #9A3412;"
              @click="selectAccent('amber')"
            />
            <button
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
            <span>{{ lang === 'ar' ? (theme === 'light' ? 'المظهر الداكن' : 'المظهر الفاتح') : (theme === 'light' ? 'Dark Mode' : 'Light Mode') }}</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Main Navigation Header -->
    <header class="nav" role="banner">
      <div class="nav-container">
        <!-- Brand Group -->
        <ResuxLink :to="overviewHref" view-transition class="brand-group">
          <img
            src="/el-hassan-avatar.webp"
            alt="El Hassan Mohamed"
            class="brand-avatar"
            width="42"
            height="42"
            loading="eager"
            decoding="async"
          />
          <div class="brand-info">
            <span class="brand-name">{{ profile.name }}</span>
            <span class="brand-role">{{ profile.role }}</span>
          </div>
        </ResuxLink>

        <!-- Desktop Navigation Links -->
        <nav class="nav-links desktop-only" aria-label="Primary Navigation">
          <ResuxLink :to="overviewHref" view-transition :class="{ 'active-link': cleanPath === '/' }">{{ profile.nav[0]?.label || 'الرئيسية' }}</ResuxLink>
          <ResuxLink :to="proceduresHref" view-transition :class="{ 'active-link': cleanPath === '/procedures' }">{{ profile.nav[1]?.label || 'البروتوكولات' }}</ResuxLink>
          <ResuxLink :to="faqHref" view-transition :class="{ 'active-link': cleanPath === '/faq' }">{{ profile.nav[2]?.label || 'دليل الجودة' }}</ResuxLink>
          <ResuxLink :to="gamesHref" view-transition :class="{ 'active-link': cleanPath === '/games' }">
            <span class="nav-game-badge">
              <span>{{ profile.nav[3]?.label || 'مختبر الألعاب' }}</span>
              <span class="game-indicator-dot"></span>
            </span>
          </ResuxLink>
          <ResuxLink :to="cvHref" view-transition :class="{ 'active-link': cleanPath === '/cv' }">{{ profile.nav[4]?.label || 'السيرة الذاتية' }}</ResuxLink>
          <ResuxLink :to="contactHref" view-transition :class="{ 'active-link': cleanPath === '/contact' }">{{ profile.nav[5]?.label || 'تواصل' }}</ResuxLink>
        </nav>

        <!-- Desktop Action Buttons -->
        <div class="nav-actions desktop-only">
          <a :href="cvPdfLink" download class="btn-download-nav">
            <svg width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 16v-8m0 8l-3-3m3 3l3-3M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1"/>
            </svg>
            <span>PDF CV</span>
          </a>
          <a :href="cvDocxLink" download class="btn-docx-nav" title="Download Word (.DOCX) CV">
            <span>.DOCX</span>
          </a>
        </div>

        <!-- Mobile Menu Toggle Button -->
        <div class="mobile-nav-wrapper">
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

      <!-- Mobile Dropdown Navigation -->
      <div v-show="mobileMenuOpen" class="mobile-dropdown-menu" role="dialog" aria-label="Mobile Navigation Menu">
        <div class="mobile-nav-links">
          <ResuxLink :to="overviewHref" view-transition @click="closeMobileMenu">
            <span>{{ profile.nav[0]?.label || 'الرئيسية' }}</span>
          </ResuxLink>
          <ResuxLink :to="proceduresHref" view-transition @click="closeMobileMenu">
            <span>{{ profile.nav[1]?.label || 'بروتوكولات التفتيش' }}</span>
          </ResuxLink>
          <ResuxLink :to="faqHref" view-transition @click="closeMobileMenu">
            <span>{{ profile.nav[2]?.label || 'دليل الجودة (FAQ)' }}</span>
          </ResuxLink>
          <ResuxLink :to="gamesHref" view-transition @click="closeMobileMenu">
            <span>{{ profile.nav[3]?.label || 'مختبر الألعاب' }}</span>
          </ResuxLink>
          <ResuxLink :to="cvHref" view-transition @click="closeMobileMenu">
            <span>{{ profile.nav[4]?.label || 'السيرة الذاتية (ATS)' }}</span>
          </ResuxLink>
          <ResuxLink :to="contactHref" view-transition @click="closeMobileMenu">
            <span>{{ profile.nav[5]?.label || 'تواصل' }}</span>
          </ResuxLink>
        </div>

        <div class="mobile-actions-strip">
          <a :href="cvPdfLink" download class="btn-primary" style="flex: 1; text-align: center; justify-content: center;" @click="closeMobileMenu">
            <span>تحميل PDF</span>
          </a>
          <a :href="cvDocxLink" download class="btn-secondary" style="flex: 1; text-align: center; justify-content: center;" @click="closeMobileMenu">
            <span>تحميل Word</span>
          </a>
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
