import { ref, computed } from 'vue'

export interface HaccpScenario {
  id: string
  titleAr: string
  titleEn: string
  stepAr: string
  stepEn: string
  hazardAr: string
  hazardEn: string
  q1: boolean
  q2: boolean
  q3?: boolean
  q4?: boolean
  correctOutcome: 'CCP' | 'OPRP' | 'PRP'
  explanationAr: string
  explanationEn: string
}

export const HACCP_SCENARIOS: HaccpScenario[] = [
  {
    id: 'pasteurization',
    titleAr: 'بسترة الحليب السائل (72°م لمدة 15 ثانية)',
    titleEn: 'Fluid Milk High-Temperature Short-Time (HTST) Pasteurization',
    stepAr: 'مرحلة المعاملة الحرارية في المبادل الحراري اللوحي',
    stepEn: 'Thermal treatment step in plate heat exchanger',
    hazardAr: 'بكتيريا ممرضة (Salmonella, Listeria monocytogenes)',
    hazardEn: 'Biological pathogen vegetative cells (Salmonella, Listeria)',
    q1: true,
    q2: true,
    correctOutcome: 'CCP',
    explanationAr: 'تعتبر نقطة تحكم حرجة (CCP) لأن مرحلة البسطرة مصممة خصيصاً للقضاء التام على الميكروبات الممرضة ولا توجد خطوة لاحقة لمعالجة هذا الخطر.',
    explanationEn: 'This is a Critical Control Point (CCP) because the pasteurization step is specifically designed to eliminate biological pathogens, and no subsequent step exists to eliminate this hazard.'
  },
  {
    id: 'metal-detector',
    titleAr: 'الكشف عن المعادن بعد التعبئة النهائية',
    titleEn: 'End-of-Line Metal Detection after Sealed Packaging',
    stepAr: 'مرور العبوات المغلقة عبر كاشف المعادن الكهرومغناطيسي',
    stepEn: 'Passage of sealed retail packages through electromagnetic metal detector',
    hazardAr: 'شظايا وأسلاك معدنية ناتجة عن تآكل الماكينات',
    hazardEn: 'Physical metallic fragments from mechanical grinder wear',
    q1: true,
    q2: true,
    correctOutcome: 'CCP',
    explanationAr: 'تعتبر نقطة تحكم حرجة (CCP) لأنها خط الدفاع الأخير المخصص لمنع وإزالة أي ملوث فيزيائي معدني قبل تسليم المنتج للمستهلك.',
    explanationEn: 'This is a Critical Control Point (CCP) as it is the final barrier specifically engineered to detect and reject metallic physical hazards before shipping.'
  },
  {
    id: 'veg-washing',
    titleAr: 'غسيل وتطهير الخضراوات بماء مكلور (50 ppm)',
    titleEn: 'Raw Salad Greens Chlorinated Flume Washing (50 ppm free chlorine)',
    stepAr: 'غسيل أوراق الخس في أحواض الغمر المستمر',
    stepEn: 'Continuous flume submersion and spray wash of lettuce leaves',
    hazardAr: 'حمولة ميكروبية سطحية وأتربة عالقة',
    hazardEn: 'Surface microbial load and field soil contamination',
    q1: true,
    q2: false,
    q3: true,
    q4: true,
    correctOutcome: 'OPRP',
    explanationAr: 'تعتبر برنامج متطلبات مسبقة تشغيلي (OPRP) لأنها تخفض الحمل الميكروبي بشكل جوهري ولكنها لا تضمن القضاء التام (0 خطر)، وتخضع لخطوات تبريد وتعبئة جو معدل لاحقاً.',
    explanationEn: 'This is an Operational Prerequisite Program (OPRP) because chlorination substantially lowers microbial risk but does not guarantee absolute sterile elimination, followed by cold holding and modified atmosphere packaging.'
  },
  {
    id: 'flour-sifter',
    titleAr: 'نخل الدقيق عند استلام المواد الخام في المخبز',
    titleEn: 'Bakery Bulk Flour Pneumatic Receiving Sifting',
    stepAr: 'تمرير الدقيق الخام عبر مناخل ميكانيكية دقيقة',
    stepEn: 'Vibratory mesh sifting of bulk flour at intake',
    hazardAr: 'أجسام غريبة وشوائب خيوط خيش وتكتلات',
    hazardEn: 'Extraneous matter, burlap fibers, and bulk clumping',
    q1: true,
    q2: false,
    q3: false,
    correctOutcome: 'PRP',
    explanationAr: 'تعتبر برنامج متطلبات مسبقة (PRP) يتعلق بالنظافة الأساسية واستلام المواد الخام وفق الممارسات التصنيعية الجيدة GMP.',
    explanationEn: 'This is a foundational Prerequisite Program (PRP) governing raw material hygiene and standard Good Manufacturing Practices (GMP) receiving.'
  }
]

export function useHaccpGame() {
  const currentScenarioIndex = ref(0)
  const currentQuestionStep = ref<1 | 2 | 3 | 4>(1)
  const userAnswers = ref<{ q1?: boolean; q2?: boolean; q3?: boolean; q4?: boolean }>({})
  const completed = ref(false)
  const score = ref(0)
  const feedback = ref<{ success: boolean; outcome: string; messageAr: string; messageEn: string } | null>(null)

  const currentScenario = computed(() => HACCP_SCENARIOS[currentScenarioIndex.value] || HACCP_SCENARIOS[0])

  function answerQuestion(val: boolean) {
    if (completed.value) return

    if (currentQuestionStep.value === 1) {
      userAnswers.value.q1 = val
      if (!val) {
        // Not a CCP - modify step or process
        finishScenario('PRP', false)
      } else {
        currentQuestionStep.value = 2
      }
    } else if (currentQuestionStep.value === 2) {
      userAnswers.value.q2 = val
      if (val) {
        // Q2 is Yes -> CCP!
        finishScenario('CCP', currentScenario.value.correctOutcome === 'CCP')
      } else {
        // Q2 is No -> Go to Q3
        currentQuestionStep.value = 3
      }
    } else if (currentQuestionStep.value === 3) {
      userAnswers.value.q3 = val
      if (!val) {
        // Q3 is No -> Not a CCP (PRP)
        finishScenario('PRP', currentScenario.value.correctOutcome === 'PRP')
      } else {
        // Q3 is Yes -> Go to Q4
        currentQuestionStep.value = 4
      }
    } else if (currentQuestionStep.value === 4) {
      userAnswers.value.q4 = val
      if (val) {
        // Subsequent step will eliminate -> OPRP / Not CCP
        finishScenario('OPRP', currentScenario.value.correctOutcome === 'OPRP')
      } else {
        // Subsequent step will not eliminate -> CCP
        finishScenario('CCP', currentScenario.value.correctOutcome === 'CCP')
      }
    }
  }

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

  function nextScenario() {
    currentScenarioIndex.value = (currentScenarioIndex.value + 1) % HACCP_SCENARIOS.length
    currentQuestionStep.value = 1
    userAnswers.value = {}
    completed.value = false
    feedback.value = null
  }

  function resetGame() {
    currentScenarioIndex.value = 0
    currentQuestionStep.value = 1
    userAnswers.value = {}
    completed.value = false
    score.value = 0
    feedback.value = null
  }

  return {
    currentScenarioIndex,
    currentScenario,
    currentQuestionStep,
    userAnswers,
    completed,
    score,
    feedback,
    answerQuestion,
    nextScenario,
    resetGame
  }
}
