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
  let toast = document.getElementById('hassan-toast')
  if (!toast) {
    toast = document.createElement('div')
    toast.id = 'hassan-toast'
    document.body.appendChild(toast)
  }
  toast.textContent = message
  toast.classList.add('toast-visible')
  setTimeout(() => {
    toast?.classList.remove('toast-visible')
  }, 2400)
}
