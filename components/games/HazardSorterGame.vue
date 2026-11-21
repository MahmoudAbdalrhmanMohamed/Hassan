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
const lastResult = ref<{ isCorrect: boolean; selected: string; item: any } | null>(null)

const totalItems = computed(() => HAZARDS_POOL.length)
const currentItem = computed(() => HAZARDS_POOL[currentIndex.value] || HAZARDS_POOL[0])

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
  <div class="game-container" style="background: var(--bg-card); border: 1px solid var(--border-stone); border-radius: 1.25rem; padding: 1.75rem;">
    <!-- Top Progress & Score Board -->
    <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1.5rem; border-bottom: 1px solid var(--border-stone); padding-bottom: 1rem;">
      <div>
        <span class="pill-program">{{ lang === 'ar' ? 'تحدي فرز وتصنيف المخاطر الغذائية' : 'Food Safety Hazard Sorter Challenge' }}</span>
        <h3 style="font-size: 1.35rem; font-weight: 800; color: var(--text-ink); margin: 0.35rem 0 0 0;">
          {{ lang === 'ar' ? `الخطر ${currentIndex + 1} من ${totalItems}` : `Hazard ${currentIndex + 1} of ${totalItems}` }}
        </h3>
      </div>

      <div style="display: flex; align-items: center; gap: 0.75rem;">
        <div style="background: var(--bg-paper); border: 1px solid var(--border-stone); border-radius: 0.65rem; padding: 0.4rem 0.85rem; text-align: center;">
          <span style="font-size: 0.65rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; display: block;">{{ lang === 'ar' ? 'النقاط' : 'Score' }}</span>
          <span style="font-size: 1.15rem; font-weight: 900; color: var(--accent);">{{ score }}</span>
        </div>
        <div style="background: var(--bg-paper); border: 1px solid var(--border-stone); border-radius: 0.65rem; padding: 0.4rem 0.85rem; text-align: center;">
          <span style="font-size: 0.65rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; display: block;">{{ lang === 'ar' ? 'التتابع' : 'Streak' }}</span>
          <span style="font-size: 1.15rem; font-weight: 900; color: var(--accent-ochre);">🔥 {{ streak }}</span>
        </div>
        <button type="button" class="btn-outline" style="padding: 0.4rem 0.75rem; font-size: 0.75rem;" @click="onRestartGame">
          {{ lang === 'ar' ? 'إعادة' : 'Reset' }}
        </button>
      </div>
    </div>

    <!-- Active Hazard Card -->
    <div v-if="!completed" style="margin-bottom: 1.5rem;">
      <div style="background: var(--bg-paper); border: 2px solid var(--border-stone); border-radius: 1rem; padding: 1.75rem; text-align: center; margin-bottom: 1.5rem; box-shadow: 0 4px 15px rgba(0,0,0,0.03);">
        <span style="font-size: 0.75rem; font-weight: 800; color: var(--accent); text-transform: uppercase; letter-spacing: 0.05em; display: block; margin-bottom: 0.5rem;">
          {{ lang === 'ar' ? 'حدد التصنيف الصحيح للخطر التالي:' : 'Classify the following food hazard:' }}
        </span>
        <h4 style="font-size: 1.45rem; font-weight: 900; color: var(--text-ink); margin: 0 0 0.5rem 0;">
          {{ lang === 'ar' ? currentItem.nameAr : currentItem.nameEn }}
        </h4>
        <p style="font-size: 0.88rem; color: var(--text-muted); margin: 0;">
          <strong>{{ lang === 'ar' ? 'مصدر الخطر المحتمل:' : 'Potential Ingress Source:' }}</strong> {{ lang === 'ar' ? currentItem.sourceAr : currentItem.sourceEn }}
        </p>
      </div>

      <!-- 4 Classification Buttons -->
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 0.85rem;">
        <button
          type="button"
          class="btn-secondary"
          style="flex-direction: column; padding: 1rem; text-align: center; border-color: #10B981; color: var(--text-ink) !important;"
          @click="onClassify('biological')"
        >
          <span style="font-size: 1.5rem; margin-bottom: 0.25rem;">🦠</span>
          <span style="font-weight: 800; font-size: 0.95rem;">{{ lang === 'ar' ? 'خطر بيولوجي (حيوي)' : 'Biological Hazard' }}</span>
          <span style="font-size: 0.72rem; color: var(--text-muted);">{{ lang === 'ar' ? 'بكتيريا، فطريات، فيروسات' : 'Bacteria, Fungi, Viruses' }}</span>
        </button>

        <button
          type="button"
          class="btn-secondary"
          style="flex-direction: column; padding: 1rem; text-align: center; border-color: #3B82F6; color: var(--text-ink) !important;"
          @click="onClassify('chemical')"
        >
          <span style="font-size: 1.5rem; margin-bottom: 0.25rem;">🧪</span>
          <span style="font-weight: 800; font-size: 0.95rem;">{{ lang === 'ar' ? 'خطر كيميائي' : 'Chemical Hazard' }}</span>
          <span style="font-size: 0.72rem; color: var(--text-muted);">{{ lang === 'ar' ? 'متبقيات مبيدات، منظفات، سموم' : 'Pesticides, Cleaners, Toxins' }}</span>
        </button>

        <button
          type="button"
          class="btn-secondary"
          style="flex-direction: column; padding: 1rem; text-align: center; border-color: #F59E0B; color: var(--text-ink) !important;"
          @click="onClassify('physical')"
        >
          <span style="font-size: 1.5rem; margin-bottom: 0.25rem;">⚙️</span>
          <span style="font-weight: 800; font-size: 0.95rem;">{{ lang === 'ar' ? 'خطر فيزيائي' : 'Physical Hazard' }}</span>
          <span style="font-size: 0.72rem; color: var(--text-muted);">{{ lang === 'ar' ? 'زجاج، معادن، بلاستيك، خشب' : 'Glass, Metal, Plastics, Wood' }}</span>
        </button>

        <button
          type="button"
          class="btn-secondary"
          style="flex-direction: column; padding: 1rem; text-align: center; border-color: #EC4899; color: var(--text-ink) !important;"
          @click="onClassify('allergen')"
        >
          <span style="font-size: 1.5rem; margin-bottom: 0.25rem;">⚠️</span>
          <span style="font-weight: 800; font-size: 0.95rem;">{{ lang === 'ar' ? 'مسبب للحساسية' : 'Food Allergen' }}</span>
          <span style="font-size: 0.72rem; color: var(--text-muted);">{{ lang === 'ar' ? 'فول سوداني، جلوتين، صويا' : 'Peanuts, Gluten, Soybeans' }}</span>
        </button>
      </div>

      <!-- Feedback Strip for Previous Answer -->
      <div v-if="lastResult" style="margin-top: 1.25rem; background: var(--bg-subtle); border-radius: 0.75rem; padding: 0.85rem 1rem; display: flex; align-items: center; gap: 0.75rem;">
        <span :style="{ background: lastResult.isCorrect ? '#10B981' : '#EF4444', color: '#FFFFFF', padding: '0.2rem 0.5rem', borderRadius: '0.35rem', fontWeight: 800, fontSize: '0.75rem' }">
          {{ lastResult.isCorrect ? (lang === 'ar' ? 'أحسنت!' : 'Correct!') : (lang === 'ar' ? 'خطأ' : 'Wrong!') }}
        </span>
        <span style="font-size: 0.85rem; color: var(--text-ink);">
          <strong>{{ lang === 'ar' ? lastResult.item.nameAr : lastResult.item.nameEn }}:</strong>
          {{ lang === 'ar' ? lastResult.item.preventionAr : lastResult.item.preventionEn }}
        </span>
      </div>
    </div>

    <!-- Final Game Summary -->
    <div v-else style="background: var(--bg-paper); border: 2px solid var(--accent); border-radius: 1rem; padding: 2rem; text-align: center;">
      <span style="font-size: 2.5rem; display: block; margin-bottom: 0.5rem;">🏆</span>
      <h4 style="font-size: 1.5rem; font-weight: 900; color: var(--text-ink); margin: 0 0 0.5rem 0;">
        {{ lang === 'ar' ? 'اكتمل التحدي بنجاح!' : 'Challenge Completed!' }}
      </h4>
      <p style="font-size: 1.1rem; color: var(--accent); font-weight: 800; margin: 0 0 0.5rem 0;">
        {{ lang === 'ar' ? `النتيجة النهائية: ${score} نقطة` : `Final Score: ${score} points` }}
      </p>
      <p style="font-size: 0.88rem; color: var(--text-muted); margin: 0 0 1.5rem 0;">
        {{ lang === 'ar' ? `أعلى تتابع إجابات صحيحة: ${bestStreak}` : `Best Consecutive Streak: ${bestStreak}` }}
      </p>
      <button type="button" class="btn-primary" style="margin: 0 auto;" @click="onRestartGame">
        <span>{{ lang === 'ar' ? 'إعادة التحدي' : 'Play Again' }}</span>
      </button>
    </div>
  </div>
</template>
