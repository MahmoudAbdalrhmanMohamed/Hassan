<script setup lang="ts">
import { COLD_CHAIN_TARGETS } from '../composables/useColdChainGame'
import { normalizeLocale } from '../composables/browserHelpers'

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
  if (t < 0) {
    return {
      zone: 'Freezing Zone',
      color: '#2563EB',
      badgeClass: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200 border-blue-400',
      ar: 'منطقة التجميد (تثبيط ميكروبي كامل < 0°م)'
    }
  }
  if (t >= 0 && t <= 4) {
    return {
      zone: 'Safe Refrigeration',
      color: '#059669',
      badgeClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200 border-emerald-400',
      ar: 'منطقة التبريد الآمن (0°م إلى 4°م)'
    }
  }
  if (t > 4 && t < 60) {
    return {
      zone: 'DANGER ZONE',
      color: '#DC2626',
      badgeClass: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200 border-rose-400',
      ar: 'منطقة الخطر الحراري! (تضاعف بكتيري سريع 5 إلى 60°م)'
    }
  }
  if (t >= 60 && t < 72) {
    return {
      zone: 'Safe Hot Holding',
      color: '#D97706',
      badgeClass: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200 border-amber-400',
      ar: 'منطقة الحفظ الساخن الآمن (60°م إلى 71°م)'
    }
  }
  return {
    zone: 'Thermal Kill / Pasteurization',
    color: '#7C2D12',
    badgeClass: 'bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-200 border-orange-400',
    ar: 'منطقة المعاملة الحرارية الفعالة (72°م فأكثر)'
  }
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

function selectTarget(idx: number) {
  currentTargetIndex.value = idx
  currentTemp.value = 4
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
      ? `مطابقة تامة للمواصفات! درجة الحرارة المضبوطة (${t}°م) تقع ضمن المدى الآمن المطلوب (${target.targetRangeTextAr}). ${target.explanationAr}`
      : `حالة عدم مطابقة حرجة! درجة الحرارة (${t}°م) خارج المدى المسموح به (${target.targetRangeTextAr}). ${target.explanationAr}`,
    messageEn: isPass
      ? `Audit Passed! Calibrated temperature (${t}°C) meets required safety standard (${target.targetRangeTextEn}). ${target.explanationEn}`
      : `Audit Failed! Calibrated temperature (${t}°C) violates critical limit (${target.targetRangeTextEn}). ${target.explanationEn}`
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
  <div class="space-y-6">
    <!-- Game Control & Score Bar -->
    <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b rx-divider">
      <div>
        <div class="flex items-center gap-2 flex-wrap">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold rx-badge-accent">
            <span>Egyptian Standards EOS 2613 & 3393</span>
          </span>
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rx-badge">
            <span>NFSA Cold Chain Protocol</span>
          </span>
        </div>
        <h2 class="font-serif-editorial text-xl sm:text-2xl font-bold text-[var(--ink)] mt-1.5">
          {{ lang === 'ar' ? 'فاحص درجات الحرارة وسلسلة التبريد (Cold Chain Auditor)' : 'Cold Chain & Thermal Limit Auditor' }}
        </h2>
      </div>

      <div class="flex items-center gap-2.5 shrink-0 self-end sm:self-auto">
        <div class="px-4 py-2 rounded-xl border rx-divider bg-[var(--surface-alt)] text-center min-w-[5rem]">
          <span class="text-[10px] font-bold uppercase tracking-wider text-[var(--ink-muted)] block">{{ lang === 'ar' ? 'النقاط' : 'Audit Score' }}</span>
          <span class="font-mono-code text-xl font-bold text-[var(--accent)]">{{ score }}</span>
        </div>
        <button
          type="button"
          class="px-3.5 py-2 text-xs font-semibold rx-btn-outline cursor-pointer"
          @click="onResetGame"
        >
          {{ lang === 'ar' ? 'إعادة' : 'Reset' }}
        </button>
      </div>
    </div>

    <!-- Facility Step Selector -->
    <div class="space-y-2">
      <span class="text-xs font-bold text-[var(--ink-muted)] block">
        {{ lang === 'ar' ? 'اختر نقطة الفحص الحراري المراد معايرتها:' : 'Select temperature inspection point to audit:' }}
      </span>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <button
          v-for="(target, idx) in COLD_CHAIN_TARGETS"
          :key="target.id"
          type="button"
          :class="currentTargetIndex === idx
            ? 'p-2.5 text-start text-xs font-bold rounded-lg border-2 border-[var(--accent)] bg-[var(--surface-alt)] shadow-sm cursor-pointer'
            : 'p-2.5 text-start text-xs font-semibold rounded-lg border rx-divider bg-[var(--surface)] hover:border-[var(--accent)] cursor-pointer'"
          @click="selectTarget(idx)"
        >
          <div class="truncate text-[var(--ink)]">
            {{ idx + 1 }}. {{ lang === 'ar' ? target.nameAr.split('(')[0] : target.nameEn.split('(')[0] }}
          </div>
          <div class="text-[10px] text-[var(--ink-muted)] truncate mt-0.5 font-mono-code">
            {{ lang === 'ar' ? target.targetRangeTextAr : target.targetRangeTextEn }}
          </div>
        </button>
      </div>
    </div>

    <!-- Target Objective Dossier Card -->
    <div class="p-4 sm:p-5 rounded-xl border-s-4 border-s-[var(--accent)] bg-[var(--surface-alt)] border rx-divider space-y-2">
      <div class="flex items-center justify-between gap-2 flex-wrap">
        <span class="text-xs font-bold text-[var(--accent)]">
          {{ lang === 'ar' ? `نقطة التفتيش (${currentTargetIndex + 1} من ${COLD_CHAIN_TARGETS.length}):` : `Inspection Point (${currentTargetIndex + 1} of ${COLD_CHAIN_TARGETS.length}):` }}
        </span>
        <span class="text-xs font-semibold px-2.5 py-0.5 rounded bg-[var(--surface)] border rx-divider text-[var(--ink)]">
          {{ lang === 'ar' ? currentTarget.categoryAr : currentTarget.categoryEn }}
        </span>
      </div>

      <h3 class="font-serif-editorial text-lg sm:text-xl font-bold text-[var(--ink)]">
        {{ lang === 'ar' ? currentTarget.nameAr : currentTarget.nameEn }}
      </h3>

      <div class="pt-1 flex items-center gap-2 flex-wrap text-xs">
        <span class="font-bold text-[var(--ink)]">{{ lang === 'ar' ? 'المعيار الحرج المطلوب ضبطه:' : 'Required Critical Limit:' }}</span>
        <span class="font-mono-code font-bold text-sm text-[var(--accent)] px-2 py-0.5 rounded bg-[var(--surface)] border rx-divider">
          {{ lang === 'ar' ? currentTarget.targetRangeTextAr : currentTarget.targetRangeTextEn }}
        </span>
      </div>
    </div>

    <!-- Interactive Thermometer & Calibration Console -->
    <div class="p-6 sm:p-8 rounded-xl border rx-divider bg-[var(--surface)] shadow-sm space-y-6">
      <!-- Digital Temperature Gauge Display -->
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl bg-[var(--surface-alt)] border rx-divider">
        <div>
          <span class="text-xs font-bold text-[var(--ink-muted)] uppercase tracking-wider block">
            {{ lang === 'ar' ? 'درجة الحرارة المقاسة في الحساس (Thermometer Sensor):' : 'Measured Sensor Temperature:' }}
          </span>
          <div class="mt-1 flex items-center gap-2">
            <span
              :class="[
                'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border',
                zoneAnalysis.badgeClass
              ]"
            >
              <span class="w-2 h-2 rounded-full" :style="{ backgroundColor: zoneAnalysis.color }"></span>
              <span>{{ lang === 'ar' ? zoneAnalysis.ar : zoneAnalysis.zone }}</span>
            </span>
          </div>
        </div>

        <div class="font-mono-code text-4xl sm:text-5xl font-black text-center" :style="{ color: zoneAnalysis.color }" dir="ltr">
          {{ currentTemp }} °C
        </div>
      </div>

      <!-- Quick Calibration Presets -->
      <div class="space-y-2">
        <div class="text-xs font-bold text-[var(--ink-muted)]">
          {{ lang === 'ar' ? 'نقاط معايرة سريعة (Standard Calibration Presets):' : 'Quick Calibration Presets:' }}
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
          <button
            type="button"
            class="px-3 py-2 text-xs font-semibold rx-btn-outline cursor-pointer text-center"
            :disabled="audited"
            @click="setPreset(-18)"
          >
            {{ lang === 'ar' ? '-18°م (تجميد عميق)' : '-18°C (Frozen)' }}
          </button>
          <button
            type="button"
            class="px-3 py-2 text-xs font-semibold rx-btn-outline cursor-pointer text-center"
            :disabled="audited"
            @click="setPreset(3)"
          >
            {{ lang === 'ar' ? '3°م (تبريد طازج)' : '3°C (Chilled)' }}
          </button>
          <button
            type="button"
            class="px-3 py-2 text-xs font-semibold rx-btn-outline cursor-pointer text-center hover:border-red-500"
            :disabled="audited"
            @click="setPreset(25)"
          >
            {{ lang === 'ar' ? '25°م (غرفة - خطر)' : '25°C (Danger)' }}
          </button>
          <button
            type="button"
            class="px-3 py-2 text-xs font-semibold rx-btn-outline cursor-pointer text-center"
            :disabled="audited"
            @click="setPreset(65)"
          >
            {{ lang === 'ar' ? '65°م (حفظ ساخن)' : '65°C (Hot Hold)' }}
          </button>
          <button
            type="button"
            class="px-3 py-2 text-xs font-semibold rx-btn-outline cursor-pointer text-center"
            :disabled="audited"
            @click="setPreset(75)"
          >
            {{ lang === 'ar' ? '75°م (بسترة)' : '75°C (Pasteur)' }}
          </button>
        </div>
      </div>

      <!-- Thermal Range Slider -->
      <div class="space-y-2 pt-2">
        <div class="flex justify-between items-center text-xs font-bold text-[var(--ink-muted)]">
          <span>{{ lang === 'ar' ? 'مؤشر المعايرة الحراري المستمر:' : 'Continuous Thermal Gauge Slider:' }}</span>
          <span class="font-mono-code font-bold text-[var(--ink)]" dir="ltr">{{ currentTemp }} °C</span>
        </div>

        <input
          :value="currentTemp"
          type="range"
          min="-25"
          max="100"
          step="1"
          :aria-label="lang === 'ar' ? 'معاير درجة الحرارة بالسلسلة الباردة' : 'Cold Chain Temperature Calibrator'"
          aria-valuemin="-25"
          aria-valuemax="100"
          :aria-valuenow="currentTemp"
          :aria-valuetext="`${currentTemp} °C`"
          class="w-full h-3 rounded-lg cursor-pointer accent-[var(--accent)] bg-[var(--surface-alt)]"
          :disabled="audited"
          @input="onTempInput"
        />

        <div class="flex justify-between text-[11px] font-mono-code text-[var(--ink-muted)] pt-1" dir="ltr">
          <span>-25°C</span>
          <span class="text-blue-600 font-bold">0°C</span>
          <span class="text-emerald-600 font-bold">4°C</span>
          <span class="text-rose-600 font-bold">5-60°C (DANGER)</span>
          <span class="text-amber-600 font-bold">60°C</span>
          <span class="text-orange-700 font-bold">72°C+</span>
          <span>100°C</span>
        </div>
      </div>

      <!-- Fine Increment Tuning Controls -->
      <div class="flex items-center justify-center gap-2 pt-1">
        <button
          type="button"
          class="px-3 py-1.5 text-xs font-bold font-mono-code rx-btn-outline cursor-pointer"
          :disabled="audited"
          @click="adjustTemp(-5)"
        >
          -5°
        </button>
        <button
          type="button"
          class="px-3 py-1.5 text-xs font-bold font-mono-code rx-btn-outline cursor-pointer"
          :disabled="audited"
          @click="adjustTemp(-1)"
        >
          -1°
        </button>
        <button
          type="button"
          class="px-3 py-1.5 text-xs font-bold font-mono-code rx-btn-outline cursor-pointer"
          :disabled="audited"
          @click="adjustTemp(1)"
        >
          +1°
        </button>
        <button
          type="button"
          class="px-3 py-1.5 text-xs font-bold font-mono-code rx-btn-outline cursor-pointer"
          :disabled="audited"
          @click="adjustTemp(5)"
        >
          +5°
        </button>
      </div>

      <!-- Execute Audit Button -->
      <div v-if="!audited" class="pt-2">
        <button
          type="button"
          class="w-full py-3.5 px-6 text-sm font-bold rx-btn-primary flex items-center justify-center gap-2 cursor-pointer shadow-sm"
          @click="onEvaluateAudit"
        >
          <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          <span>{{ lang === 'ar' ? 'تنفيذ فحص ومطابقة المعيار (Execute Thermal Audit)' : 'Execute Thermal Audit' }}</span>
        </button>
      </div>

      <!-- Audit Result & Certificate Dossier -->
      <div v-else class="p-6 rounded-xl border-2 border-[var(--accent)] bg-[var(--surface-alt)] shadow-md space-y-4">
        <div class="flex items-center justify-between gap-3 flex-wrap">
          <span
            :class="[
              'px-3 py-1 rounded-lg text-xs font-bold text-white',
              lastAuditResult?.isPass ? 'bg-emerald-600' : 'bg-rose-600'
            ]"
          >
            {{ lastAuditResult?.isPass ? (lang === 'ar' ? 'مطابق للمواصفة القياسية المصرية' : 'Standard Compliant') : (lang === 'ar' ? 'حالة عدم مطابقة حرجة' : 'Critical Nonconformity') }}
          </span>

          <span class="text-xs font-mono-code font-bold text-[var(--ink-muted)]">
            {{ lang === 'ar' ? `الدرجة المقاسة: ${currentTemp}°م` : `Audited Temp: ${currentTemp}°C` }}
          </span>
        </div>

        <p class="text-xs sm:text-sm text-[var(--ink)] leading-relaxed">
          {{ lang === 'ar' ? lastAuditResult?.messageAr : lastAuditResult?.messageEn }}
        </p>

        <div class="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            type="button"
            class="px-5 py-2.5 text-xs font-bold rx-btn-primary inline-flex items-center justify-center gap-2 cursor-pointer shadow-sm"
            @click="onNextTarget"
          >
            <span>{{ lang === 'ar' ? 'فحص نقطة التفتيش التالية' : 'Audit Next Inspection Point' }}</span>
            <svg class="w-4 h-4 shrink-0 rtl:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
          </button>

          <button
            type="button"
            class="px-4 py-2.5 text-xs font-semibold rx-btn-outline cursor-pointer"
            @click="selectTarget(currentTargetIndex)"
          >
            {{ lang === 'ar' ? 'إعادة معايرة هذه النقطة' : 'Re-calibrate this point' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
