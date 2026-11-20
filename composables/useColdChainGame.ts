import { ref, computed } from 'vue'

export interface FoodTempTarget {
  id: string
  nameAr: string
  nameEn: string
  categoryAr: string
  categoryEn: string
  minTemp: number
  maxTemp: number
  targetRangeTextAr: string
  targetRangeTextEn: string
  explanationAr: string
  explanationEn: string
}

export const COLD_CHAIN_TARGETS: FoodTempTarget[] = [
  {
    id: 'chilled-poultry',
    nameAr: 'حفظ وتخزين الدواجن الطازجة المجهزة',
    nameEn: 'Fresh Chilled Poultry Cold Storage',
    categoryAr: 'سلسلة التبريد (Cold Chain)',
    categoryEn: 'Refrigerated Storage',
    minTemp: 0,
    maxTemp: 4,
    targetRangeTextAr: '0°م إلى 4°م',
    targetRangeTextEn: '0°C to 4°C',
    explanationAr: 'يجب حفظ الدواجن المبردة بين 0 إلى 4 درجات مئوية لإيقاف تكاثر بكتيريا التسمم الغذائي (Campylobacter & Salmonella). أي حرارة أعلى من 4°م تعتبر خرقاً حرجاً لسلسلة التبريد.',
    explanationEn: 'Chilled poultry must remain between 0°C and 4°C to arrest pathogen proliferation. Above 4°C enters the critical temperature abuse threshold.'
  },
  {
    id: 'deep-frozen',
    nameAr: 'مستودع الأغذية المجمدة (لحوم، خضروات مجمدة)',
    nameEn: 'Deep Freezer Warehouse (Frozen Meat & Vegetables)',
    categoryAr: 'التجميد العميق (Deep Freezing)',
    categoryEn: 'Frozen Storage',
    minTemp: -25,
    maxTemp: -18,
    targetRangeTextAr: '-18°م أو أبرد',
    targetRangeTextEn: '-18°C or colder',
    explanationAr: 'درجة حرارة -18°م أو أبرد تضمن تثبيطاً كاملاً لأي نشاط ميكروبي وتمنع تلف الخواص الحسية وتكون بلورات الثلج الكبيرة المدمرة للأنسجة.',
    explanationEn: '-18°C or colder guarantees complete dormancy of all microbial activity and prevents enzymatic breakdown and moisture migration.'
  },
  {
    id: 'pasteurization-thermal',
    nameAr: 'المعاملة الحرارية للبسترة السريعة (HTST)',
    nameEn: 'High-Temperature Short-Time (HTST) Pasteurization',
    categoryAr: 'التحكم الحراري القاتل (Thermal Kill)',
    categoryEn: 'Critical Thermal Kill',
    minTemp: 72,
    maxTemp: 85,
    targetRangeTextAr: '72°م فأكثر (لمدة 15 ثانية)',
    targetRangeTextEn: '72°C or higher (for 15 seconds)',
    explanationAr: 'الحد الحرج الأدنى هو 72°م لمدة 15 ثانية لتحقيق انخفاض بمقدار 5 لوغاريتمات (5-log reduction) في الميكروبات الممرضة وميكروب Coxiella burnetii.',
    explanationEn: 'The critical limit requires 72°C minimum for 15 seconds to achieve mandatory 5-log pathogen reduction including Coxiella burnetii.'
  },
  {
    id: 'hot-holding',
    nameAr: 'حفظ الوجبات الساخنة قبل التقديم / خط البوفيه',
    nameEn: 'Hot Holding Prepared Meals Buffet Line',
    categoryAr: 'الحفظ الساخن (Hot Holding)',
    categoryEn: 'Hot Holding',
    minTemp: 60,
    maxTemp: 90,
    targetRangeTextAr: '60°م أو أسخن',
    targetRangeTextEn: '60°C or hotter',
    explanationAr: 'يجب ألا تقل حرارة الأغذية المطهوة المحفوظة ساخنة عن 60°م لمنع إنبات جراثيم Clostridium perfringens التي تتكاثر في درجات الحرارة الفاترة.',
    explanationEn: 'Hot food holding must never dip below 60°C to prevent spore germination and enterotoxin formation by Clostridium perfringens.'
  }
]

export function useColdChainGame() {
  const currentTargetIndex = ref(0)
  const currentTemp = ref(4)
  const score = ref(0)
  const audited = ref(false)
  const lastAuditResult = ref<{ isPass: boolean; messageAr: string; messageEn: string; zone: string } | null>(null)

  const currentTarget = computed(() => COLD_CHAIN_TARGETS[currentTargetIndex.value] || COLD_CHAIN_TARGETS[0])

  const zoneAnalysis = computed(() => {
    const t = currentTemp.value
    if (t < 0) return { zone: 'Freezing Zone', color: '#3B82F6', ar: 'منطقة التجميد (تثبيط ميكروبي كامل)' }
    if (t >= 0 && t <= 4) return { zone: 'Safe Refrigeration', color: '#10B981', ar: 'منطقة التبريد الآمن (0 إلى 4°م)' }
    if (t > 4 && t < 60) return { zone: 'DANGER ZONE', color: '#EF4444', ar: 'منطقة الخطر الحراري! (تضاعف بكتيري سريع 5 إلى 60°م)' }
    if (t >= 60 && t < 72) return { zone: 'Safe Hot Holding', color: '#F59E0B', ar: 'منطقة الحفظ الساخن الآمن (60°م فأكثر)' }
    return { zone: 'Thermal Kill / Pasteurization', color: '#881337', ar: 'منطقة المعاملة الحرارية الفعالة (72°م فأكثر)' }
  })

  function evaluateAudit() {
    const target = currentTarget.value
    const t = currentTemp.value
    const isPass = t >= target.minTemp && t <= target.maxTemp

    if (isPass) {
      score.value += 25
    }

    lastAuditResult.value = {
      isPass,
      zone: zoneAnalysis.value.zone,
      messageAr: isPass
        ? `مطابقة تامة! درجة الحرارة المحددة (${t}°م) تقع ضمن المدى الآمن المطلوب (${target.targetRangeTextAr}). ${target.explanationAr}`
        : `عدم مطابقة! درجة الحرارة (${t}°م) خارج المدى المسموح به (${target.targetRangeTextAr}). ${target.explanationAr}`,
      messageEn: isPass
        ? `Audit Passed! Configured temperature (${t}°C) meets required safety standard (${target.targetRangeTextEn}). ${target.explanationEn}`
        : `Audit Failed! Configured temperature (${t}°C) violates critical limit (${target.targetRangeTextEn}). ${target.explanationEn}`
    }
    audited.value = true
  }

  function nextTarget() {
    currentTargetIndex.value = (currentTargetIndex.value + 1) % COLD_CHAIN_TARGETS.length
    currentTemp.value = 4
    audited.value = false
    lastAuditResult.value = null
  }

  function resetGame() {
    currentTargetIndex.value = 0
    currentTemp.value = 4
    score.value = 0
    audited.value = false
    lastAuditResult.value = null
  }

  return {
    currentTargetIndex,
    currentTarget,
    currentTemp,
    score,
    audited,
    zoneAnalysis,
    lastAuditResult,
    evaluateAudit,
    nextTarget,
    resetGame
  }
}
