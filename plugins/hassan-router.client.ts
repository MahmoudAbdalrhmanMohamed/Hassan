import {
  STORAGE_KEYS,
  applyThemeAndAccent,
  readStoredPref
} from '@/composables/browserHelpers'

function normalizeCleanPath(pathname: string): string {
  const raw = String(pathname || '/')
  const stripped = raw.replace(/^\/en(?=\/|$)/, '') || '/'
  return stripped.length > 1 && stripped.endsWith('/') ? stripped.slice(0, -1) : stripped
}

function syncNavigationAndPreferences() {
  if (typeof document === 'undefined' || typeof location === 'undefined') return

  const currentPath = location.pathname || '/'
  const isEnglish = currentPath === '/en' || currentPath.startsWith('/en/')
  const clean = normalizeCleanPath(currentPath)

  // 1. Keep desktop active navigation link synchronized during soft navigation
  const nav = document.getElementById('primary-desktop-nav')
  if (nav) {
    const links = nav.querySelectorAll('a[href]')
    for (const link of links) {
      const href = link.getAttribute('href') || '/'
      const linkClean = normalizeCleanPath(href)
      if (linkClean === clean) {
        link.classList.add('rx-nav-active', 'active-link')
        link.setAttribute('aria-current', 'page')
      } else {
        link.classList.remove('rx-nav-active', 'active-link')
        link.removeAttribute('aria-current')
      }
    }
  }

  // 2. Keep language switch link pointed to current route in counterpart locale
  const langSwitch = document.getElementById('btn-lang-switch')
  if (langSwitch) {
    const targetHref = isEnglish
      ? clean
      : (clean === '/' ? '/en' : `/en${clean}`)
    langSwitch.setAttribute('href', targetHref)
    langSwitch.setAttribute('title', isEnglish ? 'التبديل إلى العربية' : 'Switch to English')
    const langSpan = langSwitch.querySelector('span')
    if (langSpan) {
      langSpan.textContent = isEnglish ? 'العربية' : 'English'
    }
  }

  // 3. Preserve saved theme & dynamic accent palette across transitions
  const savedTheme = readStoredPref(STORAGE_KEYS.theme, 'light') === 'dark' ? 'dark' : 'light'
  const savedAccent = readStoredPref(STORAGE_KEYS.accentKey, 'forest') as 'forest' | 'navy' | 'amber' | 'steel' | 'custom'
  const savedHex = readStoredPref(STORAGE_KEYS.customHex, '#1B4332')
  applyThemeAndAccent(savedTheme, savedAccent, savedHex)

  const themeLabel = document.getElementById('btn-theme-text')
  if (themeLabel) {
    themeLabel.textContent = isEnglish
      ? (savedTheme === 'light' ? 'Dark Mode' : 'Light Mode')
      : (savedTheme === 'light' ? 'المظهر الداكن' : 'المظهر الفاتح')
  }
}

export default defineResuxPlugin(() => {
  if (typeof window === 'undefined') return
  const guardKey = '__ELHASSAN_ROUTER_SYNC__'
  if ((globalThis as Record<string, unknown>)[guardKey]) return
  ;(globalThis as Record<string, unknown>)[guardKey] = true

  // Initial state is already set by SSR + inline head script.
  // Re-sync on soft route transitions and browser popstate (history back/forward).
  window.addEventListener('resux:route-transition', (event: Event) => {
    const detail = (event as CustomEvent<{ state?: string }>)?.detail
    if (detail?.state === 'complete') {
      syncNavigationAndPreferences()
    }
  })

  window.addEventListener('popstate', () => {
    setTimeout(syncNavigationAndPreferences, 50)
  })

  // 4. Accessibility: Close mobile navigation drawer on Escape key press
  window.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      const drawer = document.getElementById('mobile-nav-drawer')
      if (drawer) {
        const toggleBtn = document.querySelector('button[aria-controls="mobile-nav-drawer"]') as HTMLButtonElement | null
        if (toggleBtn) {
          toggleBtn.click()
        }
      }
    }
  })
})
