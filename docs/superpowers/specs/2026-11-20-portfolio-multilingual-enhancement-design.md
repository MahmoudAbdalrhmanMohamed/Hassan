# Design Specification: Bilingual (Arabic RTL & English LTR) Portfolio with Theme Engine, Extra Pages & Interactive Food Safety Games

**Author**: Antigravity  
**Date**: 2026-11-20  
**Repository**: `G:\hassan_cv\el-hassan-resux-portfolio`  
**Reference Benchmark**: `G:\hussien_cv\resux-portfolio-v0.4.0-beta.7` (`https://alhussein-legal-chambers-portfolio.vercel.app/`)  
**Target Profile**: El Hassan Mohamed Abd Alla Abd ElGhani — Food Safety & Quality Assurance (QA/QC) Specialist, B.Sc. in Agriculture (Ain Shams University, 2024)

---

## 1. Executive Summary & Goals

This specification defines the complete modernization of El Hassan Mohamed's professional portfolio to achieve visual and technical parity with the benchmark standard set by the Al Hussein legal portfolio. 

### Core Objectives
1. **Full Bilingual Support (`ar` RTL and `en` LTR)**:
   - Root `/` serves native Arabic by default with full right-to-left typography, layout mirrors, and authentic Egyptian food safety / agricultural terminology.
   - `/en` serves English with full left-to-right alignment.
   - High editorial quality: strictly non-AI-sounding Arabic translation that reflects authentic industrial quality control phrasing.
   - **Untouched English CV**: The original ATS-compliant English CV content, structure, and text remain 100% unaltered.
2. **Dark / Light Theme Engine & Dynamic Color Customization**:
   - High-contrast Light Mode (alabaster and warm paper) and Dark Mode (deep botanical dark slate).
   - Zero-FOUC inline pre-hydration script preventing flashes of wrong theme or accent.
   - 4 industry-tailored accent presets:
     - **Botanical Forest** (`#1B4332` light / `#34D399` dark)
     - **Quality Navy** (`#0F2942` light / `#60A5FA` dark)
     - **Harvest Amber** (`#9A3412` light / `#FBBF24` dark)
     - **Slate Steel** (`#334155` light / `#94A3B8` dark)
   - Interactive HTML5 Color Picker `<input type="color">` dynamically calculating contrast inks and CSS properties (`--accent`, `--accent-ink`, `--accent-soft`, `--accent-border`).
3. **Dedicated Pages**:
   - `/` & `/en`: Portfolio Overview, Executive Dossier, Metrics Strip, ISO Matrix, Experience Timeline.
   - `/cv` & `/en/cv`: Dual-language ATS CV Replica with direct PDF/DOCX downloads and print styles.
   - `/procedures` & `/en/procedures`: Food Safety & Quality Protocols (HACCP 7 Principles, ISO 22000 Audit Lifecycle, SSOPs, CAPA Workflows).
   - `/faq` & `/en/faq`: Comprehensive QA/QC Regulatory Knowledge Guide & Industry Questions.
   - `/games` & `/en/games`: Interactive QA Laboratory featuring 3 specialized training games.
   - `/contact` & `/en/contact`: Direct coordinates, inquiry booking form, location details.
4. **Interactive Food Safety & QA Games (Vue 3 / TypeScript)**:
   - **Game 1: HACCP Decision Tree Simulator** (Codex Alimentarius CCP vs OPRP vs PRP determination).
   - **Game 2: Food Safety Hazard Hunter (Sorter Challenge)** (Fast-paced classification of Biological, Chemical, Physical & Allergen hazards with scoring and feedback).
   - **Game 3: Cold Chain & Storage Critical Limits Inspector** (Interactive temperature controller checking perishable food safety thresholds and danger zones).
5. **Arabic CV Document Generation**:
   - Generation of official `El_Hassan_Mohamed_Arabic_CV.docx` and `El_Hassan_Mohamed_Arabic_CV.pdf` matching the styling and standards of the existing English documents.

---

## 2. System Architecture & Routing

### 2.1 Resux Configuration (`resux.config.ts`)
```ts
export default defineResuxConfig({
  router: { viewTransition: true },
  modules: [
    'resuxjs/i18n',
    'security',
    [
      'resuxjs/fonts',
      {
        families: [
          { name: 'IBM Plex Sans Arabic', weights: [400, 600, 700], fallbacks: ['Arial'] },
          { name: 'Readex Pro', weights: [600, 700], fallbacks: ['Arial'] },
          { name: 'Plus Jakarta Sans', weights: [400, 600, 700], fallbacks: ['Arial'] }
        ]
      }
    ]
  ],
  i18n: {
    defaultLocale: 'ar',
    fallbackLocale: 'ar',
    strategy: 'prefix_except_default',
    locales: [
      { code: 'ar', name: 'العربية', dir: 'rtl' },
      { code: 'en', name: 'English', dir: 'ltr' }
    ]
  }
})
```

### 2.2 Route Hierarchy
- `/` -> `pages/index.vue` (Arabic default)
- `/en` -> `pages/index.vue` (English version)
- `/cv` & `/en/cv` -> `pages/cv.vue`
- `/procedures` & `/en/procedures` -> `pages/procedures.vue`
- `/faq` & `/en/faq` -> `pages/faq.vue`
- `/games` & `/en/games` -> `pages/games.vue`
- `/contact` & `/en/contact` -> `pages/contact.vue`

---

## 3. Theme Engine & Color Palette

### 3.1 Cookie-Based Storage for Optimal SSR & Resilient Hydration
- **Cookie-First Theme & Accent Persistence**:
  - Theme and accent preferences are stored in first-party `SameSite=Lax` cookies:
    * `resux_hassan_theme`: `'light' | 'dark'` (Max-Age: 31536000)
    * `resux_hassan_accent_key`: `'forest' | 'navy' | 'amber' | 'steel' | 'custom'` (Max-Age: 31536000)
    * `resux_hassan_custom_hex`: hex string (Max-Age: 31536000)
  - Synchronous `localStorage` mirroring as resilient client fallback.
  - **Server-Side Rendering (SSR) Integration**:
    * Nitro server plugin / Resux request hook reads the incoming `resux_hassan_theme` cookie from the request headers and sets `<html data-theme="...">` directly on the initial SSR response HTML.
    * This completely eliminates client hydration mismatch and guarantees zero layout shift or theme flashing.
- **Root CSS Variables**:
  - `--accent`: active primary color
  - `--accent-ink`: text color for buttons (`#FFFFFF` or `#0F172A` based on luminance calculation)
  - `--accent-soft`: 10-18% alpha background tint
  - `--accent-border`: 28-42% alpha border tint
  - `--surface`: `#FFFFFF` (light) / `#11221A` (dark)
  - `--surface-alt`: `#FAF8F5` (light) / `#0B1510` (dark)
  - `--ink`: `#18181B` (light) / `#F3F4F6` (dark)
  - `--ink-muted`: `#57534E` (light) / `#94A3B8` (dark)

### 3.2 Presets Definition
| Key | Label (AR / EN) | Light Hex | Dark Hex |
|---|---|---|---|
| `forest` | أخضر نباتي / Botanical Forest | `#1B4332` | `#34D399` |
| `navy` | كحلي جودة / Quality Navy | `#0F2942` | `#60A5FA` |
| `amber` | كهرماني زراعي / Harvest Amber | `#9A3412` | `#FBBF24` |
| `steel` | رمادي صناعي / Slate Steel | `#334155` | `#94A3B8` |

---

## 4. Content Strategy & Linguistic Rigor

### 4.1 Strict Untouched English CV
The English CV replica on `/en/cv` and all English copy retain the original wording from `El_Hassan_Mohamed_CV.pdf`:
- Degrees: *Bachelor's Degree in Agriculture (Ain Shams University, 2024)*
- Roles: *Food Quality and Safety Trainee (Quality and Food Safety Institute)*, *Poultry Production Trainee (Al-Sad Poultry Production Farms)*, *Sales Representative (LANS Academy)*, *Customer Operations (Talabat)*
- Certifications: *ISO 22000:2018, ISO 50001:2018, ISO 14001, HACCP, PRPs, GMP, GHP, ICDL*

### 4.2 Authentic Egyptian Arabic Translation (Non-AI Tone)
The Arabic copy avoids literal or mechanical machine-translation phrasing and adopts standard terminology from Egyptian Agricultural faculties, NFSA (الهيئة القومية لسلامة الغذاء), and ISO certification bodies:
- الاسم: **الحسن محمد عبد اللاه عبد الغني**
- التخصص: **أخصائي توكيد وجودة الأغذية وسلامة الغذاء (QA/QC & FSMS Specialist)**
- المؤهل: **بكالوريوس العلوم الزراعية – جامعة عين شمس (دفعة 2024)**
- معهد الجودة: **معهد الجودة وسلامة الغذاء – برنامج تدريب نظم إدارة الجودة والسلامة الغذائية**
- الخبرات:
  - مراجعة وتطبيق متطلبات نظم إدارة سلامة الغذاء والممارسات التصنيعية والصحية الجيدة (GMP/GHP).
  - إجراء تحليلات المخاطر البيولوجية والكيميائية والفيزيائية وتحديد نقاط التحكم الحرجة (CCPs) وتصميم برامج المتطلبات المسبقة (PRPs).
  - صياغة إجراءات التشغيل القياسية (SOPs) ونماذج الرقابة وإجراءات تصحيح عدم المطابقة (CAPA) وتحليل الأسباب الجذرية (RCA).
  - إدارة العمليات الإنتاجية وتدابير الأمان الحيوي والتحصينات بمزارع الدواجن.

---

## 5. Detailed Page Specifications

### 5.1 Overview Page (`pages/index.vue`)
- Hero header with candidate credentials, residency (الجيزة – مصر), and immediate availability for manufacturing QA/QC roles.
- Key metrics grid: 7 Food Safety Standards, ASU 2024 Graduate, 100% ATS-Compliant CV, Giza/Cairo location readiness.
- Interactive ISO / Food Safety Standards Matrix with category filtering.
- Two-column timeline: Professional Training & Operations on the left; Projects & Certifications on the right.
- Core technical competencies grid, computer skills (ICDL, Excel for QA logs), and language proficiency.

### 5.2 ATS CV Page (`pages/cv.vue`)
- Quick action banner: PDF download, DOCX download, Print trigger.
- Exact single-column bordered table replica matching ATS requirements.
- Full bilingual rendering based on route (`/cv` displays Arabic ATS layout; `/en/cv` displays untouched English ATS layout).

### 5.3 Procedures & Inspection Protocols (`pages/procedures.vue`)
- **Track 1: HACCP 7-Principle Implementation Lifecycle** (Hazard analysis, CCP determination, critical limits, monitoring system, corrective actions, verification, documentation).
- **Track 2: ISO 22000:2018 FSMS Audit & PDCA Architecture** (Context, leadership, planning, support & operations, performance evaluation, improvement).
- **Track 3: Sanitation Standard Operating Procedures (SSOPs) & PRPs** (Water quality, food-contact surface cleanliness, cross-contamination prevention, handwashing facilities, chemical storage, pest exclusion).
- **Track 4: Nonconformity & CAPA Resolution Protocol** (Containment, Root Cause Analysis using 5-Whys/Fishbone, corrective plan execution, preventive recurrence safeguards).

### 5.4 Food Safety & QA Guide (`pages/faq.vue`)
- Structured FAQ covering:
  - الفرق العملي بين نقاط التحكم الحرجة (CCPs) وبرامج المتطلبات المسبقة التشغيلية (OPRPs) والمتطلبات المسبقة (PRPs).
  - معايير الهيئة القومية لسلامة الغذاء (NFSA) لتسجيل وتأهيل المنشآت الغذائية.
  - إدارة مخاطر مسببات الحساسية (Allergens) ومنع التلوث التبادلي في خطوط الإنتاج.
  - منهجية إدارة درجات الحرارة وسلسلة التبريد للمنتجات الحساسة (Cold Chain Integrity).
  - التحقق من الصلاحية وفحوصات الجودة الفيزيائية والحسية والميكروبيولوجية.

### 5.5 Interactive QA Lab & Games (`pages/games.vue`)
Three custom Vue 3 interactive components designed with full accessibility, keyboard controls, sound-fx free clean design, and educational value:

1. **HACCP Decision Tree Simulator (`HaccpDecisionTree.vue`)**:
   - Presents realistic food processing scenarios (e.g. Milk Pasteurization, Frozen Patty Metal Detection, Bakery Flour Sifting, Poultry Cold Storage).
   - Prompts the 4 standardized Codex Alimentarius questions:
     * Q1: Do preventive control measures exist?
     * Q2: Is the step specifically designed to eliminate or reduce the hazard to an acceptable level?
     * Q3: Could contamination occur at unacceptable levels or increase to unacceptable levels?
     * Q4: Will a subsequent step eliminate or reduce the hazard to an acceptable level?
   - Concludes with the validated classification: **CCP (Critical Control Point)**, **OPRP (Operational Prerequisite Program)**, or **PRP (Prerequisite Program)** with detailed rationale.

2. **Food Safety Hazard Hunter / Sorter (`HazardSorterGame.vue`)**:
   - Presents 16 real-world food industry hazards:
     * *Biological*: Salmonella enterica, Listeria monocytogenes, E. coli O157:H7, Aspergillus flavus (Aflatoxins).
     * *Chemical*: Sanitizer chemical residue, Heavy metal lead, Pesticide organophosphates, Cleaning agent caustic soda.
     * *Physical*: Stainless steel metal shavings, Glass shards from inspection light, Plastic container fragment, Wood pallet splinter.
     * *Allergens*: Peanut protein traces, Gluten in oat processing, Soy lecithin cross-contact, Shellfish tropomyosin.
   - Interactive category sorting targets with instant feedback, streak counters, and compliance scoring.

3. **Cold Chain & Critical Limits Inspector (`ColdChainInspector.vue`)**:
   - Interactive temperature slider (-25°C to +100°C) testing compliance across critical control steps:
     * Deep Freezer Storage (-18°C or colder)
     * Chilled Poultry & Meat Cold Holding (0°C to 4°C)
     * The Temperature Danger Zone (5°C to 60°C — bacterial multiplication zone)
     * Hot Holding Buffet Line (60°C or hotter)
     * Liquid Pasteurization Critical Limit (72°C for 15 seconds)
   - Real-time visual gauge, microbiological risk indicators, and corrective action alerts when thresholds are violated.

### 5.6 Contact & Inquiries Page (`pages/contact.vue`)
- Direct contact coordinates: Mobile (`+201143125143`), Email (`hm6574062@gmail.com`), LinkedIn profile, Address (Giza, Egypt).
- Client & employer inquiry form with fields for Name, Organization, Role/Opportunity, Subject, and Message with local storage draft preservation and direct WhatsApp / email mailto triggers.

---

## 6. Verification & Quality Gates
- `npm run build` / `resux build` must compile without errors.
- Both `/` (Arabic) and `/en` (English) routes must render valid SSR HTML with respective `dir="rtl"` and `dir="ltr"` attributes.
- Theme switching and color customization must persist across page navigation.
- All 3 games must execute flawlessly on desktop and mobile viewports with full touch and mouse support.
- English CV text must remain 100% identical to the source document.
- Generated Arabic CV DOCX/PDF files must exist in `public/` and download reliably.
