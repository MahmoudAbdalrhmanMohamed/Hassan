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

export function normalizeLocale(raw: unknown): LocaleCode {
  return String(raw || '').toLowerCase() === 'en' ? 'en' : 'ar'
}

export function readCookie(name: string, fallback = ''): string {
  try {
    if (typeof document === 'undefined') return fallback
    const match = document.cookie.match(new RegExp('(?:^|;\\s*)' + name + '=([^;]*)'))
    return match ? decodeURIComponent(match[1]) : fallback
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

export function syncScopeSelectionDom(id: string, label?: string, desc?: string): void {
  const doc = globalThis.document
  if (!doc) return
  const sel = doc.getElementById('native-scope-select') as HTMLSelectElement | null
  if (sel) {
    sel.value = id
    for (let i = 0; i < sel.options.length; i++) {
      sel.options[i].selected = (sel.options[i].value === id)
    }
  }
  if (label) {
    const lblEl = doc.getElementById('scope-trigger-label')
    if (lblEl) lblEl.textContent = label
  }
  if (desc) {
    const descEl = doc.getElementById('scope-trigger-desc')
    if (descEl) descEl.textContent = desc
  }
  const lb = doc.getElementById('scope-options-listbox')
  if (lb) {
    lb.hidden = true
    lb.setAttribute('hidden', 'true')
    lb.style.display = 'none'
  }
  const bd = doc.getElementById('scope-select-backdrop')
  if (bd) {
    bd.hidden = true
    bd.setAttribute('hidden', 'true')
    bd.style.display = 'none'
  }
  const trig = doc.getElementById('input-inquiry-scope')
  if (trig) {
    trig.setAttribute('aria-expanded', 'false')
  }
}

export function toggleSelectDropdownDom(isOpen: boolean): void {
  const doc = globalThis.document
  if (!doc) return
  const lb = doc.getElementById('scope-options-listbox')
  const bd = doc.getElementById('scope-select-backdrop')
  const trig = doc.getElementById('input-inquiry-scope')
  if (isOpen) {
    if (lb) {
      lb.hidden = false
      lb.removeAttribute('hidden')
      lb.style.display = 'block'
    }
    if (bd) {
      bd.hidden = false
      bd.removeAttribute('hidden')
      bd.style.display = 'block'
    }
    if (trig) trig.setAttribute('aria-expanded', 'true')
  } else {
    if (lb) {
      lb.hidden = true
      lb.setAttribute('hidden', 'true')
      lb.style.display = 'none'
    }
    if (bd) {
      bd.hidden = true
      bd.setAttribute('hidden', 'true')
      bd.style.display = 'none'
    }
    if (trig) trig.setAttribute('aria-expanded', 'false')
  }
}

export function triggerFileInputDom(): void {
  const doc = globalThis.document
  if (!doc) return
  const input = doc.getElementById('fileInputEl') as HTMLInputElement | null
  if (input && !input.disabled) {
    input.click()
  }
}

export function resetFileInputDom(): void {
  const doc = globalThis.document
  if (!doc) return
  const input = doc.getElementById('fileInputEl') as HTMLInputElement | null
  if (input) {
    input.value = ''
  }
}

export function scheduleAsyncDomTask(task: () => void | Promise<void>): void {
  setTimeout(() => {
    void task()
  }, 0)
}

export function triggerResumableActionDom(elementId: string): void {
  const doc = globalThis.document
  if (!doc) return
  const btn = doc.getElementById(elementId) as HTMLButtonElement | null
  if (btn && !btn.disabled) {
    btn.click()
  }
}

export function focusContactErrorDom(
  errors?: Record<string, string>,
  fallbackBannerId = 'rx-form-error-alert'
): void {
  const doc = globalThis.document
  if (!doc) return
  const fieldTargetMap: Array<[string, string]> = [
    ['senderName', 'input-sender-name'],
    ['senderEmail', 'input-sender-email'],
    ['message', 'input-inquiry-msg']
  ]
  if (errors) {
    for (const [key, domId] of fieldTargetMap) {
      if (errors[key]) {
        const input = doc.getElementById(domId) as HTMLElement | null
        if (input) {
          input.scrollIntoView({ behavior: 'smooth', block: 'center' })
          input.focus({ preventScroll: true })
          return
        }
      }
    }
  }
  const banner = doc.getElementById(fallbackBannerId)
  if (banner) {
    banner.scrollIntoView({ behavior: 'smooth', block: 'center' })
    banner.focus({ preventScroll: true })
  }
}

export function syncContactFormDomInputs(): {
  name?: string
  email?: string
  phone?: string
  scopeId?: string
  message?: string
} {
  const doc = globalThis.document
  if (!doc) return {}
  const res: { name?: string; email?: string; phone?: string; scopeId?: string; message?: string } = {}
  const nameEl = doc.getElementById('input-sender-name') as HTMLInputElement | null
  const emailEl = doc.getElementById('input-sender-email') as HTMLInputElement | null
  const phoneEl = doc.getElementById('input-sender-phone') as HTMLInputElement | null
  const scopeEl = doc.getElementById('native-scope-select') as HTMLSelectElement | null
  const msgEl = doc.getElementById('input-inquiry-msg') as HTMLTextAreaElement | null
  if (nameEl && nameEl.value !== undefined) res.name = nameEl.value
  if (emailEl && emailEl.value !== undefined) res.email = emailEl.value
  if (phoneEl && phoneEl.value !== undefined) res.phone = phoneEl.value
  if (scopeEl && scopeEl.value) res.scopeId = scopeEl.value
  if (msgEl && msgEl.value !== undefined) res.message = msgEl.value
  return res
}

export function sendMailtoInquiry(email: string, subject: string, body: string): void {
  if (typeof window === 'undefined') return
  const enc = encodeURIComponent
  window.location.href = `mailto:${email}?subject=${enc(subject)}&body=${enc(body)}`
}

export function printDocument(): void {
  if (typeof window !== 'undefined') {
    window.print()
  }
}

export function copyTextToClipboard(text: string, toastMessage = ''): void {
  if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      if (toastMessage) showToast(toastMessage)
    }).catch(() => {
      fallbackCopy(text, toastMessage)
    })
  } else {
    fallbackCopy(text, toastMessage)
  }
}

function fallbackCopy(text: string, toastMessage = ''): void {
  try {
    if (typeof document === 'undefined') return
    const el = document.createElement('textarea')
    el.value = text
    el.style.position = 'fixed'
    el.style.left = '-9999px'
    document.body.appendChild(el)
    el.select()
    document.execCommand('copy')
    document.body.removeChild(el)
    if (toastMessage) showToast(toastMessage)
  } catch {}
}

export function showToast(message: string): void {
  if (typeof document === 'undefined') return
  let toast = document.getElementById('rx-toast') || document.getElementById('hassan-toast')
  if (!toast) {
    toast = document.createElement('div')
    toast.id = 'rx-toast'
    toast.className = 'fixed bottom-5 end-5 z-50 px-4 py-3 rx-card-static border-s-4 border-s-[var(--accent)] text-xs font-bold shadow-lg'
    document.body.appendChild(toast)
  }
  const textSpan = toast.querySelector('#rx-toast-text') || toast
  textSpan.textContent = message
  toast.classList.remove('hidden')
  toast.style.display = 'block'
  setTimeout(() => {
    toast?.classList.add('hidden')
    if (toast) toast.style.display = 'none'
  }, 2800)
}

export const showChambersToast = showToast
