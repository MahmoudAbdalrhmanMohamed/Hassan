import { defineNitroPlugin } from 'nitropack/runtime'

const ACCENT_MAP: Record<string, { light: [string, string]; dark: [string, string] }> = {
  forest: { light: ['#1B4332', '#FFFFFF'], dark: ['#34D399', '#0B1510'] },
  navy: { light: ['#0F2942', '#FFFFFF'], dark: ['#60A5FA', '#0B0F17'] },
  amber: { light: ['#9A3412', '#FFFFFF'], dark: ['#FBBF24', '#0B0F17'] },
  steel: { light: ['#334155', '#FFFFFF'], dark: ['#94A3B8', '#0B0F17'] }
}

function hexToRgb(hex: string) {
  const clean = hex.replace('#', '')
  return {
    r: parseInt(clean.slice(0, 2), 16) || 27,
    g: parseInt(clean.slice(2, 4), 16) || 67,
    b: parseInt(clean.slice(4, 6), 16) || 50
  }
}

export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook('beforeResponse', (event, response) => {
    try {
      if (typeof response?.body === 'string' && response.body.includes('<html')) {
        const cookies = event?.node?.req?.headers?.cookie || ''
        const themeMatch = cookies.match(/(?:^|;\s*)resux_hassan_theme=([^;]*)/)
        const theme = themeMatch ? decodeURIComponent(themeMatch[1]) : 'light'

        const accentMatch = cookies.match(/(?:^|;\s*)resux_hassan_accent_key=([^;]*)/)
        const accentKey = accentMatch ? decodeURIComponent(accentMatch[1]) : 'forest'

        const hexMatch = cookies.match(/(?:^|;\s*)resux_hassan_custom_hex=([^;]*)/)
        const customHex = hexMatch ? decodeURIComponent(hexMatch[1]) : ''

        const isDark = theme === 'dark'

        // 1. Inject data-theme on <html> attribute
        if (isDark) {
          response.body = response.body.replace('<html', '<html data-theme="dark"')
        } else {
          response.body = response.body.replace('<html', '<html data-theme="light"')
        }

        // 2. Resolve accent colors
        let acc = '#1B4332'
        let ink = '#FFFFFF'
        if (accentKey === 'custom' && customHex) {
          acc = customHex
          const clean = customHex.replace('#', '')
          if (clean.length === 6) {
            const lum = (0.299 * parseInt(clean.slice(0, 2), 16) + 0.587 * parseInt(clean.slice(2, 4), 16) + 0.114 * parseInt(clean.slice(4, 6), 16)) / 255
            ink = lum > 0.62 ? '#0F172A' : '#FFFFFF'
          }
        } else if (ACCENT_MAP[accentKey]) {
          const pair = ACCENT_MAP[accentKey][isDark ? 'dark' : 'light']
          acc = pair[0]
          ink = pair[1]
        }

        const { r, g, b } = hexToRgb(acc)
        const softAlpha = isDark ? 0.22 : 0.12
        const borderAlpha = isDark ? 0.45 : 0.28
        const dynamicStyle = `:root { --accent: ${acc}; --accent-ink: ${ink}; --accent-soft: rgba(${r}, ${g}, ${b}, ${softAlpha}); --accent-border: rgba(${r}, ${g}, ${b}, ${borderAlpha}); }`

        // 3. Replace the default :root accent declaration
        if (response.body.includes(':root { --accent: #1B4332; --accent-ink: #FFFFFF; }')) {
          response.body = response.body.replace(
            ':root { --accent: #1B4332; --accent-ink: #FFFFFF; }',
            dynamicStyle
          )
        }
      }
    } catch (e) {
      console.error('[theme-cookie-plugin error]', e)
    }
  })
})
