import { ref, computed } from 'vue'

export type HazardCategory = 'biological' | 'chemical' | 'physical' | 'allergen'

export interface HazardItem {
  id: string
  nameAr: string
  nameEn: string
  category: HazardCategory
  sourceAr: string
  sourceEn: string
  preventionAr: string
  preventionEn: string
}

export const HAZARDS_POOL: HazardItem[] = [
  {
    id: 'salmonella',
    nameAr: 'بكتيريا السالمونيلا (Salmonella enterica)',
    nameEn: 'Salmonella enterica bacteria',
    category: 'biological',
    sourceAr: 'الدواجن النيئة والبيض الملوث',
    sourceEn: 'Raw poultry, contaminated eggs, and cross-contamination',
    preventionAr: 'الطهي فوق 74°م ومنع التلامس بين النيئ والمطهو',
    preventionEn: 'Cook above 74°C, strict sanitation, raw/cooked segregation'
  },
  {
    id: 'lead',
    nameAr: 'متبقيات الرصاص والمعادن الثقيلة (Lead/Cadmium)',
    nameEn: 'Lead & heavy metal chemical residue',
    category: 'chemical',
    sourceAr: 'مياه الري الملوثة وعوادم المصانع',
    sourceEn: 'Contaminated irrigation water and industrial runoff',
    preventionAr: 'الفحص الدوري للموردين والامتثال للمواصفات القياسية المصرية',
    preventionEn: 'Supplier COA verification and heavy metal ICP-MS testing'
  },
  {
    id: 'glass',
    nameAr: 'شظايا زجاج من كشاف إضاءة مكسور',
    nameEn: 'Glass shards from broken light fixture',
    category: 'physical',
    sourceAr: 'مصابيح الإنارة غير المحمية في صالة التعبئة',
    sourceEn: 'Unshielded overhead lighting in packaging hall',
    preventionAr: 'استخدام أغطية حماية كروية (Shatterproof) وسياسة خلو الزجاج',
    preventionEn: 'Shatterproof lamp shielding and zero-glass policy'
  },
  {
    id: 'peanuts',
    nameAr: 'آثار بروتين الفول السوداني (Peanut Protein)',
    nameEn: 'Peanut allergen protein residues',
    category: 'allergen',
    sourceAr: 'استخدام نفس الماكينة بدون غسيل بعد منتج سابق',
    sourceEn: 'Shared processing equipment without validated wet clean',
    preventionAr: 'تنظيف مخصص، وفحص مسحات الأليرجين، وجدولة الإنتاج',
    preventionEn: 'Dedicated allergen sanitation, swab validation, production scheduling'
  },
  {
    id: 'listeria',
    nameAr: 'بكتيريا الليستيريا (Listeria monocytogenes)',
    nameEn: 'Listeria monocytogenes biofilm',
    category: 'biological',
    sourceAr: 'المصارف والأرضيات الرطبة في ثلاجات حفظ الأغذية',
    sourceEn: 'Drains, standing condensate, and cold room floors',
    preventionAr: 'التطهير الرباعي الدوري والتحكم في رطوبة البيئة والمصارف',
    preventionEn: 'Environmental swab monitoring, quat sanitizers, drain sanitation'
  },
  {
    id: 'chlorine',
    nameAr: 'متبقيات الكلور والمنظفات الكيميائية (Free Chlorine > 5 ppm)',
    nameEn: 'Excessive chlorine / detergent wash residue',
    category: 'chemical',
    sourceAr: 'شطف غير كافٍ بعد دورة التنظيف المكاني (CIP)',
    sourceEn: 'Inadequate post-rinse step during CIP sanitation',
    preventionAr: 'فحص مياه الشطف النهائي بشرائط الـ pH واختبار التعادل',
    preventionEn: 'Validate final rinse water pH and conductivity neutrality'
  },
  {
    id: 'metal-wire',
    nameAr: 'سلك فرجونة تنظيف معدني (Wire Bristle)',
    nameEn: 'Wire bristle from cleaning brush',
    category: 'physical',
    sourceAr: 'استخدام فرش تنظيف سلكية مهترئة',
    sourceEn: 'Damaged steel wire cleaning brush on mixing vat',
    preventionAr: 'حظر الفرش السلكية واستخدام فرش بلاستيكية معتمدة وتفتيش الأدوات',
    preventionEn: 'Prohibit wire brushes, use food-grade nylon, visual audits'
  },
  {
    id: 'gluten',
    nameAr: 'جلوتين القمح في منتج خالي من الجلوتين',
    nameEn: 'Wheat gluten cross-contact in gluten-free line',
    category: 'allergen',
    sourceAr: 'غبار الدقيق المتطاير عبر فتحات التهوية المشتركة',
    sourceEn: 'Airborne wheat flour dust via shared HVAC ventilation',
    preventionAr: 'عزل خطوط الإنتاج بضغط هواء موجب وفلاتر HEPA',
    preventionEn: 'Physical room isolation, positive air pressure, HEPA filtration'
  },
  {
    id: 'aflatoxin',
    nameAr: 'سموم الأفلاتوكسين الفطرية (Aflatoxins)',
    nameEn: 'Aflatoxin mycotoxins (Aspergillus)',
    category: 'chemical',
    sourceAr: 'تخزين الحبوب والمكسرات في رطوبة وحرارة مرتفعة',
    sourceEn: 'Improper grain storage under high humidity (>14% moisture)',
    preventionAr: 'ضبط رطوبة الصوامع أقل من 12% والتهوية المستمرة',
    preventionEn: 'Maintain silo moisture below 12% and aerated cooling'
  },
  {
    id: 'plastic',
    nameAr: 'قطعة بلاستيك صلب من صندوق نقل تالف',
    nameEn: 'Hard plastic shard from damaged tote bin',
    category: 'physical',
    sourceAr: 'تكسر حواف الصناديق البلاستيكية أثناء التفريغ',
    sourceEn: 'Brittle crate rim cracking during raw material tipping',
    preventionAr: 'الفحص اليومي للصناديق واستبعاد الصناديق المشروخة',
    preventionEn: 'Daily crate integrity inspections and colored plastic controls'
  },
  {
    id: 'ecoli',
    nameAr: 'بكتيريا الإشريكية القولونية (E. coli O157:H7)',
    nameEn: 'Escherichia coli O157:H7 bacteria',
    category: 'biological',
    sourceAr: 'مياه غسيل غير صالحة للشرب أو عدم نظافة أيدي العاملين',
    sourceEn: 'Non-potable process water or unhygienic employee hand contact',
    preventionAr: 'غسيل الأيدي الإلزامي، ومطابقة مياه الشرب، وممارسات GHP',
    preventionEn: 'Mandatory handwashing stations, water potability tests, GHP'
  },
  {
    id: 'soy',
    nameAr: 'ليسيثين الصويا غير المصرح به على بطاقة البيانات',
    nameEn: 'Undeclared soy lecithin emulsifier',
    category: 'allergen',
    sourceAr: 'خطأ في طباعة بطاقة البيانات أو تغيير تركيبة التوريد',
    sourceEn: 'Labeling mix-up or unauthorized supplier recipe change',
    preventionAr: 'مراجعة الباركود والبطاقة الغذائية قبل التعبئة ومطابقة الوصفة',
    preventionEn: 'Barcode label verification and QA formulation sign-off'
  }
]

export function useHazardSorterGame() {
  const currentIndex = ref(0)
  const score = ref(0)
  const streak = ref(0)
  const bestStreak = ref(0)
  const completed = ref(false)
  const lastResult = ref<{ isCorrect: boolean; selected: HazardCategory; item: HazardItem } | null>(null)

  const currentItem = computed(() => HAZARDS_POOL[currentIndex.value] || HAZARDS_POOL[0])
  const totalItems = HAZARDS_POOL.length

  function classify(category: HazardCategory) {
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

    if (currentIndex.value < totalItems - 1) {
      currentIndex.value += 1
    } else {
      completed.value = true
    }
  }

  function restartGame() {
    currentIndex.value = 0
    score.value = 0
    streak.value = 0
    completed.value = false
    lastResult.value = null
  }

  return {
    currentIndex,
    totalItems,
    currentItem,
    score,
    streak,
    bestStreak,
    completed,
    lastResult,
    classify,
    restartGame
  }
}
