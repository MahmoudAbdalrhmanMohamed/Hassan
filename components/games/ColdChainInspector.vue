<script setup lang="ts">
import { COLD_CHAIN_TARGETS } from '../../composables/useColdChainGame'
import { normalizeLocale } from '../../composables/browserHelpers'

const i18n = useI18n()
const lang = computed(() => normalizeLocale(i18n.locale.value))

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

function onTempInput(event: any) {
  const val = Number(event?.target?.value)
  if (!Number.isNaN(val)) {
    currentTemp.value = val
    audited.value = false
    lastAuditResult.value = null
  }
}

function setPreset(t: number) {
  if (audited.value) return
  currentTemp.value = t
  audited.value = false
  lastAuditResult.value = null
}

function adjustTemp(delta: number) {
  if (audited.value) return
  const next = Math.max(-25, Math.min(100, currentTemp.value + delta))
  currentTemp.value = next
  audited.value = false
  lastAuditResult.value = null
}

function onEvaluateAudit() {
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

function onNextTarget() {
  currentTargetIndex.value = (currentTargetIndex.value + 1) % COLD_CHAIN_TARGETS.length
  currentTemp.value = 4
  audited.value = false
  lastAuditResult.value = null
}

function onResetGame() {
  currentTargetIndex.value = 0
  currentTemp.value = 4
  score.value = 0
  audited.value = false
  lastAuditResult.value = null
}
</script>

<template>
  <div class="game-container" style="background: var(--bg-card); border: 1px solid var(--border-stone); border-radius: 1.25rem; padding: 1.75rem;">
    <!-- Top Progress & Score Board -->
    <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1.5rem; border-bottom: 1px solid var(--border-stone); padding-bottom: 1rem;">
      <div>
        <span class="pill-iso">{{ lang === 'ar' ? 'فاحص درجات الحرارة وسلسلة التبريد' : 'Cold Chain & Thermal Limit Auditor' }}</span>
        <h3 style="font-size: 1.35rem; font-weight: 800; color: var(--text-ink); margin: 0.35rem 0 0 0;">
          {{ lang === 'ar' ? currentTarget.nameAr : currentTarget.nameEn }}
        </h3>
        <span style="font-size: 0.8rem; font-weight: 700; color: var(--accent); margin-top: 0.2rem; display: inline-block;">
          {{ lang === 'ar' ? currentTarget.categoryAr : currentTarget.categoryEn }}
        </span>
      </div>

      <div style="display: flex; align-items: center; gap: 0.75rem;">
        <div style="background: var(--bg-paper); border: 1px solid var(--border-stone); border-radius: 0.65rem; padding: 0.4rem 0.85rem; text-align: center;">
          <span style="font-size: 0.65rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; display: block;">{{ lang === 'ar' ? 'نقاط التدقيق' : 'Audit Score' }}</span>
          <span style="font-size: 1.15rem; font-weight: 900; color: var(--accent);">{{ score }}</span>
        </div>
        <button type="button" class="btn-outline" style="padding: 0.4rem 0.75rem; font-size: 0.75rem;" @click="onResetGame">
          {{ lang === 'ar' ? 'إعادة' : 'Reset' }}
        </button>
      </div>
    </div>

    <!-- Target Objective Strip -->
    <div style="background: var(--bg-subtle); border-radius: 0.75rem; padding: 1rem; margin-bottom: 1.5rem;">
      <p style="font-size: 0.88rem; color: var(--text-ink); margin: 0 0 0.35rem 0;">
        <strong>{{ lang === 'ar' ? 'المعيار المطلوب ضبطه:' : 'Required Inspection Standard:' }}</strong>
        <span style="color: var(--accent); font-weight: 800; margin-inline-start: 0.35rem;">
          {{ lang === 'ar' ? currentTarget.targetRangeTextAr : currentTarget.targetRangeTextEn }}
        </span>
      </p>
      <p style="font-size: 0.78rem; color: var(--text-muted); margin: 0;">
        {{ lang === 'ar' ? 'حرك مؤشر درجة الحرارة لاختبار الامتثال وتفادي منطقة الخطر الميكروبيولوجي.' : 'Adjust the interactive temperature slider to calibrate compliance and avoid microbial danger zones.' }}
      </p>
    </div>

    <!-- Interactive Thermometer & Slider Gauge -->
    <div style="background: var(--bg-paper); border: 1px solid var(--border-stone); border-radius: 1rem; padding: 1.75rem; margin-bottom: 1.5rem;">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem;">
        <span style="font-size: 0.85rem; font-weight: 700; color: var(--text-muted);">
          {{ lang === 'ar' ? 'درجة الحرارة المقاسة:' : 'Audited Temperature:' }}
        </span>
        <span :style="{ fontSize: '2rem', fontWeight: 900, color: zoneAnalysis.color }" dir="ltr">
          {{ currentTemp }} °C
        </span>
      </div>

      <!-- Quick Calibration Presets -->
      <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.25rem;">
        <button type="button" class="btn-outline" style="padding: 0.35rem 0.65rem; font-size: 0.75rem;" :disabled="audited" @click="setPreset(-18)">
          {{ lang === 'ar' ? '-18°م (تجميد)' : '-18°C (Frozen)' }}
        </button>
        <button type="button" class="btn-outline" style="padding: 0.35rem 0.65rem; font-size: 0.75rem;" :disabled="audited" @click="setPreset(3)">
          {{ lang === 'ar' ? '3°م (تبريد)' : '3°C (Chilled)' }}
        </button>
        <button type="button" class="btn-outline" style="padding: 0.35rem 0.65rem; font-size: 0.75rem;" :disabled="audited" @click="setPreset(25)">
          {{ lang === 'ar' ? '25°م (غرفة)' : '25°C (Ambient)' }}
        </button>
        <button type="button" class="btn-outline" style="padding: 0.35rem 0.65rem; font-size: 0.75rem;" :disabled="audited" @click="setPreset(65)">
          {{ lang === 'ar' ? '65°م (حفظ ساخن)' : '65°C (Hot Hold)' }}
        </button>
        <button type="button" class="btn-outline" style="padding: 0.35rem 0.65rem; font-size: 0.75rem;" :disabled="audited" @click="setPreset(75)">
          {{ lang === 'ar' ? '75°م (بسترة)' : '75°C (Pasteur)' }}
        </button>
      </div>

      <!-- Thermal Range Slider -->
      <div style="margin-bottom: 1.25rem;">
        <input
          :value="currentTemp"
          type="range"
          min="-25"
          max="100"
          step="1"
          style="width: 100%; height: 8px; border-radius: 4px; cursor: pointer; accent-color: var(--accent);"
          :disabled="audited"
          @input="onTempInput"
        />
        <div style="display: flex; justify-content: space-between; font-size: 0.72rem; color: var(--text-muted); margin-top: 0.35rem;" dir="ltr">
          <span>{{ lang === 'ar' ? '-25°م' : '-25°C' }}</span>
          <span>0°C</span>
          <span style="color: #EF4444; font-weight: 700;">{{ lang === 'ar' ? '5-60°م (خطر)' : '5-60°C (DANGER)' }}</span>
          <span>72°C</span>
          <span>100°C</span>
        </div>
      </div>

      <!-- Fine Increment Controls -->
      <div style="display: flex; align-items: center; justify-content: center; gap: 0.5rem; margin-bottom: 1.25rem;">
        <button type="button" class="btn-secondary" style="padding: 0.35rem 0.75rem; font-size: 0.75rem; font-weight: 700;" :disabled="audited" @click="adjustTemp(-5)">-5°</button>
        <button type="button" class="btn-secondary" style="padding: 0.35rem 0.75rem; font-size: 0.75rem; font-weight: 700;" :disabled="audited" @click="adjustTemp(-1)">-1°</button>
        <button type="button" class="btn-secondary" style="padding: 0.35rem 0.75rem; font-size: 0.75rem; font-weight: 700;" :disabled="audited" @click="adjustTemp(1)">+1°</button>
        <button type="button" class="btn-secondary" style="padding: 0.35rem 0.75rem; font-size: 0.75rem; font-weight: 700;" :disabled="audited" @click="adjustTemp(5)">+5°</button>
      </div>

      <!-- Current Zone Status Indicator -->
      <div :style="{ background: zoneAnalysis.color + '15', border: '1px solid ' + zoneAnalysis.color, borderRadius: '0.65rem', padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: '0.65rem' }">
        <span :style="{ width: '0.65rem', height: '0.65rem', borderRadius: '50%', background: zoneAnalysis.color, flexShrink: 0 }"></span>
        <span :style="{ fontSize: '0.85rem', fontWeight: 800, color: zoneAnalysis.color }">
          {{ lang === 'ar' ? zoneAnalysis.ar : zoneAnalysis.zone }}
        </span>
      </div>

      <!-- Audit Evaluation Button -->
      <div v-if="!audited" style="margin-top: 1.25rem;">
        <button type="button" class="btn-primary" style="width: 100%; justify-content: center;" @click="onEvaluateAudit">
          <span>{{ lang === 'ar' ? 'فحص ومطابقة المعيار (Execute Audit)' : 'Execute Thermal Audit' }}</span>
        </button>
      </div>

      <!-- Audit Result & Explanation -->
      <div v-else style="margin-top: 1.25rem; border-top: 1px solid var(--border-stone); padding-top: 1.25rem;">
        <div style="display: flex; align-items: center; gap: 0.65rem; margin-bottom: 0.75rem;">
          <span :style="{ background: lastAuditResult?.isPass ? '#10B981' : '#EF4444', color: '#FFFFFF', padding: '0.25rem 0.65rem', borderRadius: '0.35rem', fontWeight: 800, fontSize: '0.8rem' }">
            {{ lastAuditResult?.isPass ? (lang === 'ar' ? 'مطابق للمواصفة القياسية' : 'Standard Compliant') : (lang === 'ar' ? 'حالة عدم مطابقة' : 'Nonconformity Detected') }}
          </span>
        </div>

        <p style="font-size: 0.88rem; line-height: 1.6; color: var(--text-ink); margin: 0 0 1.25rem 0;">
          {{ lang === 'ar' ? lastAuditResult?.messageAr : lastAuditResult?.messageEn }}
        </p>

        <button type="button" class="btn-primary" @click="onNextTarget">
          <span>{{ lang === 'ar' ? 'فحص المنشأة التالية' : 'Audit Next Inspection Point' }}</span>
          <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>
