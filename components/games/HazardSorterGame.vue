<script setup lang="ts">
import { HAZARDS_POOL } from '../../composables/useHazardSorterGame'
import { normalizeLocale } from '../../composables/browserHelpers'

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
          <span class="font-mono-code text-lg font-bold text-amber-600">🔥 {{ streak }}</span>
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
            <span class="text-2xl group-hover:scale-110 transition-transform">🦠</span>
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
            <span class="text-2xl group-hover:scale-110 transition-transform">🧪</span>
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
            <span class="text-2xl group-hover:scale-110 transition-transform">⚙️</span>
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
            <span class="text-2xl group-hover:scale-110 transition-transform">⚠️</span>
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
      <div class="text-5xl">🏆</div>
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
          <div class="font-mono-code text-2xl font-bold text-amber-600">🔥 {{ bestStreak }}</div>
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
