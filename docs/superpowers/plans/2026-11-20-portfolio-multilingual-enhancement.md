# Bilingual Portfolio with SSR Cookie Theme Engine, Extra Pages & Interactive Food Safety Games Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform El Hassan Mohamed's food safety portfolio into a full-featured bilingual (Arabic RTL default & English LTR) web application matching the benchmark quality of Hussein's portfolio, with a cookie-based SSR theme engine, 4 dedicated pages, and 3 interactive Food Safety QA games.

**Architecture:** Utilize `resuxjs` with `resuxjs/i18n` (Arabic default at `/`, English at `/en`), cookie-first SSR theme persistence with localStorage fallback, centralized bilingual dictionaries in `composables/portfolioContent.ts`, and modular Vue 3 components and composables for the QA games and inspection workflows.

**Tech Stack:** Resux / Vue 3 / TypeScript, Tailwind CSS, `@resux/i18n`, Nitro Server, Python (`python-docx` / headless tools for Arabic CV generation).

## Global Constraints
- English CV text and structure must remain 100% untouched.
- Arabic translation must use authentic Egyptian agricultural and food safety terminology (no AI buzzwords).
- Theme preferences must use first-party cookies for SSR rendering (`resux_hassan_theme`, `resux_hassan_accent_key`, `resux_hassan_custom_hex`).
- Component architecture: no oversized monolithic components; game logic and state machines must live in composables (`composables/use*.ts`).
- Interactive controls must include keyboard accessibility (visible focus, Enter/Space key handling, ARIA attributes).
- Git safety: Run `git status --short --branch` before every commit, push, or branch operation.

---

### Task 1: SSR Cookie Theme Engine & Core Configuration

**Files:**
- Modify: `resux.config.ts`
- Create: `composables/browserHelpers.ts`
- Create: `server/plugins/theme-cookie.ts`
- Modify: `package.json`

**Interfaces:**
- Produces:
  * `readCookiePref(name: string, fallback: string): string`
  * `setCookiePref(name: string, value: string, days?: number): void`
  * `applyThemeAndAccent(theme: 'light' | 'dark', accentKey: string, customHex: string): void`
  * `ACCENT_PRESETS`: records for `forest`, `navy`, `amber`, `steel`.

- [ ] **Step 1: Create `composables/browserHelpers.ts` with cookie-first persistence and CSS variable updater**

```ts
export type LocaleCode = 'ar' | 'en'
export type ThemeMode = 'light' | 'dark'
export type AccentPresetKey = 'forest' | 'navy' | 'amber' | 'steel' | 'custom'

export const STORAGE_KEYS = {
  theme: 'resux_hassan_theme',
  accentKey: 'resux_hassan_accent_key',
  customHex: 'resux_hassan_custom_hex'
} as const

export const ACCENT_PRESETS: Record<Exclude<AccentPresetKey, 'custom'>, {
  light: { accent: string; ink: string }
  dark: { accent: string; ink: string }
}> = {
  forest: {
    light: { accent: '#1B4332', ink: '#FFFFFF' },
    dark: { accent: '#34D399', ink: '#0B1510' }
  },
  navy: {
    light: { accent: '#0F2942', ink: '#FFFFFF' },
    dark: { accent: '#60A5FA', ink: '#0B0F17' }
  },
  amber: {
    light: { accent: '#9A3412', ink: '#FFFFFF' },
    dark: { accent: '#FBBF24', ink: '#0B0F17' }
  },
  steel: {
    light: { accent: '#334155', ink: '#FFFFFF' },
    dark: { accent: '#94A3B8', ink: '#0B0F17' }
  }
}

export function readCookie(name: string, fallback = ''): string {
  try {
    if (typeof document === 'undefined') return fallback
    const match = document.cookie.match(new RegExp('(^|;\\s*)(' + name + ')=([^;]*)'))
    return match ? decodeURIComponent(match[3]) : fallback
  } catch {
    return fallback
  }
}

export function writeCookie(name: string, value: string, days = 365): void {
  try {
    if (typeof document === 'undefined') return
    const expires = new Date(Date.now() + days * 864e5).toUTCString()
    document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax`
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(name, value)
    }
  } catch {}
}

export function readStoredPref(key: string, fallback: string): string {
  const fromCookie = readCookie(key)
  if (fromCookie) return fromCookie
  try {
    if (typeof localStorage !== 'undefined') {
      return localStorage.getItem(key) || fallback
    }
  } catch {}
  return fallback
}

export function saveStoredPref(key: string, value: string): void {
  writeCookie(key, value)
}

export function hexToRgbTuple(hex: string): [number, number, number] {
  const clean = hex.replace('#', '')
  if (clean.length !== 6) return [27, 67, 50]
  const r = Number.parseInt(clean.slice(0, 2), 16)
  const g = Number.parseInt(clean.slice(2, 4), 16)
  const b = Number.parseInt(clean.slice(4, 6), 16)
  return Number.isFinite(r) && Number.isFinite(g) && Number.isFinite(b) ? [r, g, b] : [27, 67, 50]
}

export function getContrastInk(hex: string): string {
  const [r, g, b] = hexToRgbTuple(hex)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.62 ? '#0F172A' : '#FFFFFF'
}

export function applyThemeAndAccent(theme: ThemeMode, accentKey: AccentPresetKey, customHex: string): void {
  const doc = globalThis.document
  if (!doc) return
  const root = doc.documentElement
  root.setAttribute('data-theme', theme)
  const isDark = theme === 'dark'

  let accent = '#1B4332'
  let ink = '#FFFFFF'

  if (accentKey === 'custom' && customHex) {
    accent = customHex
    ink = getContrastInk(customHex)
  } else {
    const preset = ACCENT_PRESETS[accentKey === 'custom' ? 'forest' : accentKey] ?? ACCENT_PRESETS.forest
    const pal = isDark ? preset.dark : preset.light
    accent = pal.accent
    ink = pal.ink
  }

  const [r, g, b] = hexToRgbTuple(accent)
  root.style.setProperty('--accent', accent)
  root.style.setProperty('--accent-ink', ink)
  root.style.setProperty('--accent-soft', `rgba(${r}, ${g}, ${b}, ${isDark ? 0.22 : 0.12})`)
  root.style.setProperty('--accent-border', `rgba(${r}, ${g}, ${b}, ${isDark ? 0.45 : 0.28})`)

  const themeMeta = doc.querySelector('meta[name="theme-color"]')
  if (themeMeta) {
    themeMeta.setAttribute('content', accent)
  }
}
```

- [ ] **Step 2: Create Nitro SSR hook `server/plugins/theme-cookie.ts`**

```ts
import { defineNitroPlugin } from 'nitropack/runtime'

export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('render:html', (htmlContext, { event }) => {
    try {
      const cookies = event?.node?.req?.headers?.cookie || ''
      const themeMatch = cookies.match(/(?:^|;\s*)resux_hassan_theme=([^;]*)/)
      const theme = themeMatch ? decodeURIComponent(themeMatch[1]) : 'light'
      if (theme === 'dark') {
        htmlContext.htmlAttrs.push('data-theme="dark"')
      } else {
        htmlContext.htmlAttrs.push('data-theme="light"')
      }
    } catch {}
  })
})
```

- [ ] **Step 3: Update `resux.config.ts` with `resuxjs/i18n`, inline zero-FOUC head script, and fonts**

- [ ] **Step 4: Verify syntax & build test**
Run: `npm run build` or `resux build`
Expected: Zero build errors.

- [ ] **Step 5: Git commit**
Run: `git status --short --branch`
Run: `git add composables/browserHelpers.ts server/plugins/theme-cookie.ts resux.config.ts`
Run: `git commit -m "feat(theme): implement cookie-first SSR theme engine and i18n configuration"`

---

### Task 2: Centralized Bilingual Content Dictionary (`composables/portfolioContent.ts`)

**Files:**
- Create: `composables/portfolioContent.ts`

**Interfaces:**
- Produces:
  * `export interface HassanProfile { ... }`
  * `export const HASSAN_DATA: Record<'ar' | 'en', HassanProfile>`

- [ ] **Step 1: Write `composables/portfolioContent.ts`**
  - Include full Arabic translation using standard Egyptian agricultural & food safety terms.
  - Strictly preserve English ATS text exactly as found in `El_Hassan_Mohamed_CV.pdf`.
  - Include navigation links, KPI metrics, timeline, project definitions, certification items, competencies, FAQs, and procedures data.

- [ ] **Step 2: Typecheck & lint validation**
Run: `npx tsc --noEmit`
Expected: No type errors.

- [ ] **Step 3: Git commit**
Run: `git status --short --branch`
Run: `git add composables/portfolioContent.ts`
Run: `git commit -m "feat(content): add comprehensive bilingual data dictionary"`

---

### Task 3: Dual-Tier Header, Navigation & Responsive Layout (`layouts/default.vue`)

**Files:**
- Modify: `layouts/default.vue`
- Modify: `public/styles.css`

**Interfaces:**
- Consumes: `browserHelpers.ts`, `portfolioContent.ts`

- [ ] **Step 1: Update `layouts/default.vue`**
  - Implement top credentials bar with phone link, theme mode toggle (`dark`/`light`), 4 color swatch buttons, and `<input type="color">`.
  - Implement language switcher (`العربية` / `English`) with route preservation.
  - Implement sticky navigation with routes: `/`, `/procedures`, `/faq`, `/games`, `/cv`, `/contact`.
  - Add accessible mobile menu drawer with keyboard focus handling.

- [ ] **Step 2: Update `public/styles.css` with dark mode variables & theme tokens**
  - Add `[data-theme="dark"]` rules for surface, background, and ink contrast.
  - Add swatch button styling, active border rings, and mobile drawer transitions.

- [ ] **Step 3: Test and commit**
Run: `git status --short --branch`
Run: `git add layouts/default.vue public/styles.css`
Run: `git commit -m "feat(layout): add bilingual header, theme switcher, and mobile drawer"`

---

### Task 4: Bilingual Overview (`pages/index.vue`) & ATS CV Replica (`pages/cv.vue`)

**Files:**
- Modify: `pages/index.vue`
- Modify: `pages/cv.vue`

**Interfaces:**
- Consumes: `HASSAN_DATA[lang]`, `useRoute()`, `useI18n()`

- [ ] **Step 1: Refactor `pages/index.vue`**
  - Dynamically read `profile = computed(() => HASSAN_DATA[lang.value])`.
  - Render bilingual hero, KPI metric cards, ISO/HACCP filterable matrix, experience timeline, and technical skills grid.

- [ ] **Step 2: Refactor `pages/cv.vue`**
  - Render exact single-column bordered table replica.
  - When `lang === 'ar'`, render the authentic Arabic CV table.
  - When `lang === 'en'`, render the untouched original English ATS CV table.
  - Wire download buttons:
    * PDF: `/El_Hassan_Mohamed_Arabic_CV.pdf` (AR) or `/El_Hassan_Mohamed_CV.pdf` (EN)
    * DOCX: `/El_Hassan_Mohamed_Arabic_CV.docx` (AR) or `/El_Hassan_Mohamed_CV.docx` (EN)

- [ ] **Step 3: Test and commit**
Run: `git status --short --branch`
Run: `git add pages/index.vue pages/cv.vue`
Run: `git commit -m "feat(pages): make homepage and ATS CV replica fully bilingual"`

---

### Task 5: Arabic CV Document Generation (`.docx` & `.pdf`)

**Files:**
- Create: `scripts/generate_arabic_cv.py`
- Generate: `public/El_Hassan_Mohamed_Arabic_CV.docx`
- Generate: `public/El_Hassan_Mohamed_Arabic_CV.pdf`
- Copy to: `G:\hassan_cv\El_Hassan_Mohamed_Arabic_CV.docx` & `.pdf`

- [ ] **Step 1: Write `scripts/generate_arabic_cv.py`**
  - Use `python-docx` to construct the exact single-column bordered table replica in Arabic with right-to-left text alignment and Arial/Calibri styling.
  - Populate with the verified Arabic translation.

- [ ] **Step 2: Run script to generate DOCX and PDF**
Run: `python scripts/generate_arabic_cv.py`
Expected: Output files created in `public/` and `G:\hassan_cv\`.

- [ ] **Step 3: Git commit**
Run: `git status --short --branch`
Run: `git add public/El_Hassan_Mohamed_Arabic_CV.* scripts/generate_arabic_cv.py`
Run: `git commit -m "feat(cv): generate official Arabic DOCX and PDF CV files"`

---

### Task 6: Dedicated Pages: Procedures, FAQ & Contact

**Files:**
- Create: `pages/procedures.vue`
- Create: `pages/faq.vue`
- Create: `pages/contact.vue`

- [ ] **Step 1: Create `pages/procedures.vue`**
  - Display the 4 core Food Safety operational workflows:
    1. HACCP 7-Principles Lifecycle
    2. ISO 22000:2018 FSMS PDCA Audit Cycle
    3. Sanitation Standard Operating Procedures (SSOPs) & PRPs
    4. Nonconformity RCA (5-Whys) & CAPA Resolution

- [ ] **Step 2: Create `pages/faq.vue`**
  - Interactive accordion or card grid answering essential food safety, QA/QC, and NFSA questions in both languages.

- [ ] **Step 3: Create `pages/contact.vue`**
  - Direct coordinates (phone, email, WhatsApp, LinkedIn, Giza location).
  - Interview / consultation booking inquiry form with auto-save in localStorage and direct WhatsApp/email action buttons.

- [ ] **Step 4: Test and commit**
Run: `git status --short --branch`
Run: `git add pages/procedures.vue pages/faq.vue pages/contact.vue`
Run: `git commit -m "feat(pages): add procedures, faq, and contact pages"`

---

### Task 7: Interactive Food Safety QA Lab & Games

**Files:**
- Create: `composables/useHaccpGame.ts`
- Create: `composables/useHazardSorterGame.ts`
- Create: `composables/useColdChainGame.ts`
- Create: `components/games/HaccpDecisionTree.vue`
- Create: `components/games/HazardSorterGame.vue`
- Create: `components/games/ColdChainInspector.vue`
- Create: `pages/games.vue`

- [ ] **Step 1: Create game composables with isolated state machines and scoring rules**
- [ ] **Step 2: Create `components/games/HaccpDecisionTree.vue` (Codex Alimentarius CCP Decision Tree)**
- [ ] **Step 3: Create `components/games/HazardSorterGame.vue` (Bio, Chem, Phys, Allergen classification)**
- [ ] **Step 4: Create `components/games/ColdChainInspector.vue` (Interactive Temperature Audit Slider)**
- [ ] **Step 5: Assemble `pages/games.vue` with tab switcher and progress/score badge**
- [ ] **Step 6: Test and commit**
Run: `git status --short --branch`
Run: `git add composables/use*Game.ts components/games/* pages/games.vue`
Run: `git commit -m "feat(games): implement interactive food safety QA laboratory and games"`

---

### Task 8: End-to-End Build Verification & Post-Task Review

**Files:**
- All touched files

- [ ] **Step 1: Run production build**
Run: `npm run build`
Expected: Successful build with exit code 0.

- [ ] **Step 2: Verify SSR output and route responses**
Verify both `/` and `/en` routes render without runtime errors.

- [ ] **Step 3: Run post-task review skills**
Invoke `code-review` and `frontend-code-review` to ensure clean architecture and adherence to project rules.
