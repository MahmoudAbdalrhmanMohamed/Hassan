<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue'
import { useQuickIndex } from '../composables/useQuickIndex'

const props = defineProps<{
  locale?: string
}>()

const activeLocale = computed(() => {
  const l: any = props.locale
  return (l && l.value !== undefined ? l.value : l) || 'ar'
})

const quickIndex = useQuickIndex(activeLocale as any)

const isOpen = computed(() => quickIndex.isOpen.value)
const searchQuery = computed({
  get: () => quickIndex.searchQuery.value,
  set: (val: string) => { quickIndex.searchQuery.value = val }
})
const activeCategory = computed(() => quickIndex.activeCategory.value)
const isLoading = computed(() => quickIndex.isLoading.value)
const isError = computed(() => quickIndex.isError.value)
const errorMessage = computed(() => quickIndex.errorMessage.value)
const focusedIndex = computed(() => quickIndex.focusedIndex.value)
const filteredItems = computed(() => quickIndex.filteredItems.value)
const resultsCount = computed(() => quickIndex.resultsCount.value)
const isEmpty = computed(() => quickIndex.isEmpty.value)

const searchInputRef = ref<HTMLInputElement | null>(null)

watch(isOpen, (val) => {
  if (val) {
    nextTick(() => {
      setTimeout(() => {
        if (searchInputRef.value) {
          searchInputRef.value.focus()
        }
      }, 50)
    })
  }
})

function onBackdropClick(event: any) {
  const target = event?.target as any
  if (!target) {
    onClose()
    return
  }
  if (target.id === 'rx-cmd-modal' || !target.closest?.('.rx-card-static')) {
    onClose()
  }
}

function onPanelClick(event: any) {
  if (event && event.stopPropagation) {
    event.stopPropagation()
  }
}

function onClose() {
  quickIndex.close()
}

function onRetry() {
  quickIndex.retry()
}

function onSearchInput(event: any) {
  const target = event?.target
  quickIndex.searchQuery.value = target ? target.value : ''
}

function clearSearch() {
  quickIndex.searchQuery.value = ''
  if (searchInputRef.value) {
    searchInputRef.value.focus()
  }
}

function isSpecialLink(href: string) {
  return href.startsWith('tel:') || href.startsWith('mailto:') || href.endsWith('.pdf') || href.endsWith('.docx')
}

function navigateToItem(href: string) {
  onClose()
  if (typeof window !== 'undefined') {
    if (isSpecialLink(href)) {
      window.location.href = href
    } else {
      try {
        navigateTo(href)
      } catch {
        window.location.href = href
      }
    }
  }
}

function onSelectCat(cat: 'ALL' | 'pages' | 'standards' | 'protocols' | 'games' | 'faq' | 'contact') {
  quickIndex.selectCategory(cat)
}

function handleKeyDown(e: any) {
  if (!isOpen.value) return

  if (e.key === 'Escape') {
    e.preventDefault()
    onClose()
    return
  }

  const items = filteredItems.value
  if (!items.length) return

  if (e.key === 'ArrowDown') {
    e.preventDefault()
    quickIndex.focusedIndex.value = (quickIndex.focusedIndex.value + 1) % items.length
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    quickIndex.focusedIndex.value = (quickIndex.focusedIndex.value - 1 + items.length) % items.length
  } else if (e.key === 'Enter') {
    e.preventDefault()
    const target = items[quickIndex.focusedIndex.value]
    if (target) {
      navigateToItem(target.href)
    }
  }
}
</script>

<template>
  <!-- Global Modal Root (Pure CSS Backdrop + Resux Declarative Control) -->
  <div
    v-if="isOpen"
    id="rx-cmd-modal"
    role="dialog"
    aria-modal="true"
    :aria-label="activeLocale === 'ar' ? 'فهرس البحث السريع في ملف الجودة' : 'Quick QA Portfolio Index'"
    class="fixed inset-0 z-50 flex items-start justify-center p-3 sm:p-6 sm:pt-20 bg-black/60 backdrop-blur-xs rx-modal-backdrop"
    @click="onBackdropClick"
    @keydown="handleKeyDown"
  >
    <div
      class="w-full max-w-2xl rounded-2xl border rx-divider bg-[var(--surface)] text-[var(--ink)] shadow-2xl overflow-hidden rx-modal-panel rx-card-static"
      @click="onPanelClick"
    >
      <!-- Top Search & Input Bar -->
      <div class="p-4 sm:p-5 border-b rx-divider bg-[var(--surface-alt)] flex items-center gap-3">
        <svg class="w-5 h-5 text-[var(--accent)] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8" stroke-width="2" />
          <path stroke-linecap="round" stroke-width="2" d="m21 21-4.35-4.35" />
        </svg>

        <input
          ref="searchInputRef"
          :value="searchQuery"
          type="text"
          :placeholder="activeLocale === 'ar' ? 'ابحث في الملف: معايير ISO، بروتوكولات HACCP، الألعاب، السيرة...' : 'Search ISO standards, HACCP protocols, games, ATS resume...'"
          class="w-full bg-transparent border-0 text-sm sm:text-base font-semibold focus:outline-none placeholder:text-[var(--ink-muted)] text-[var(--ink)]"
          autocomplete="off"
          autocorrect="off"
          autocapitalize="off"
          spellcheck="false"
          @input="onSearchInput"
        />

        <button
          v-if="searchQuery"
          id="btn-cmd-clear-search"
          type="button"
          class="p-1 rounded-lg text-xs font-semibold text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface)] transition-colors cursor-pointer"
          :title="activeLocale === 'ar' ? 'مسح البحث' : 'Clear search'"
          @click="clearSearch"
        >
          ✕
        </button>

        <button
          id="btn-cmd-close"
          type="button"
          class="px-2 py-1 rounded-lg border rx-divider text-xs font-mono-code text-[var(--ink-muted)] hover:bg-[var(--surface)] transition-colors cursor-pointer"
          :title="activeLocale === 'ar' ? 'إغلاق الفهرس (Esc)' : 'Close index (Esc)'"
          @click="onClose"
        >
          ESC
        </button>
      </div>

      <!-- Category Filter Pills Bar -->
      <div class="px-4 py-2.5 border-b rx-divider bg-[var(--surface)] flex items-center gap-1.5 overflow-x-auto text-xs no-scrollbar" role="tablist">
        <button
          type="button"
          role="tab"
          :aria-selected="activeCategory === 'ALL'"
          class="px-2.5 py-1 rounded-lg font-bold transition-colors whitespace-nowrap cursor-pointer text-xs"
          :class="activeCategory === 'ALL' ? 'bg-[var(--accent)] text-white shadow-xs' : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-alt)]'"
          @click="onSelectCat('ALL')"
        >
          {{ activeLocale === 'ar' ? 'الكل' : 'All' }}
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="activeCategory === 'pages'"
          class="px-2.5 py-1 rounded-lg font-bold transition-colors whitespace-nowrap cursor-pointer text-xs"
          :class="activeCategory === 'pages' ? 'bg-[var(--accent)] text-white shadow-xs' : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-alt)]'"
          @click="onSelectCat('pages')"
        >
          {{ activeLocale === 'ar' ? 'الصفحات' : 'Pages' }}
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="activeCategory === 'standards'"
          class="px-2.5 py-1 rounded-lg font-bold transition-colors whitespace-nowrap cursor-pointer text-xs"
          :class="activeCategory === 'standards' ? 'bg-[var(--accent)] text-white shadow-xs' : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-alt)]'"
          @click="onSelectCat('standards')"
        >
          {{ activeLocale === 'ar' ? 'المعايير (ISO)' : 'Standards' }}
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="activeCategory === 'protocols'"
          class="px-2.5 py-1 rounded-lg font-bold transition-colors whitespace-nowrap cursor-pointer text-xs"
          :class="activeCategory === 'protocols' ? 'bg-[var(--accent)] text-white shadow-xs' : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-alt)]'"
          @click="onSelectCat('protocols')"
        >
          {{ activeLocale === 'ar' ? 'البروتوكولات' : 'Protocols' }}
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="activeCategory === 'games'"
          class="px-2.5 py-1 rounded-lg font-bold transition-colors whitespace-nowrap cursor-pointer text-xs"
          :class="activeCategory === 'games' ? 'bg-[var(--accent)] text-white shadow-xs' : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-alt)]'"
          @click="onSelectCat('games')"
        >
          {{ activeLocale === 'ar' ? 'الألعاب (3)' : 'Games (3)' }}
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="activeCategory === 'faq'"
          class="px-2.5 py-1 rounded-lg font-bold transition-colors whitespace-nowrap cursor-pointer text-xs"
          :class="activeCategory === 'faq' ? 'bg-[var(--accent)] text-white shadow-xs' : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-alt)]'"
          @click="onSelectCat('faq')"
        >
          {{ activeLocale === 'ar' ? 'دليل الجودة' : 'QA Guide' }}
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="activeCategory === 'contact'"
          class="px-2.5 py-1 rounded-lg font-bold transition-colors whitespace-nowrap cursor-pointer text-xs"
          :class="activeCategory === 'contact' ? 'bg-[var(--accent)] text-white shadow-xs' : 'text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-alt)]'"
          @click="onSelectCat('contact')"
        >
          {{ activeLocale === 'ar' ? 'الاتصال والملفات' : 'Contact & CV' }}
        </button>
      </div>

      <!-- Results Container (Max Height Scrollable) -->
      <div class="max-h-[58vh] sm:max-h-[64vh] overflow-y-auto p-2 sm:p-3" role="listbox">
        <!-- 1. LOADING SKELETON STATE -->
        <div v-if="isLoading" class="space-y-2 p-2" aria-live="polite">
          <div v-for="n in 5" :key="n" class="p-3 rounded-xl border rx-divider bg-[var(--surface-alt)] animate-pulse flex items-center justify-between gap-3">
            <div class="flex items-center gap-3 w-full">
              <div class="w-8 h-8 rounded-lg bg-[var(--surface)] shrink-0"></div>
              <div class="space-y-1.5 w-full">
                <div class="h-3.5 bg-[var(--surface)] rounded w-1/3"></div>
                <div class="h-2.5 bg-[var(--surface)] rounded w-2/3"></div>
              </div>
            </div>
            <div class="w-16 h-4 bg-[var(--surface)] rounded shrink-0"></div>
          </div>
        </div>

        <!-- 2. ERROR STATE WITH RETRY -->
        <div
          v-else-if="isError"
          role="alert"
          class="p-6 rounded-xl border border-red-500/30 bg-red-500/10 text-center space-y-3"
        >
          <div class="w-10 h-10 rounded-full bg-red-500/20 text-red-600 flex items-center justify-center mx-auto">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div class="text-xs font-bold text-red-700 dark:text-red-300">
            {{ errorMessage }}
          </div>
          <button
            type="button"
            class="px-4 py-1.5 rounded-lg text-xs font-bold bg-red-600 text-white hover:bg-red-700 transition-colors cursor-pointer"
            @click="onRetry"
          >
            {{ activeLocale === 'ar' ? 'إعادة المحاولة' : 'Retry' }}
          </button>
        </div>

        <!-- 3. EMPTY STATE -->
        <div
          v-else-if="isEmpty"
          class="p-8 text-center space-y-3 text-[var(--ink-muted)]"
        >
          <div class="w-12 h-12 rounded-full bg-[var(--surface-alt)] border rx-divider text-[var(--ink-muted)] flex items-center justify-center mx-auto">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" stroke-width="2" />
              <path stroke-linecap="round" stroke-width="2" d="m21 21-4.35-4.35" />
            </svg>
          </div>
          <div class="font-serif-editorial font-bold text-base text-[var(--ink)]">
            {{ activeLocale === 'ar' ? 'لم يتم العثور على نتائج مطابقة' : 'No matching results found' }}
          </div>
          <p class="text-xs max-w-sm mx-auto leading-relaxed">
            {{ activeLocale === 'ar'
              ? 'جرّب البحث بكلمة أخرى مثل: ISO، هاسب، بسترة، تبريد، أو السيرة الذاتية.'
              : 'Try searching for: ISO, HACCP, Pasteurization, Cold Chain, or Resume.' }}
          </p>
          <div class="pt-2 flex items-center justify-center gap-2">
            <button
              v-if="searchQuery"
              id="btn-cmd-empty-clear"
              type="button"
              class="px-3.5 py-1.5 text-xs font-semibold rx-btn-outline rounded-lg cursor-pointer"
              @click="clearSearch"
            >
              {{ activeLocale === 'ar' ? 'مسح كلمة البحث' : 'Clear search query' }}
            </button>
            <button
              v-if="activeCategory !== 'ALL'"
              id="btn-cmd-empty-all"
              type="button"
              class="px-3.5 py-1.5 text-xs font-semibold rx-btn-primary rounded-lg cursor-pointer"
              @click="onSelectCat('ALL')"
            >
              {{ activeLocale === 'ar' ? 'عرض كافة الأقسام' : 'Show all categories' }}
            </button>
          </div>
        </div>

        <!-- 4. ACTIVE RESULTS LIST -->
        <div v-else class="space-y-1">
          <template v-for="(item, idx) in filteredItems" :key="item.id">
            <!-- External / Direct link (tel, mailto, pdf, docx) -->
            <a
              v-if="isSpecialLink(item.href)"
              :href="item.href"
              :target="item.href.endsWith('.pdf') || item.href.endsWith('.docx') ? '_blank' : undefined"
              rel="noopener"
              role="option"
              :aria-selected="idx === focusedIndex"
              class="group w-full text-start p-3 rounded-xl flex items-center justify-between gap-3 transition-colors border block cursor-pointer rx-divider bg-[var(--surface-elevated)] hover:bg-[var(--surface-alt)] hover:border-[var(--accent)] select-none"
              @click="onClose"
            >
              <div class="flex items-center gap-3 min-w-0">
                <div
                  class="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-xs transition-colors shadow-xs"
                  :class="idx === focusedIndex ? 'bg-[var(--accent)] text-white' : 'bg-[var(--surface)] text-[var(--accent)] border rx-divider'"
                >
                  <svg v-if="item.icon === 'home'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                  <svg v-else-if="item.icon === 'clipboard'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
                  <svg v-else-if="item.icon === 'shield'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                  <svg v-else-if="item.icon === 'game'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="2" stroke-width="2" /><path d="M6 12h4m-2-2v4m7-2h.01m3 0h.01" stroke-width="2" /></svg>
                  <svg v-else-if="item.icon === 'thermometer'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" /></svg>
                  <svg v-else-if="item.icon === 'book'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                  <svg v-else-if="item.icon === 'phone'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  <svg v-else-if="item.icon === 'cv'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                  <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <div class="truncate text-start">
                  <div class="text-xs sm:text-sm font-bold text-[var(--ink)] truncate leading-tight group-hover:text-[var(--accent)] transition-colors">
                    {{ item.title }}
                  </div>
                  <div class="text-[11px] text-[var(--ink-muted)] truncate mt-0.5">
                    {{ item.subtitle }}
                  </div>
                </div>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <span
                  class="hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-semibold"
                  :class="idx === focusedIndex ? 'bg-[var(--accent)] text-white' : 'bg-[var(--surface-alt)] text-[var(--ink-muted)] border rx-divider'"
                >
                  {{ item.categoryLabel }}
                </span>
                <span
                  v-if="item.badge"
                  class="text-[10px] font-mono-code px-1.5 py-0.5 rounded bg-[var(--surface-alt)] border rx-divider text-[var(--ink-muted)]"
                >
                  {{ item.badge }}
                </span>
                <svg
                  class="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--accent)] transition-transform shrink-0"
                  :class="activeLocale === 'ar' ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="activeLocale === 'ar' ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'" />
                </svg>
              </div>
            </a>

            <!-- Internal route via ResuxLink -->
            <ResuxLink
              v-else
              :to="item.href"
              role="option"
              :aria-selected="idx === focusedIndex"
              class="group w-full text-start p-3 rounded-xl flex items-center justify-between gap-3 transition-colors border block cursor-pointer rx-divider bg-[var(--surface-elevated)] hover:bg-[var(--surface-alt)] hover:border-[var(--accent)] select-none"
              @click="onClose"
            >
              <div class="flex items-center gap-3 min-w-0">
                <div
                  class="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-xs transition-colors shadow-xs"
                  :class="idx === focusedIndex ? 'bg-[var(--accent)] text-white' : 'bg-[var(--surface)] text-[var(--accent)] border rx-divider'"
                >
                  <svg v-if="item.icon === 'home'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                  <svg v-else-if="item.icon === 'clipboard'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
                  <svg v-else-if="item.icon === 'shield'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                  <svg v-else-if="item.icon === 'game'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="2" stroke-width="2" /><path d="M6 12h4m-2-2v4m7-2h.01m3 0h.01" stroke-width="2" /></svg>
                  <svg v-else-if="item.icon === 'thermometer'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" /></svg>
                  <svg v-else-if="item.icon === 'book'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                  <svg v-else-if="item.icon === 'phone'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  <svg v-else-if="item.icon === 'cv'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                  <svg v-else class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                </div>
                <div class="truncate text-start">
                  <div class="text-xs sm:text-sm font-bold text-[var(--ink)] truncate leading-tight group-hover:text-[var(--accent)] transition-colors">
                    {{ item.title }}
                  </div>
                  <div class="text-[11px] text-[var(--ink-muted)] truncate mt-0.5">
                    {{ item.subtitle }}
                  </div>
                </div>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <span
                  class="hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-semibold"
                  :class="idx === focusedIndex ? 'bg-[var(--accent)] text-white' : 'bg-[var(--surface-alt)] text-[var(--ink-muted)] border rx-divider'"
                >
                  {{ item.categoryLabel }}
                </span>
                <span
                  v-if="item.badge"
                  class="text-[10px] font-mono-code px-1.5 py-0.5 rounded bg-[var(--surface-alt)] border rx-divider text-[var(--ink-muted)]"
                >
                  {{ item.badge }}
                </span>
                <svg
                  class="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--accent)] transition-transform shrink-0"
                  :class="activeLocale === 'ar' ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="activeLocale === 'ar' ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'" />
                </svg>
              </div>
            </ResuxLink>
          </template>
        </div>
      </div>

      <!-- Modal Footer with Keyboard Shortcuts and Result Counter -->
      <div class="p-3 sm:px-5 sm:py-2.5 border-t rx-divider bg-[var(--surface)] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--ink-muted)]">
        <div class="flex items-center gap-3">
          <span class="font-semibold">
            {{ activeLocale === 'ar' ? `النتائج المتاحة: ${resultsCount}` : `Results: ${resultsCount}` }}
          </span>
        </div>

        <div class="hidden sm:flex items-center gap-3 text-[11px]">
          <span class="inline-flex items-center gap-1">
            <kbd class="px-1.5 py-0.5 rounded bg-[var(--surface-alt)] border rx-divider font-mono-code text-[10px]">↑↓</kbd>
            <span>{{ activeLocale === 'ar' ? 'للتنقل' : 'Navigate' }}</span>
          </span>
          <span class="inline-flex items-center gap-1">
            <kbd class="px-1.5 py-0.5 rounded bg-[var(--surface-alt)] border rx-divider font-mono-code text-[10px]">↵</kbd>
            <span>{{ activeLocale === 'ar' ? 'للاختيار' : 'Select' }}</span>
          </span>
          <span class="inline-flex items-center gap-1">
            <kbd class="px-1.5 py-0.5 rounded bg-[var(--surface-alt)] border rx-divider font-mono-code text-[10px]">Esc</kbd>
            <span>{{ activeLocale === 'ar' ? 'للإغلاق' : 'Close' }}</span>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>
