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
const feedback = ref<{ success: boolean; outcome: string; messageAr: string; messageEn: string } | null>(null)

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
      ? `إجابة صحيحة! تصنيف الخطوة المعتمد هو (${currentScenario.value.correctOutcome}). ${currentScenario.value.explanationAr}`
      : `النتيجة المشتقة هي (${derivedOutcome}) بينما التصنيف المعتمد للصناعة هو (${currentScenario.value.correctOutcome}). ${currentScenario.value.explanationAr}`,
    messageEn: isCorrect
      ? `Correct! Validated industry classification is (${currentScenario.value.correctOutcome}). ${currentScenario.value.explanationEn}`
      : `Your derived outcome was (${derivedOutcome}), but the benchmark standard is (${currentScenario.value.correctOutcome}). ${currentScenario.value.explanationEn}`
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

function onAnswerTrue() {
  answerQuestion(true)
}

function onAnswerFalse() {
  answerQuestion(false)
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
  <div class="game-container" style="background: var(--bg-card); border: 1px solid var(--border-stone); border-radius: 1.25rem; padding: 1.75rem;">
    <!-- Game Header & Score Strip -->
    <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1.5rem; border-bottom: 1px solid var(--border-stone); padding-bottom: 1rem;">
      <div>
        <span class="pill-iso">{{ lang === 'ar' ? 'محاكي شجرة قرارات الهاسب' : 'HACCP Decision Tree Simulator' }}</span>
        <h3 style="font-size: 1.35rem; font-weight: 800; color: var(--text-ink); margin: 0.35rem 0 0 0;">
          {{ lang === 'ar' ? currentScenario.titleAr : currentScenario.titleEn }}
        </h3>
        <p style="font-size: 0.82rem; color: var(--text-muted); margin: 0.2rem 0 0 0;">
          {{ lang === 'ar' ? currentScenario.stepAr : currentScenario.stepEn }}
        </p>
      </div>

      <div style="display: flex; align-items: center; gap: 1rem;">
        <div style="background: var(--bg-paper); border: 1px solid var(--border-stone); border-radius: 0.75rem; padding: 0.5rem 1rem; text-align: center;">
          <span style="font-size: 0.7rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; display: block;">{{ lang === 'ar' ? 'النقاط' : 'Score' }}</span>
          <span style="font-size: 1.25rem; font-weight: 900; color: var(--accent);">{{ score }}</span>
        </div>
        <button type="button" class="btn-outline" style="padding: 0.45rem 0.85rem; font-size: 0.75rem;" @click="onResetGame">
          {{ lang === 'ar' ? 'إعادة البدء' : 'Reset' }}
        </button>
      </div>
    </div>

    <!-- Scenario Context Box -->
    <div style="background: var(--bg-subtle); border-inline-start: 4px solid var(--accent); border-radius: 0.65rem; padding: 1rem; margin-bottom: 1.5rem;">
      <p style="font-size: 0.85rem; color: var(--text-ink); margin: 0 0 0.35rem 0;">
        <strong>{{ lang === 'ar' ? 'الخطر المستهدف للدراسة:' : 'Target Hazard Under Evaluation:' }}</strong>
        <span style="color: var(--accent-ochre); font-weight: 700; margin-inline-start: 0.35rem;">
          {{ lang === 'ar' ? currentScenario.hazardAr : currentScenario.hazardEn }}
        </span>
      </p>
      <p style="font-size: 0.78rem; color: var(--text-muted); margin: 0;">
        {{ lang === 'ar' ? 'أجب عن أسئلة الكودكس أليمنتاريوس الأربعة لتحديد هل هذه الخطوة تمثل نقطة تحكم حرجة (CCP) أم برنامج متطلبات مسبقة (PRP/OPRP).' : 'Answer the standardized Codex Alimentarius 4-question tree to determine if this step is a CCP, OPRP, or PRP.' }}
      </p>
    </div>

    <!-- Active Question Card -->
    <div v-if="!completed" style="background: var(--bg-paper); border: 1px solid var(--border-stone); border-radius: 1rem; padding: 1.5rem; margin-bottom: 1.5rem;">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.75rem;">
        <span class="pill-program">{{ lang === 'ar' ? `السؤال ${currentQuestionStep} من 4` : `Question ${currentQuestionStep} of 4` }}</span>
      </div>

      <!-- Question 1 -->
      <div v-if="currentQuestionStep === 1">
        <h4 style="font-size: 1.1rem; font-weight: 800; color: var(--text-ink); margin: 0 0 0.5rem 0;">
          {{ lang === 'ar' ? 'س1: هل توجد تدابير وقائية للتحكم في هذا الخطر في هذه الخطوة أو غيرها؟' : 'Q1: Do preventive control measures exist for this identified hazard?' }}
        </h4>
        <p style="font-size: 0.82rem; color: var(--text-muted); margin: 0 0 1.25rem 0;">
          {{ lang === 'ar' ? 'إذا كانت الإجابة (لا)، يجب تعديل الخطوة أو العملية لتوفير إجراءات وقائية.' : 'If No, the step or product process must be redesigned to introduce preventive measures.' }}
        </p>
      </div>

      <!-- Question 2 -->
      <div v-else-if="currentQuestionStep === 2">
        <h4 style="font-size: 1.1rem; font-weight: 800; color: var(--text-ink); margin: 0 0 0.5rem 0;">
          {{ lang === 'ar' ? 'س2: هل تم تصميم هذه الخطوة تحديداً للقضاء على الخطر أو تقليله لحد مقبول؟' : 'Q2: Is this step specifically designed to eliminate or reduce the likely occurrence of the hazard to an acceptable level?' }}
        </h4>
        <p style="font-size: 0.82rem; color: var(--text-muted); margin: 0 0 1.25rem 0;">
          {{ lang === 'ar' ? 'إذا كانت الإجابة (نعم)، فهذه الخطوة تمثل نقطة تحكم حرجة (CCP).' : 'If Yes, this process step is definitively a Critical Control Point (CCP).' }}
        </p>
      </div>

      <!-- Question 3 -->
      <div v-else-if="currentQuestionStep === 3">
        <h4 style="font-size: 1.1rem; font-weight: 800; color: var(--text-ink); margin: 0 0 0.5rem 0;">
          {{ lang === 'ar' ? 'س3: هل يمكن أن يحدث تلوث بهذا الخطر بما يتجاوز الحدود المقبولة أو يزداد إلى مستويات غير مقبولة؟' : 'Q3: Could contamination with the identified hazard occur in excess of acceptable levels or increase to unacceptable levels?' }}
        </h4>
        <p style="font-size: 0.82rem; color: var(--text-muted); margin: 0 0 1.25rem 0;">
          {{ lang === 'ar' ? 'إذا كانت الإجابة (لا)، فالخطوة ليست CCP.' : 'If No, this step is not a CCP.' }}
        </p>
      </div>

      <!-- Question 4 -->
      <div v-else-if="currentQuestionStep === 4">
        <h4 style="font-size: 1.1rem; font-weight: 800; color: var(--text-ink); margin: 0 0 0.5rem 0;">
          {{ lang === 'ar' ? 'س4: هل ستعمل خطوة لاحقة على إزالة الخطر المحدد أو تقليله إلى مستوى مقبول؟' : 'Q4: Will a subsequent step eliminate the identified hazard or reduce its occurrence to an acceptable level?' }}
        </h4>
        <p style="font-size: 0.82rem; color: var(--text-muted); margin: 0 0 1.25rem 0;">
          {{ lang === 'ar' ? 'إذا كانت الإجابة (نعم)، فالخطوة ليست CCP (بل OPRP/PRP). إذا كانت (لا)، فالخطوة هي CCP.' : 'If Yes, not a CCP (managed via OPRP/PRP). If No, this step is a critical control point (CCP).' }}
        </p>
      </div>

      <!-- Answer Buttons -->
      <div style="display: flex; gap: 1rem;">
        <button type="button" class="btn-primary" style="flex: 1; justify-content: center; font-size: 0.95rem;" @click="onAnswerTrue">
          {{ lang === 'ar' ? 'نعم (Yes)' : 'Yes' }}
        </button>
        <button type="button" class="btn-secondary" style="flex: 1; justify-content: center; font-size: 0.95rem;" @click="onAnswerFalse">
          {{ lang === 'ar' ? 'لا (No)' : 'No' }}
        </button>
      </div>
    </div>

    <!-- Result / Feedback Card -->
    <div v-else style="background: var(--bg-paper); border: 2px solid var(--accent); border-radius: 1rem; padding: 1.5rem; margin-bottom: 1.5rem;">
      <div style="display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem;">
        <span :style="{ background: feedback?.success ? '#10B981' : '#EF4444', color: '#FFFFFF', padding: '0.35rem 0.75rem', borderRadius: '0.45rem', fontWeight: 800, fontSize: '0.85rem' }">
          {{ feedback?.success ? (lang === 'ar' ? 'إجابة صحيحة' : 'Correct!') : (lang === 'ar' ? 'غير مطابق' : 'Incorrect') }}
        </span>
        <span style="font-size: 1.1rem; font-weight: 800; color: var(--text-ink);">
          {{ lang === 'ar' ? `النتيجة النهائية: ${feedback?.outcome}` : `Final Outcome: ${feedback?.outcome}` }}
        </span>
      </div>

      <p style="font-size: 0.9rem; line-height: 1.6; color: var(--text-muted); margin: 0 0 1.25rem 0;">
        {{ lang === 'ar' ? feedback?.messageAr : feedback?.messageEn }}
      </p>

      <button type="button" class="btn-primary" @click="onNextScenario">
        <span>{{ lang === 'ar' ? 'الانتقال للسيناريو التالي' : 'Next Scenario' }}</span>
        <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <polyline points="9 18 15 12 9 6"/>
        </svg>
      </button>
    </div>
  </div>
</template>
