<script setup lang="ts">
import { HAZARDS_POOL } from '../composables/useHazardSorterGame'
import { normalizeLocale } from '../composables/browserHelpers'

const i18n = useI18n()
const lang = computed(() => normalizeLocale(i18n.locale.value))

const currentIndex = ref(0)
const score = ref(0)
const streak = ref(0)
const bestStreak = ref(0)
const completed = ref(false)
const lastResult = ref<{ isCorrect: boolean; selected: 'biological' | 'chemical' | 'physical' | 'allergen'; item: any } | null>(null)

const totalItems = computed(() => HAZARDS_POOL.length)
const currentItem = computed(() => HAZARDS_POOL[currentIndex.value] || HAZARDS_POOL[0])
const progressPercentage = computed(() => Math.round(((currentIndex.value) / totalItems.value) * 100))

function onClassify(category: 'biological' | 'chemical' | 'physical' | 'allergen') {
  if (completed.value) return

  const item = currentItem.value
  const isCorrect = item.category === category

  if (isCorrect) {
    score.value += 10 + streak.value * 2
    streak.value += 1
    if (streak.value > bestStreak.value) {
      bestStreak.value = streak.value
    }
  } else {
    streak.value = 0
  }

  lastResult.value = {
    isCorrect,
    selected: category,
    item
  }

  if (currentIndex.value < totalItems.value - 1) {
    currentIndex.value += 1
  } else {
    completed.value = true
  }
}

function onRestartGame() {
  currentIndex.value = 0
  score.value = 0
  streak.value = 0
  completed.value = false
  lastResult.value = null
}
</script>

<template>
  <div class="space-y-6">
    <!-- Game Control & Score Bar -->
    <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b rx-divider">
      <div>
        <div class="flex items-center gap-2 flex-wrap">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold rx-badge-accent">
            <span>Codex Alimentarius HACCP</span>
          </span>
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rx-badge">
            <span>NFSA Food Safety Standards</span>
          </span>
        </div>
        <h2 class="font-serif-editorial text-xl sm:text-2xl font-bold text-[var(--ink)] mt-1.5">
          {{ lang === 'ar' ? 'تحدي فرز وتصنيف المخاطر الغذائية (Hazard Sorter)' : 'Food Safety Hazard Sorter Challenge' }}
        </h2>
      </div>

      <div class="flex items-center gap-2.5 shrink-0 self-end sm:self-auto">
        <div class="px-3.5 py-1.5 rounded-xl border rx-divider bg-[var(--surface-alt)] text-center min-w-[4.5rem]">
          <span class="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)] block">{{ lang === 'ar' ? 'النقاط' : 'Score' }}</span>
          <span class="font-mono-code text-lg font-bold text-[var(--accent)]">{{ score }}</span>
        </div>
        <div class="px-3.5 py-1.5 rounded-xl border rx-divider bg-[var(--surface-alt)] text-center min-w-[4.5rem]">
          <span class="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)] block">{{ lang === 'ar' ? 'التتابع' : 'Streak' }}</span>
          <span class="font-mono-code text-lg font-bold text-amber-600 inline-flex items-center justify-center gap-1">
            <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" /></svg>
            <span>{{ streak }}</span>
          </span>
        </div>
        <button
          type="button"
          class="px-3 py-1.5 text-xs font-semibold rx-btn-outline cursor-pointer"
          @click="onRestartGame"
        >
          {{ lang === 'ar' ? 'إعادة' : 'Reset' }}
        </button>
      </div>
    </div>

    <!-- Active Game Content -->
    <div v-if="!completed" class="space-y-5">
      <!-- Progress Bar -->
      <div class="space-y-1.5">
        <div class="flex justify-between items-center text-xs font-semibold text-[var(--ink-muted)]">
          <span>{{ lang === 'ar' ? `الخطر ${currentIndex + 1} من ${totalItems}` : `Hazard ${currentIndex + 1} of ${totalItems}` }}</span>
          <span class="font-mono-code">{{ progressPercentage }}%</span>
        </div>
        <div
          class="w-full h-2 rounded-full bg-[var(--surface-alt)] border rx-divider overflow-hidden"
          role="progressbar"
          :aria-valuenow="progressPercentage"
          aria-valuemin="0"
          aria-valuemax="100"
          :aria-label="lang === 'ar' ? 'نسبة إنجاز فرز المخاطر' : 'Hazard Sorter Progress'"
        >
          <div
            class="h-full bg-[var(--accent)] transition-all duration-300"
            :style="{ width: `${progressPercentage}%` }"
          ></div>
        </div>
      </div>

      <!-- Active Contaminant Dossier Card -->
      <div class="p-6 sm:p-8 rounded-xl border rx-divider bg-[var(--surface)] text-center shadow-sm space-y-3">
        <span class="text-xs font-bold text-[var(--accent)] uppercase tracking-wider block">
          {{ lang === 'ar' ? 'قم بتصنيف الخطر التالي فوراً وفق المعايير المعتمدة:' : 'Classify the following food hazard according to standard criteria:' }}
        </span>
        <h3 class="font-serif-editorial text-2xl sm:text-3xl font-bold text-[var(--ink)]">
          {{ lang === 'ar' ? currentItem.nameAr : currentItem.nameEn }}
        </h3>
        <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[var(--surface-alt)] border rx-divider text-xs text-[var(--ink)] max-w-xl mx-auto">
          <span class="font-bold text-[var(--ink-muted)]">{{ lang === 'ar' ? 'مصدر الدخول المحتمل:' : 'Ingress Source:' }}</span>
          <span>{{ lang === 'ar' ? currentItem.sourceAr : currentItem.sourceEn }}</span>
        </div>
      </div>

      <!-- 4 Classification Action Buttons -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <!-- Biological -->
        <button
          type="button"
          class="p-4 rounded-xl border-2 border-emerald-500/40 bg-emerald-50/50 dark:bg-emerald-950/20 hover:border-emerald-500 transition-all text-start cursor-pointer group shadow-sm"
          @click="onClassify('biological')"
        >
          <div class="flex items-center justify-between mb-2">
            <span class="w-9 h-9 rounded-lg bg-emerald-600/15 text-emerald-700 dark:text-emerald-300 flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="5" /><path d="M12 2v5M12 17v5M4.93 4.93l3.54 3.54M15.54 15.54l3.54 3.54M2 12h5M17 12h5M4.93 19.07l3.54-3.54M15.54 8.46l3.54-3.54" /></svg>
            </span>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-600 text-white">Bio</span>
          </div>
          <div class="font-bold text-sm text-[var(--ink)]">
            {{ lang === 'ar' ? 'خطر بيولوجي (حيوي)' : 'Biological Hazard' }}
          </div>
          <div class="text-[11px] text-[var(--ink-muted)] mt-1">
            {{ lang === 'ar' ? 'بكتيريا، فطريات، فيروسات' : 'Bacteria, Fungi, Viruses' }}
          </div>
        </button>

        <!-- Chemical -->
        <button
          type="button"
          class="p-4 rounded-xl border-2 border-blue-500/40 bg-blue-50/50 dark:bg-blue-950/20 hover:border-blue-500 transition-all text-start cursor-pointer group shadow-sm"
          @click="onClassify('chemical')"
        >
          <div class="flex items-center justify-between mb-2">
            <span class="w-9 h-9 rounded-lg bg-blue-600/15 text-blue-700 dark:text-blue-300 flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 3h6M10 3v5l-5 9a2 2 0 0 0 1.73 3h10.54A2 2 0 0 0 19 17l-5-9V3" /><path d="M7.5 14h9" /></svg>
            </span>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-600 text-white">Chem</span>
          </div>
          <div class="font-bold text-sm text-[var(--ink)]">
            {{ lang === 'ar' ? 'خطر كيميائي' : 'Chemical Hazard' }}
          </div>
          <div class="text-[11px] text-[var(--ink-muted)] mt-1">
            {{ lang === 'ar' ? 'متبقيات مبيدات، سموم، CIP' : 'Pesticides, Toxins, Cleaners' }}
          </div>
        </button>

        <!-- Physical -->
        <button
          type="button"
          class="p-4 rounded-xl border-2 border-amber-500/40 bg-amber-50/50 dark:bg-amber-950/20 hover:border-amber-500 transition-all text-start cursor-pointer group shadow-sm"
          @click="onClassify('physical')"
        >
          <div class="flex items-center justify-between mb-2">
            <span class="w-9 h-9 rounded-lg bg-amber-600/15 text-amber-700 dark:text-amber-300 flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>
            </span>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-600 text-white">Phys</span>
          </div>
          <div class="font-bold text-sm text-[var(--ink)]">
            {{ lang === 'ar' ? 'خطر فيزيائي' : 'Physical Hazard' }}
          </div>
          <div class="text-[11px] text-[var(--ink-muted)] mt-1">
            {{ lang === 'ar' ? 'زجاج، معادن، بلاستيك' : 'Glass, Metal, Plastic' }}
          </div>
        </button>

        <!-- Allergen -->
        <button
          type="button"
          class="p-4 rounded-xl border-2 border-rose-500/40 bg-rose-50/50 dark:bg-rose-950/20 hover:border-rose-500 transition-all text-start cursor-pointer group shadow-sm"
          @click="onClassify('allergen')"
        >
          <div class="flex items-center justify-between mb-2">
            <span class="w-9 h-9 rounded-lg bg-rose-600/15 text-rose-700 dark:text-rose-300 flex items-center justify-center group-hover:scale-110 transition-transform">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
            </span>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-600 text-white">Allergen</span>
          </div>
          <div class="font-bold text-sm text-[var(--ink)]">
            {{ lang === 'ar' ? 'مسبب للحساسية' : 'Food Allergen' }}
          </div>
          <div class="text-[11px] text-[var(--ink-muted)] mt-1">
            {{ lang === 'ar' ? 'فول سوداني، جلوتين، صويا' : 'Peanuts, Gluten, Soy' }}
          </div>
        </button>
      </div>

      <!-- Instant Learning & CAPA Action Strip -->
      <div v-if="lastResult" class="p-4 rounded-xl border rx-divider bg-[var(--surface-alt)] flex items-start gap-3 shadow-sm">
        <span
          :class="[
            'px-2.5 py-1 rounded text-xs font-bold shrink-0 text-white',
            lastResult.isCorrect ? 'bg-emerald-600' : 'bg-rose-600'
          ]"
        >
          {{ lastResult.isCorrect ? (lang === 'ar' ? 'أحسنت!' : 'Correct!') : (lang === 'ar' ? 'خطأ' : 'Wrong') }}
        </span>
        <div class="text-xs text-[var(--ink)] space-y-0.5">
          <div class="font-bold">
            {{ lang === 'ar' ? lastResult.item.nameAr : lastResult.item.nameEn }}:
          </div>
          <div class="text-[var(--ink-muted)]">
            <span class="font-semibold text-[var(--accent)]">{{ lang === 'ar' ? 'الإجراء الوقائي المعتمد (CAPA):' : 'Preventive Control (CAPA):' }}</span>
            {{ lang === 'ar' ? lastResult.item.preventionAr : lastResult.item.preventionEn }}
          </div>
        </div>
      </div>
    </div>

    <!-- Final Game Summary & Performance Review -->
    <div v-else class="p-8 rounded-xl border-2 border-[var(--accent)] bg-[var(--surface)] text-center space-y-5 shadow-lg">
      <div class="w-14 h-14 mx-auto rounded-full bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center">
        <svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" /><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" /><path d="M4 22h16" /><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" /><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" /><path d="M18 2H6v7a6 6 0 0 0 12 0V2z" /></svg>
      </div>
      <div class="space-y-1">
        <h3 class="font-serif-editorial text-2xl sm:text-3xl font-bold text-[var(--ink)]">
          {{ lang === 'ar' ? 'اكتمل تحدي فرز المخاطر بنجاح!' : 'Hazard Sorting Challenge Completed!' }}
        </h3>
        <p class="text-xs sm:text-sm text-[var(--ink-muted)] max-w-lg mx-auto leading-relaxed">
          {{ lang === 'ar'
            ? 'لقد اختبرت تصنيف كافة المخاطر البيولوجية والكيميائية والفيزيائية ومسببات الحساسية وفق متطلبات سلامة الغذاء.'
            : 'You have successfully evaluated all biological, chemical, physical, and allergen hazards under Food Safety standards.'
          }}
        </p>
      </div>

      <div class="grid grid-cols-2 gap-4 max-w-xs mx-auto">
        <div class="p-3 rounded-xl bg-[var(--surface-alt)] border rx-divider">
          <div class="text-xs text-[var(--ink-muted)]">{{ lang === 'ar' ? 'إجمالي النقاط' : 'Final Score' }}</div>
          <div class="font-mono-code text-2xl font-bold text-[var(--accent)]">{{ score }}</div>
        </div>
        <div class="p-3 rounded-xl bg-[var(--surface-alt)] border rx-divider">
          <div class="text-xs text-[var(--ink-muted)]">{{ lang === 'ar' ? 'أعلى تتابع' : 'Best Streak' }}</div>
          <div class="font-mono-code text-2xl font-bold text-amber-600 inline-flex items-center justify-center gap-1">
            <svg class="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" /></svg>
            <span>{{ bestStreak }}</span>
          </div>
        </div>
      </div>

      <div class="pt-2">
        <button
          type="button"
          class="px-6 py-3 text-xs font-bold rx-btn-primary cursor-pointer shadow-sm"
          @click="onRestartGame"
        >
          {{ lang === 'ar' ? 'إعادة التحدي مرة أخرى' : 'Retake Challenge' }}
        </button>
      </div>
    </div>
  </div>
</template>
