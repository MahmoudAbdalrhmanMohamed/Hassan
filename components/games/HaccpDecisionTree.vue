<script setup lang="ts">
import { HACCP_SCENARIOS } from '../../composables/useHaccpGame'
import { normalizeLocale } from '../../composables/browserHelpers'

const i18n = useI18n()
const lang = computed(() => normalizeLocale(i18n.locale.value))

const currentScenarioIndex = ref(0)
const currentQuestionStep = ref<1 | 2 | 3 | 4>(1)
const userAnswers = ref<{ q1?: boolean; q2?: boolean; q3?: boolean; q4?: boolean }>({})
const completed = ref(false)
const score = ref(0)
const feedback = ref<{ success: boolean; outcome: 'CCP' | 'OPRP' | 'PRP'; messageAr: string; messageEn: string } | null>(null)

const currentScenario = computed(() => HACCP_SCENARIOS[currentScenarioIndex.value] || HACCP_SCENARIOS[0])

function finishScenario(derivedOutcome: 'CCP' | 'OPRP' | 'PRP', isCorrect: boolean) {
  completed.value = true
  if (isCorrect) {
    score.value += 25
  }
  feedback.value = {
    success: isCorrect,
    outcome: derivedOutcome,
    messageAr: isCorrect
      ? `إجابة صحيحة ومطابقة للمعايير! التصنيف المعتمد وفقاً لشجرة قرارات الكودكس هو (${currentScenario.value.correctOutcome}). ${currentScenario.value.explanationAr}`
      : `النتيجة المشتقة هي (${derivedOutcome}) بينما التصنيف المعتمد للصناعة هو (${currentScenario.value.correctOutcome}). ${currentScenario.value.explanationAr}`,
    messageEn: isCorrect
      ? `Correct and compliant! Validated classification according to the Codex decision tree is (${currentScenario.value.correctOutcome}). ${currentScenario.value.explanationEn}`
      : `Your derived outcome was (${derivedOutcome}), but the benchmark industry classification is (${currentScenario.value.correctOutcome}). ${currentScenario.value.explanationEn}`
  }
}

function answerQuestion(val: boolean) {
  if (completed.value) return

  if (currentQuestionStep.value === 1) {
    userAnswers.value.q1 = val
    if (!val) {
      finishScenario('PRP', false)
    } else {
      currentQuestionStep.value = 2
    }
  } else if (currentQuestionStep.value === 2) {
    userAnswers.value.q2 = val
    if (val) {
      finishScenario('CCP', currentScenario.value.correctOutcome === 'CCP')
    } else {
      currentQuestionStep.value = 3
    }
  } else if (currentQuestionStep.value === 3) {
    userAnswers.value.q3 = val
    if (!val) {
      finishScenario('PRP', currentScenario.value.correctOutcome === 'PRP')
    } else {
      currentQuestionStep.value = 4
    }
  } else if (currentQuestionStep.value === 4) {
    userAnswers.value.q4 = val
    if (val) {
      finishScenario('OPRP', currentScenario.value.correctOutcome === 'OPRP')
    } else {
      finishScenario('CCP', currentScenario.value.correctOutcome === 'CCP')
    }
  }
}

function selectScenario(index: number) {
  currentScenarioIndex.value = index
  currentQuestionStep.value = 1
  userAnswers.value = {}
  completed.value = false
  feedback.value = null
}

function onNextScenario() {
  currentScenarioIndex.value = (currentScenarioIndex.value + 1) % HACCP_SCENARIOS.length
  currentQuestionStep.value = 1
  userAnswers.value = {}
  completed.value = false
  feedback.value = null
}

function onResetGame() {
  currentScenarioIndex.value = 0
  currentQuestionStep.value = 1
  userAnswers.value = {}
  completed.value = false
  score.value = 0
  feedback.value = null
}
</script>

<template>
  <div class="space-y-6">
    <!-- Game Control & Score Bar -->
    <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b rx-divider">
      <div>
        <div class="flex items-center gap-2 flex-wrap">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold rx-badge-accent">
            <span>Codex Alimentarius CAC/GL 69</span>
          </span>
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rx-badge">
            <span>ISO 22000:2018 (Clause 8.5.4)</span>
          </span>
        </div>
        <h2 class="font-serif-editorial text-xl sm:text-2xl font-bold text-[var(--ink)] mt-1.5">
          {{ lang === 'ar' ? 'محاكي شجرة قرارات الهاسب (Codex Decision Tree)' : 'HACCP Decision Tree Simulator' }}
        </h2>
      </div>

      <div class="flex items-center gap-3 shrink-0 self-end sm:self-auto">
        <div class="px-4 py-2 rounded-xl border rx-divider bg-[var(--surface-alt)] text-center min-w-[5rem]">
          <span class="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)] block">{{ lang === 'ar' ? 'النقاط' : 'Score' }}</span>
          <span class="font-mono-code text-xl font-bold text-[var(--accent)]">{{ score }}</span>
        </div>
        <button
          type="button"
          class="px-3.5 py-2 text-xs font-semibold rx-btn-outline cursor-pointer"
          @click="onResetGame"
        >
          {{ lang === 'ar' ? 'إعادة البدء' : 'Reset' }}
        </button>
      </div>
    </div>

    <!-- Scenario Selector Pills -->
    <div class="space-y-2">
      <span class="text-xs font-bold text-[var(--ink-muted)] block">
        {{ lang === 'ar' ? 'اختر سيناريو خط التصنيع المراد تدقيقه:' : 'Select industrial process step to audit:' }}
      </span>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2" role="tablist" :aria-label="lang === 'ar' ? 'سيناريوهات خط التصنيع' : 'Process Scenarios'">
        <button
          v-for="(sc, idx) in HACCP_SCENARIOS"
          :key="sc.id"
          type="button"
          role="tab"
          :aria-selected="currentScenarioIndex === idx ? 'true' : 'false'"
          :class="currentScenarioIndex === idx
            ? 'p-2.5 text-start text-xs font-bold rounded-lg border-2 border-[var(--accent)] bg-[var(--surface-alt)] shadow-sm cursor-pointer'
            : 'p-2.5 text-start text-xs font-semibold rounded-lg border rx-divider bg-[var(--surface)] hover:border-[var(--accent)] cursor-pointer'"
          @click="selectScenario(idx)"
        >
          <div class="truncate text-[var(--ink)]">
            {{ idx + 1 }}. {{ lang === 'ar' ? sc.titleAr.split('(')[0] : sc.titleEn.split('(')[0] }}
          </div>
          <div class="text-[10px] text-[var(--ink-muted)] truncate mt-0.5">
            {{ lang === 'ar' ? sc.stepAr : sc.stepEn }}
          </div>
        </button>
      </div>
    </div>

    <!-- Active Scenario Dossier Card -->
    <div class="p-4 sm:p-5 rounded-xl border-s-4 border-s-[var(--accent)] bg-[var(--surface-alt)] border rx-divider space-y-2">
      <div class="flex items-center justify-between gap-2 flex-wrap">
        <span class="text-xs font-bold text-[var(--accent)]">
          {{ lang === 'ar' ? `السيناريو الحالي (${currentScenarioIndex + 1} من ${HACCP_SCENARIOS.length})` : `Scenario ${currentScenarioIndex + 1} of ${HACCP_SCENARIOS.length}` }}
        </span>
        <span class="text-xs font-mono-code font-bold text-[var(--ink-muted)]">
          {{ lang === 'ar' ? currentScenario.stepAr : currentScenario.stepEn }}
        </span>
      </div>
      <h3 class="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--ink)]">
        {{ lang === 'ar' ? currentScenario.titleAr : currentScenario.titleEn }}
      </h3>
      <div class="text-xs text-[var(--ink)] flex items-start gap-1.5 flex-wrap pt-1">
        <span class="font-bold text-[var(--accent-ochre, #9A3412)]">{{ lang === 'ar' ? 'الخطر المستهدف للدراسة:' : 'Target Hazard:' }}</span>
        <span class="font-semibold">{{ lang === 'ar' ? currentScenario.hazardAr : currentScenario.hazardEn }}</span>
      </div>
    </div>

    <!-- Decision Tree Progress Stepper -->
    <div class="p-3 sm:p-4 rounded-xl border rx-divider bg-[var(--surface)]">
      <div class="text-[11px] font-bold text-[var(--ink-muted)] mb-3 flex items-center justify-between">
        <span>{{ lang === 'ar' ? 'مسار الأسئلة لشجرة قرارات الكودكس (Codex Questions Flow):' : 'Codex Decision Tree Flow:' }}</span>
        <span class="font-mono-code font-bold text-[var(--accent)]">
          {{ completed ? (lang === 'ar' ? 'اكتمل التحليل' : 'Completed') : (lang === 'ar' ? `السؤال ${currentQuestionStep} من 4` : `Question ${currentQuestionStep} of 4`) }}
        </span>
      </div>

      <div class="grid grid-cols-4 gap-1.5 sm:gap-2 text-center text-xs">
        <div
          :class="[
            'p-2 rounded-lg border transition-all text-[11px] font-bold',
            currentQuestionStep === 1 && !completed ? 'border-[var(--accent)] bg-[var(--surface-alt)] text-[var(--accent)] ring-1 ring-[var(--accent)]' : '',
            currentQuestionStep > 1 || completed ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-300' : 'border-transparent text-[var(--ink-muted)] bg-[var(--surface-alt)]'
          ]"
        >
          <div class="font-mono-code">Q1</div>
          <div class="truncate text-[10px] mt-0.5">{{ lang === 'ar' ? 'تدابير وقائية' : 'Control Measures' }}</div>
        </div>

        <div
          :class="[
            'p-2 rounded-lg border transition-all text-[11px] font-bold',
            currentQuestionStep === 2 && !completed ? 'border-[var(--accent)] bg-[var(--surface-alt)] text-[var(--accent)] ring-1 ring-[var(--accent)]' : '',
            currentQuestionStep > 2 || (completed && userAnswers.q2 !== undefined) ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-300' : 'border-transparent text-[var(--ink-muted)] bg-[var(--surface-alt)]'
          ]"
        >
          <div class="font-mono-code">Q2</div>
          <div class="truncate text-[10px] mt-0.5">{{ lang === 'ar' ? 'تصميم مخصص' : 'Specific Design' }}</div>
        </div>

        <div
          :class="[
            'p-2 rounded-lg border transition-all text-[11px] font-bold',
            currentQuestionStep === 3 && !completed ? 'border-[var(--accent)] bg-[var(--surface-alt)] text-[var(--accent)] ring-1 ring-[var(--accent)]' : '',
            currentQuestionStep > 3 || (completed && userAnswers.q3 !== undefined) ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-300' : 'border-transparent text-[var(--ink-muted)] bg-[var(--surface-alt)]'
          ]"
        >
          <div class="font-mono-code">Q3</div>
          <div class="truncate text-[10px] mt-0.5">{{ lang === 'ar' ? 'تجاوز الحدود' : 'Excess Hazard' }}</div>
        </div>

        <div
          :class="[
            'p-2 rounded-lg border transition-all text-[11px] font-bold',
            currentQuestionStep === 4 && !completed ? 'border-[var(--accent)] bg-[var(--surface-alt)] text-[var(--accent)] ring-1 ring-[var(--accent)]' : '',
            completed && userAnswers.q4 !== undefined ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-300' : 'border-transparent text-[var(--ink-muted)] bg-[var(--surface-alt)]'
          ]"
        >
          <div class="font-mono-code">Q4</div>
          <div class="truncate text-[10px] mt-0.5">{{ lang === 'ar' ? 'خطوة لاحقة' : 'Subsequent Step' }}</div>
        </div>
      </div>
    </div>

    <!-- Active Question Interactive Surface -->
    <div v-if="!completed" class="p-6 sm:p-8 rounded-xl border rx-divider bg-[var(--surface)] shadow-sm space-y-6">
      <!-- Question 1 -->
      <div v-if="currentQuestionStep === 1" class="space-y-2">
        <span class="text-xs font-bold text-[var(--accent)] uppercase tracking-wider block">
          {{ lang === 'ar' ? 'السؤال الأول (Question 1)' : 'Codex Question 1' }}
        </span>
        <h4 class="font-serif-editorial text-xl sm:text-2xl font-bold text-[var(--ink)] leading-snug">
          {{ lang === 'ar' ? 'س1: هل توجد تدابير وقائية للتحكم في هذا الخطر في هذه الخطوة أو غيرها؟' : 'Q1: Do preventive control measures exist for this identified hazard?' }}
        </h4>
        <p class="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
          {{ lang === 'ar' ? 'إذا كانت الإجابة (لا)، يجب تعديل الخطوة أو العملية لتوفير إجراءات وقائية. إذا كانت (نعم)، ننتقل للسؤال التالي.' : 'If No, the step or product process must be redesigned to introduce preventive measures. If Yes, proceed to Q2.' }}
        </p>
      </div>

      <!-- Question 2 -->
      <div v-else-if="currentQuestionStep === 2" class="space-y-2">
        <span class="text-xs font-bold text-[var(--accent)] uppercase tracking-wider block">
          {{ lang === 'ar' ? 'السؤال الثاني (Question 2)' : 'Codex Question 2' }}
        </span>
        <h4 class="font-serif-editorial text-xl sm:text-2xl font-bold text-[var(--ink)] leading-snug">
          {{ lang === 'ar' ? 'س2: هل تم تصميم هذه الخطوة تحديداً للقضاء على الخطر أو تقليله لحد مقبول؟' : 'Q2: Is this step specifically designed to eliminate or reduce the likely occurrence of the hazard to an acceptable level?' }}
        </h4>
        <p class="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
          {{ lang === 'ar' ? 'إذا كانت الإجابة (نعم)، فهذه الخطوة تمثل نقطة تحكم حرجة (CCP). إذا كانت (لا)، ننتقل للسؤال الثالث.' : 'If Yes, this process step is definitively a Critical Control Point (CCP). If No, proceed to Q3.' }}
        </p>
      </div>

      <!-- Question 3 -->
      <div v-else-if="currentQuestionStep === 3" class="space-y-2">
        <span class="text-xs font-bold text-[var(--accent)] uppercase tracking-wider block">
          {{ lang === 'ar' ? 'السؤال الثالث (Question 3)' : 'Codex Question 3' }}
        </span>
        <h4 class="font-serif-editorial text-xl sm:text-2xl font-bold text-[var(--ink)] leading-snug">
          {{ lang === 'ar' ? 'س3: هل يمكن أن يحدث تلوث بهذا الخطر بما يتجاوز الحدود المقبولة أو يزداد إلى مستويات غير مقبولة؟' : 'Q3: Could contamination with the identified hazard occur in excess of acceptable levels or increase to unacceptable levels?' }}
        </h4>
        <p class="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
          {{ lang === 'ar' ? 'إذا كانت الإجابة (لا)، فالخطوة ليست CCP (بل تخضع لبرامج الـ PRP العامة). إذا كانت (نعم)، ننتقل للسؤال الرابع.' : 'If No, this step is not a CCP (managed via PRPs). If Yes, proceed to Q4.' }}
        </p>
      </div>

      <!-- Question 4 -->
      <div v-else-if="currentQuestionStep === 4" class="space-y-2">
        <span class="text-xs font-bold text-[var(--accent)] uppercase tracking-wider block">
          {{ lang === 'ar' ? 'السؤال الرابع (Question 4)' : 'Codex Question 4' }}
        </span>
        <h4 class="font-serif-editorial text-xl sm:text-2xl font-bold text-[var(--ink)] leading-snug">
          {{ lang === 'ar' ? 'س4: هل ستعمل خطوة لاحقة على إزالة الخطر المحدد أو تقليله إلى مستوى مقبول؟' : 'Q4: Will a subsequent step eliminate the identified hazard or reduce its occurrence to an acceptable level?' }}
        </h4>
        <p class="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
          {{ lang === 'ar' ? 'إذا كانت الإجابة (نعم)، فالخطوة ليست CCP (بل تدار كـ OPRP أو PRP). إذا كانت (لا)، فالخطوة تعتبر نقطة تحكم حرجة (CCP) حتمية.' : 'If Yes, not a CCP (managed via OPRP/PRP). If No, this step is a critical control point (CCP).' }}
        </p>
      </div>

      <!-- Yes / No Large Action Buttons -->
      <div class="grid grid-cols-2 gap-4 pt-2">
        <button
          type="button"
          class="px-6 py-3.5 text-sm font-bold rx-btn-primary flex items-center justify-center gap-2 cursor-pointer shadow-sm"
          @click="answerQuestion(true)"
        >
          <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
          <span>{{ lang === 'ar' ? 'نعم (Yes)' : 'Yes' }}</span>
        </button>

        <button
          type="button"
          class="px-6 py-3.5 text-sm font-bold rx-btn-outline flex items-center justify-center gap-2 cursor-pointer shadow-sm hover:border-red-500 hover:text-red-600"
          @click="answerQuestion(false)"
        >
          <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          <span>{{ lang === 'ar' ? 'لا (No)' : 'No' }}</span>
        </button>
      </div>
    </div>

    <!-- Scenario Outcome Dossier -->
    <div v-else class="p-6 sm:p-8 rounded-xl border-2 border-[var(--accent)] bg-[var(--surface)] shadow-md space-y-5">
      <div class="flex items-center justify-between gap-3 flex-wrap">
        <div class="flex items-center gap-2">
          <span
            :class="[
              'px-3 py-1 rounded-lg text-xs font-bold text-white',
              feedback?.success ? 'bg-emerald-600' : 'bg-rose-600'
            ]"
          >
            {{ feedback?.success ? (lang === 'ar' ? 'إجابة دقيقة ومطابقة' : 'Validated Result') : (lang === 'ar' ? 'نتيجة غير مطابقة' : 'Nonconformity') }}
          </span>

          <span
            :class="[
              'px-3 py-1 rounded-lg text-xs font-mono-code font-bold',
              feedback?.outcome === 'CCP' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200' :
              feedback?.outcome === 'OPRP' ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200' :
              'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200'
            ]"
          >
            {{ feedback?.outcome }}
          </span>
        </div>

        <span class="text-xs font-mono-code text-[var(--ink-muted)]">
          {{ lang === 'ar' ? 'معايير الهيئة القومية لسلامة الغذاء (NFSA)' : 'NFSA & ISO 22000 Aligned' }}
        </span>
      </div>

      <div class="space-y-2">
        <h4 class="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--ink)]">
          {{ lang === 'ar' ? `التصنيف الصناعي المعتمد: ${currentScenario.correctOutcome}` : `Validated Industry Classification: ${currentScenario.correctOutcome}` }}
        </h4>
        <p class="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
          {{ lang === 'ar' ? feedback?.messageAr : feedback?.messageEn }}
        </p>
      </div>

      <div class="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <button
          type="button"
          class="px-5 py-2.5 text-xs font-bold rx-btn-primary inline-flex items-center justify-center gap-2 cursor-pointer shadow-sm"
          @click="onNextScenario"
        >
          <span>{{ lang === 'ar' ? 'الانتقال إلى السيناريو التالي' : 'Next Scenario' }}</span>
          <svg class="w-4 h-4 shrink-0 rtl:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
        </button>

        <button
          type="button"
          class="px-4 py-2.5 text-xs font-semibold rx-btn-outline cursor-pointer"
          @click="selectScenario(currentScenarioIndex)"
        >
          {{ lang === 'ar' ? 'إعادة تدقيق هذا السيناريو' : 'Re-audit this step' }}
        </button>
      </div>
    </div>
  </div>
</template>
